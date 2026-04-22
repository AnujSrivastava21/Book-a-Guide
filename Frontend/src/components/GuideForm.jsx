import { useState } from "react";
import axios from "axios";

export default function GuideForm({ token, setMode, name }) {
  const [form, setForm] = useState({
    contactNumber: "",
    country: "",
    street: "",
    city: "",
    postalCode: "",
    language: "",
    experience: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      await axios.put(
        "http://localhost:8000/api/users/profile",
        form,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Profile Completed ✅");
      setMode("dashboard");

    } catch (err) {
      console.error(err);
      alert("Error updating profile");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative">

      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1501785888041-af3ef285b470"
          alt="bg"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      {/* Form */}
      <form
        onSubmit={submitHandler}
        className="relative backdrop-blur-xl bg-white/10 border border-white/20 p-8 rounded-2xl w-[420px] text-white shadow-xl"
      >
        {/* ✅ NAME COMING FROM UI1 */}
        <h2 className="text-2xl text-center mb-2 font-semibold">
          Welcome, {name} 👋
        </h2>

        <p className="text-center text-gray-300 mb-6">
          Complete Your Profile 🌍
        </p>

        {/* Contact */}
        <input
          name="contactNumber"
          placeholder="Contact Number"
          onChange={handleChange}
          className="w-full mb-4 p-2 rounded bg-white/20 outline-none"
        />

        {/* Address */}
        <p className="text-sm mb-2 text-gray-300">Address</p>

        <div className="grid grid-cols-2 gap-3 mb-4">
          <input name="country" placeholder="Country" onChange={handleChange} className="p-2 rounded bg-white/20" />
          <input name="city" placeholder="City" onChange={handleChange} className="p-2 rounded bg-white/20" />
        </div>

        <input name="street" placeholder="Street Address" onChange={handleChange} className="w-full mb-3 p-2 rounded bg-white/20" />
        <input name="postalCode" placeholder="Postal Code" onChange={handleChange} className="w-full mb-4 p-2 rounded bg-white/20" />

        {/* Language */}
        <input name="language" placeholder="Languages Known" onChange={handleChange} className="w-full mb-4 p-2 rounded bg-white/20" />

        {/* Experience */}
        <input name="experience" type="number" placeholder="Experience" onChange={handleChange} className="w-full mb-5 p-2 rounded bg-white/20" />

        {/* Button */}
        <button
          type="submit"
          className="w-full bg-[#5C0A2E] hover:bg-[#7a0f3c] py-2 rounded-lg"
        >
          Add Details
        </button>
      </form>
    </div>
  );
}