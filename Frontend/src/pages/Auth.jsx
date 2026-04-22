import { useState } from "react";
import axios from "axios";

export default function Auth({
  isLogin,
  setIsLogin,
  setShowGuideForm,
  setMode,
  setToken,
  setUser,
  setName,
}) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });

    if (e.target.name === "name") {
      setName(e.target.value);
    }
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      const url = isLogin
        ? "http://localhost:8000/api/auth/login"
        : "http://localhost:8000/api/auth/register";

      const res = await axios.post(url, form);

      if (!isLogin) {
        alert("Registered successfully 🎉");
        setToken(res.data.token);
        setUser(res.data.user);
        setShowGuideForm(true);
        return;
      }

      if (res.data?.token) {
        setToken(res.data.token);
        setUser(res.data.user);
        setMode("dashboard");
      } else {
        alert("Login failed");
      }
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Error");
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center overflow-hidden text-white">

      {/* 🌈 Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#020617] via-[#0f172a] to-[#1e293b]"></div>

      {/* ✨ Glow Effects */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-20 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl"></div>

      {/* 💎 Glass Form */}
      <form
        onSubmit={submitHandler}
        className="relative z-10 bg-white/10 border border-white/20 backdrop-blur-xl p-8 rounded-2xl w-80 shadow-2xl"
      >
        {/* Title */}
        <h2 className="mb-2 text-center text-2xl font-semibold">
          {isLogin ? "Welcome Back ✈️" : "Join as Guide 🌍"}
        </h2>

        {/* Subtitle */}
        <p className="text-sm text-center mb-6 text-gray-300">
          {isLogin ? "Access your dashboard" : "Start earning as a local guide"}
        </p>

        {/* Name */}
        {!isLogin && (
          <input
            name="name"
            placeholder="Name"
            onChange={handleChange}
            className="w-full mb-3 p-2 bg-white/10 border border-white/20 rounded text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-blue-400/60"
          />
        )}

        {/* Email */}
        <input
          name="email"
          placeholder="Email"
          onChange={handleChange}
          className="w-full mb-3 p-2 bg-white/10 border border-white/20 rounded text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-blue-400/60"
        />

        {/* Password */}
        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
          className="w-full mb-4 p-2 bg-white/10 border border-white/20 rounded text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-blue-400/60"
        />

        {/* Button */}
        <button
          type="submit"
          className="w-full bg-blue-400/20 border border-blue-300/30 text-blue-100 py-2 rounded-lg hover:bg-blue-400/30 transition"
        >
          {isLogin ? "Login" : "Signup"}
        </button>

        {/* Toggle */}
        <p
          onClick={() => setIsLogin(!isLogin)}
          className="mt-4 text-center cursor-pointer text-gray-300 hover:text-white"
        >
          {isLogin ? "Create account" : "Already have account"}
        </p>
      </form>
    </div>
  );
}