// src/pages/Dashboard.jsx
import { useState } from "react";
import { Link, Outlet } from "react-router-dom";
import nuLogo from "../assets/logo.png";
import video1 from "../assets/video/video1.mp4";






export default function Dashboard() {
  const [selectedSubject, setSelectedSubject] = useState("");
  const [selectedTopic, setSelectedTopic] = useState("");
  const [selectedLecture, setSelectedLecture] = useState("");
  const [videoUrl, setVideoUrl] = useState("");

  const subjects = ["Physics", "Chemistry", "Mathematics", "Biology", "Computer Science"];
  const topics = ["Topic 1", "Topic 2", "Topic 3"];

  const lectures = [
    { name: "Lecture 1",url: video1 },
    { name: "Lecture 2", url: video1},
    { name: "Lecture 3", url: video1 },
  ];

 const handlePlay = () => {
        const lecture = lectures.find((lec) => lec.name === selectedLecture);
        if (lecture) {
          setVideoUrl(lecture.url);
        }
      };
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-white shadow-lg rounded-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-center py-5 px-4 text-white">
          <div className="flex justify-center mb-3">
            <img src={nuLogo} alt="NU Logo" className="h-14 w-14 rounded-full bg-white p-2" />
          </div>
          <h1 className="text-xl font-bold">National University, Bangladesh</h1>
          <p className="text-sm opacity-90">📚 Online Learning Dashboard</p>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* User info */}
          <div className="bg-blue-50 border rounded-lg px-4 py-2 text-blue-800">
            <p className="font-medium">👤 User Name: <span className="font-semibold">Student123</span></p>
          </div>

          {/* Subject select */}
          <div>
            <label className="block text-sm font-medium text-blue-700 mb-1">Select Your Subject</label>
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-blue-50 focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="">-- Select Subject --</option>
              {subjects.map((sub) => (
                <option key={sub} value={sub}>{sub}</option>
              ))}
            </select>
          </div>

          {/* Topic select */}
          <div>
            <label className="block text-sm font-medium text-blue-700 mb-1">Topics</label>
            <select
              value={selectedTopic}
              onChange={(e) => setSelectedTopic(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-blue-50 focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="">-- Select Topic --</option>
              {topics.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          {/* Lecture select */}
          <div>
            <label className="block text-sm font-medium text-blue-700 mb-1">Lecture</label>
            <select
              value={selectedLecture}
              onChange={(e) => setSelectedLecture(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-blue-50 focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="">-- Select Lecture --</option>
              {lectures.map((lec) => (
                <option key={lec.name} value={lec.name}>{lec.name}</option>
              ))}
            </select>
          </div>

          {/* Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            <button
              onClick={handlePlay}
              className="bg-blue-600 text-white py-2 px-3 rounded-lg shadow hover:bg-blue-700"
            >
              ▶ Play Video
            </button>
           
            {videoUrl && (
              <div className="mt-6 col-span-full">
                <video
                  src={videoUrl}
                  controls
                  className="w-full rounded-lg shadow"
                >
                  Your browser does not support the video tag.
                </video>
              </div>
            )}
            <Link to="/dashboard/qa">
             <button className="bg-green-600 text-white py-2 px-3 rounded-lg shadow hover:bg-green-700">❓ Q&A</button>
            </Link>
            <Link to="/dashboard/quiz"><button className="bg-yellow-500 text-white py-2 px-3 rounded-lg shadow hover:bg-yellow-600">📝 Quiz</button></Link>
            <Link to="/dashboard/ai-support"><button className="bg-purple-600 text-white py-2 px-3 rounded-lg shadow hover:bg-purple-700">🤖 AI Support</button></Link>
             <Link to="/dashboard/ai-notes"><button className="bg-blue-600 text-white py-2 px-3 rounded-lg shadow hover:bg-blue-700">✍️ AI Notes</button></Link>
          </div>
          <div className="p-6">
          <Outlet />
        </div>

          {/* Logout */}
          <div className="pt-4">
            <Link to="/login">
              <button className="w-full bg-red-600 text-white py-2 rounded-lg shadow hover:bg-red-700">
                🚪 Logout
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
