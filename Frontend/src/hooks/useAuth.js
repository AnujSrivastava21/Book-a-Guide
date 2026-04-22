import { useState } from "react";
import { loginUser, registerUser } from "../api/auth";

export default function useAuth() {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState("");

  const login = async (form) => {
    const res = await loginUser(form);
    setUser(res.data.user);
    setToken(res.data.token);
  };

  const register = async (form) => {
    await registerUser(form);
  };

  const logout = () => {
    setUser(null);
    setToken("");
  };

  return { user, token, login, register, logout };
}