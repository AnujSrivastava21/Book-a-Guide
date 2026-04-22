import { useState } from "react";
import axios from "axios";

export default function AuthForm({
  isLogin,
  setIsLogin,
  setShowGuideForm,
  setMode,
  setToken,
  setUser,
}) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitHandler = async (e) => {
    e.preventDefault(); // ✅ VERY IMPORTANT

    try {
      const url = isLogin
        ? "http://localhost:8000/api/auth/login"
        : "http://localhost:8000/api/auth/register";

      const res = await axios.post(url, form);

      console.log("API:", res.data); // 🔍 debug

      // ✅ SIGNUP
      if (!isLogin) {
        alert("Registered successfully 🎉");
        setShowGuideForm(true);
        return;
      }

      // ✅ LOGIN (MAIN FIX)
      if (res.data?.token) {
        setToken(res.data.token);
        setUser(res.data.user);

        setMode("dashboard"); // 🔥 THIS WAS MISSING
      } else {
        alert("Login failed");
      }

    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Error");
    }
  };

  return (
  <div className="min-h-screen flex items-center justify-center relative">

    {/* 🌄 Background */}
    <div className="absolute inset-0">
      <img
        src="https://images.unsplash.com/photo-1501785888041-af3ef285b470"
        alt="travel"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/50"></div>
    </div>

    {/* 💎 Glass Form */}
    <form
      onSubmit={submitHandler}
      className="relative backdrop-blur-xl bg-white/10 border border-white/20 p-8 rounded-2xl w-80 text-white shadow-xl"
    >

      <h2 className="text-2xl text-center mb-2 font-semibold">
        {isLogin ? "Welcome Back ✈️" : "Start Your Journey 🌍"}
      </h2>

      <p className="text-sm text-center mb-6 text-gray-200">
        {isLogin ? "Login to continue" : "Create your account"}
      </p>

      {/* Name */}
      {!isLogin && (
        <input
          name="name"
          placeholder="Name"
          onChange={handleChange}
          className="w-full mb-3 p-2 rounded bg-white/20 placeholder-gray-300 text-white outline-none focus:ring-2 focus:ring-[#5C0A2E]"
        />
      )}

      {/* Email */}
      <input
        name="email"
        placeholder="Email"
        onChange={handleChange}
        className="w-full mb-3 p-2 rounded bg-white/20 placeholder-gray-300 text-white outline-none focus:ring-2 focus:ring-[#5C0A2E]"
      />

      {/* Password */}
      <input
        name="password"
        type="password"
        placeholder="Password"
        onChange={handleChange}
        className="w-full mb-4 p-2 rounded bg-white/20 placeholder-gray-300 text-white outline-none focus:ring-2 focus:ring-[#5C0A2E]"
      />

      {/* Button */}
      <button
        type="submit"
        className="w-full bg-[#5C0A2E] hover:bg-[#7a0f3c] py-2 rounded-lg transition duration-300"
      >
        {isLogin ? "Login" : "Sign Up"}
      </button>

      {/* Toggle */}
      <p
        onClick={() => setIsLogin(!isLogin)}
        className="text-center mt-4 cursor-pointer text-gray-200 hover:text-white"
      >
        {isLogin ? "Create account" : "Already have account?"}
      </p>
    </form>
  </div>
);
}