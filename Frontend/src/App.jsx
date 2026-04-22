import { useState } from "react";
import Home from "./pages/Home";
import Explore from "./pages/Explore";
import Dashboard from "./pages/Dashboard";
import AuthForm from "./components/AuthForm";
import GuideForm from "./components/GuideForm";
import Auth from './pages/Auth'
export default function App() {
  const [mode, setMode] = useState("home");
  const [isLogin, setIsLogin] = useState(false);
  const [showGuideForm, setShowGuideForm] = useState(false);
  const [token, setToken] = useState("");
  const [user, setUser] = useState(null);
  const [name, setName] = useState("");

  // ✅ Guide form
  if (showGuideForm) {
    return <GuideForm setShowGuideForm={setShowGuideForm} />;
  }

  // ✅ Dashboard
  if (mode === "dashboard" && user) {
    return (
      <Dashboard
        user={user}
        setToken={setToken}
        setUser={setUser}
        setMode={setMode}
      />
    );
  }

  // ✅ Home
  if (mode === "home") {
    return <Home setMode={setMode} />;
  }

  // ✅ Explore
  if (mode === "explore") {
    return <Explore />;
  }

  // ✅ Auth
  return (
  <Auth
  isLogin={isLogin}
  setIsLogin={setIsLogin}
  setShowGuideForm={setShowGuideForm}
  setMode={setMode}
  setToken={setToken}
  setUser={setUser}
  setName={setName}   // ✅ VERY IMPORTANT
/>
  );
}