// src/pages/QA.jsx
import { Link } from "react-router-dom";


export default function QA() {
  return (
     <div className=" bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-4">
      {/* <div className="w-full max-w-2xl bg-white shadow-lg rounded-2xl overflow-hidden"> */}
        {/* Header */}
        {/* <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-center py-5 px-4 text-white">
          <div className="flex justify-center mb-3">
            <img src={nuLogo} alt="NU Logo" className="h-14 w-14 rounded-full bg-white p-2" />
          </div>
          <h1 className="text-xl font-bold">Q&A Section</h1>
          <p className="text-sm opacity-90">❓ Ask and answer questions</p>
        </div> */}

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* <div className="bg-blue-50 border rounded-lg px-4 py-2 text-blue-800">
            <p className="font-medium">👤 User Name: <span className="font-semibold">Student123</span></p>
          </div> */}

          <div className="bg-white border rounded-lg p-6 shadow">
            <h2 className="text-lg font-bold mb-4">Post a question</h2>
            <textarea
              className="w-full border rounded-lg p-2 mb-4 focus:ring-2 focus:ring-blue-500 outline-none"
              rows={4}
              placeholder="Type your question here..."
            ></textarea>
            <button className="bg-green-600 text-white py-2 px-4 rounded-lg shadow hover:bg-green-700">
              📨 Submit
            </button>
          </div>

          <div className="pt-4">
            <Link to="/dashboard">
              <button className="w-full bg-red-600 text-white py-2 rounded-lg shadow hover:bg-red-700">
                ⬅ Back to Dashboard
              </button>
            </Link>
          </div>
          </div>
          </div>
        
     
   
  );
}
