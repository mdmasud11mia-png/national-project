// src/pages/Login.jsx
import { useState } from "react";
import nuLogo from "../assets/logo.png"; // same logo as Register
import { Link } from "react-router-dom";

export default function Login() {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // if (!formData.username || !formData.password) {
    //   alert("⚠️ অনুগ্রহ করে ইউজারনেম ও পাসওয়ার্ড লিখুন।");
    //   return;
    // }

    // // Here you would call your login API
    // console.log("Login Data:", formData);
    // alert("✅ লগইন সফল!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white shadow-lg rounded-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-center py-6 px-4 text-white">
          <div className="flex justify-center mb-4">
            <img
              src={nuLogo}
              alt="NU Logo"
              className="h-16 w-16 rounded-full bg-white p-2"
            />
          </div>
          <h1 className="text-2xl font-bold">National University, Bangladesh</h1>
          <p className="text-sm opacity-90 mt-1">লগইন ফর্ম</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Username */}
          <div>
            <label className="block text-sm font-medium text-blue-700">
              ব্যবহারকারীর নাম / Username <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="আপনার ইউজারনেম লিখুন"
              value={formData.username}
              onChange={(e) => handleChange("username", e.target.value)}
              className="w-full mt-1 px-3 py-2 rounded-lg bg-blue-50 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-blue-700">
              পাসওয়ার্ড / Password <span className="text-red-500">*</span>
            </label>
            <input
              type="password"
              placeholder="আপনার পাসওয়ার্ড লিখুন"
              value={formData.password}
              onChange={(e) => handleChange("password", e.target.value)}
              className="w-full mt-1 px-3 py-2 rounded-lg bg-blue-50 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          {/* Submit */}
         
         <Link to="/dashboard">
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold py-3 rounded-lg shadow-md hover:scale-[1.02] transition-transform"
          >
            লগইন করুন / Login
          </button>

         </Link>
          {/* Register link */}
          <p className="text-center text-sm text-gray-600">
            নতুন ব্যবহারকারী?{" "}
            <a
              href="/"
              className="text-blue-600 font-medium hover:underline"
            >
              এখনই নিবন্ধন করুন
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}
