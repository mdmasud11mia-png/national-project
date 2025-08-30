// src/pages/Register.jsx
import { useState } from "react";
import nuLogo from "../assets/logo.png"; // put your logo inside src/assets
import { Link } from "react-router-dom";

export default function Register() {
  const [formData, setFormData] = useState({
    name: "",
    nuRegNo: "",
    college: "",
    subject: "",
    mobile: "",
    email: "",
    username: "",
    password: "",
  });

  const colleges = [
    "Dhaka College",
    "Rajshahi College",
    "Chittagong College",
    "Sylhet Government College",
    "Comilla Victoria Government College",
    "Jessore Government City College",
    "Barisal Government College",
    "Rangpur Government College",
    "Mymensingh Government College",
    "Other",
  ];

  const subjects = [
    "Physics",
    "Chemistry",
    "Mathematics",
    "Biology",
    "English",
    "Bangla",
    "Economics",
    "Political Science",
    "History",
    "Philosophy",
    "Sociology",
    "Psychology",
    "Geography",
    "Statistics",
    "Computer Science",
    "Other",
  ];

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Simple validation
    if (
      !formData.name ||
      !formData.nuRegNo ||
      !formData.college ||
      !formData.subject ||
      !formData.mobile ||
      !formData.email ||
      !formData.username ||
      !formData.password
    ) {
    //   alert("অনুগ্রহ করে সব তথ্য পূরণ করুন।");
    //   return;
    }

    // console.log("Registration Data:", formData);
    // alert("✅ নিবন্ধন সফল!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-white shadow-lg rounded-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-center py-6 px-4 text-white">
          <div className="flex justify-center mb-4">
            <img src={nuLogo} alt="NU Logo" className="h-16 w-16 rounded-full bg-white p-2" />
          </div>
          <h1 className="text-2xl font-bold">National University, Bangladesh</h1>
          <p className="text-sm opacity-90 mt-1">অনলাইন শিক্ষা নিবন্ধন ফর্ম</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-blue-700">
              নাম / Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="আপনার পূর্ণ নাম লিখুন"
              value={formData.name}
              onChange={(e) => handleChange("name", e.target.value)}
              className="w-full mt-1 px-3 py-2  rounded-lg bg-blue-50 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          {/* NU Registration */}
          <div>
            <label className="block text-sm font-medium text-blue-700">
              NU নিবন্ধন নম্বর / Registration No. <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="যেমন: 20240000000"
              value={formData.nuRegNo}
              onChange={(e) => handleChange("nuRegNo", e.target.value)}
              className="w-full mt-1 px-3 py-2  rounded-lg bg-blue-50 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          {/* College */}
          <div>
            <label className="block text-sm font-medium text-blue-700">
              কলেজের নাম / College <span className="text-red-500">*</span>
            </label>
            <select
              value={formData.college}
              onChange={(e) => handleChange("college", e.target.value)}
              className="w-full mt-1 px-3 py-2  rounded-lg bg-blue-50 focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="">কলেজ নির্বাচন করুন</option>
              {colleges.map((college) => (
                <option key={college} value={college}>
                  {college}
                </option>
              ))}
            </select>
          </div>

          {/* Subject */}
          <div>
            <label className="block text-sm font-medium text-blue-700">
              বিষয় / Subject <span className="text-red-500">*</span>
            </label>
            <select
              value={formData.subject}
              onChange={(e) => handleChange("subject", e.target.value)}
              className="w-full mt-1 px-3 py-2  rounded-lg bg-blue-50 focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="">বিষয় নির্বাচন করুন</option>
              {subjects.map((subject) => (
                <option key={subject} value={subject}>
                  {subject}
                </option>
              ))}
            </select>
          </div>

          {/* Mobile */}
          <div>
            <label className="block text-sm font-medium text-blue-700">
              মোবাইল নম্বর / Mobile <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              placeholder="01XXXXXXXXX"
              value={formData.mobile}
              onChange={(e) => handleChange("mobile", e.target.value)}
              className="w-full mt-1 px-3 py-2  rounded-lg bg-blue-50 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-blue-700">
              ইমেইল / Email <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              placeholder="example@email.com"
              value={formData.email}
              onChange={(e) => handleChange("email", e.target.value)}
              className="w-full mt-1 px-3 py-2  rounded-lg bg-blue-50 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          {/* Username */}
          <div>
            <label className="block text-sm font-medium text-blue-700">
              ব্যবহারকারীর নাম / Username <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="লগইন করার জন্য ইউজারনেম"
              value={formData.username}
              onChange={(e) => handleChange("username", e.target.value)}
              className="w-full mt-1 px-3 py-2  rounded-lg bg-blue-50 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-blue-700">
              পাসওয়ার্ড / Password <span className="text-red-500">*</span>
            </label>
            <input
              type="password"
              placeholder="নিরাপদ পাসওয়ার্ড দিন"
              value={formData.password}
              onChange={(e) => handleChange("password", e.target.value)}
              className="w-full mt-1 px-3 py-2  rounded-lg bg-blue-50 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          {/* Submit */}
         <Link to="/login">
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold py-3 rounded-lg shadow-md hover:scale-[1.02] transition-transform"
          >
            সম্পন্ন / Finish
          </button>
         </Link>
        </form>
      </div>
    </div>
  );
}
