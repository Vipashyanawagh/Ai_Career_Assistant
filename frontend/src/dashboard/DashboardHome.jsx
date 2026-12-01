
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  UserRound,
  LogOut,
  FileText,
  Upload,
  Eye,
  Download,
  Trash2,
} from "lucide-react";

function DashboardHome() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const studentName = user.name || user.fullName || "Student";
  const studentEmail = user.email || "student@gmail.com";

  const [resume, setResume] = useState(null);

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/login");
  };

  // Upload Resume
  const handleUpload = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (file.type !== "application/pdf") {
      alert("Please upload PDF only");
      return;
    }

    setResume(file);
  };

  // View Resume
  const handleView = () => {
    if (!resume) return;

    const url = URL.createObjectURL(resume);
    window.open(url, "_blank");
  };

  // Download Resume
  const handleDownload = () => {
    if (!resume) return;

    const url = URL.createObjectURL(resume);
    const link = document.createElement("a");

    link.href = url;
    link.download = resume.name;
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen w-full bg-[#f4f7fb] p-5 md:p-8">

      {/* Header */}
      <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm mb-8">

        <div>
          <h1 className="text-xl md:text-2xl font-bold text-[#172d55]">
            Dashboard
          </h1>

          <p className="text-sm text-gray-500 mt-1">
            Welcome to your career dashboard
          </p>
        </div>

        {/* Student Profile */}
        <div className="flex items-center gap-3">

          {user.profileImage ? (
            <img
              src={user.profileImage}
              alt="Profile"
              className="w-11 h-11 rounded-full object-cover"
            />
          ) : (
            <div className="w-11 h-11 rounded-full bg-blue-100 flex items-center justify-center">
              <UserRound className="text-blue-700" />
            </div>
          )}

          <div className="hidden sm:block">
            <h3 className="font-semibold text-sm text-gray-800">
              {studentName}
            </h3>

            <p className="text-xs text-gray-500">
              {studentEmail}
            </p>
          </div>

          <button
            onClick={handleLogout}
            title="Logout"
            className="ml-2 p-2 text-gray-500 hover:text-red-500 hover:bg-red-50 rounded-lg transition"
          >
            <LogOut size={21} />
          </button>

        </div>
      </div>

      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-[#172d55] to-[#087eaa] rounded-2xl p-7 text-white mb-8">

        <h2 className="text-2xl font-bold">
          Hello, {studentName}!
        </h2>

        <p className="text-blue-100 text-sm mt-3">
          Manage your profile, upload your resume and prepare for your dream job.
        </p>

      </div>

      {/* Resume Section */}
      <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm">

        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-7">

          <div>
            <h2 className="text-xl font-bold text-[#172d55]">
              My Resume
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Upload and manage your resume here.
            </p>
          </div>

          <label className="flex items-center justify-center gap-2 bg-[#087eaa] hover:bg-[#06688f] text-white px-5 py-3 rounded-xl text-sm font-semibold cursor-pointer transition">

            <Upload size={18} />
            Upload Resume

            <input
              type="file"
              accept=".pdf,application/pdf"
              onChange={handleUpload}
              className="hidden"
            />

          </label>

        </div>

        {/* Resume Display */}
        {resume ? (

          <div className="border border-gray-200 bg-gray-50 rounded-xl p-5">

            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">

              <div className="flex items-center gap-4">

                <div className="bg-red-100 p-4 rounded-xl">
                  <FileText size={30} className="text-red-500" />
                </div>

                <div>
                  <h3 className="font-semibold text-gray-800 break-all">
                    {resume.name}
                  </h3>

                  <p className="text-xs text-gray-500 mt-2">
                    {(resume.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>

              </div>

              <div className="flex gap-3">

                <button
                  onClick={handleView}
                  title="View Resume"
                  className="p-3 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200"
                >
                  <Eye size={19} />
                </button>

                <button
                  onClick={handleDownload}
                  title="Download Resume"
                  className="p-3 bg-green-100 text-green-600 rounded-lg hover:bg-green-200"
                >
                  <Download size={19} />
                </button>

                <button
                  onClick={() => setResume(null)}
                  title="Delete Resume"
                  className="p-3 bg-red-100 text-red-600 rounded-lg hover:bg-red-200"
                >
                  <Trash2 size={19} />
                </button>

              </div>

            </div>

          </div>

        ) : (

          <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center">

            <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">

              <FileText size={30} className="text-[#087eaa]" />

            </div>

            <h3 className="font-semibold text-gray-800">
              No Resume Uploaded
            </h3>

            <p className="text-sm text-gray-500 mt-2">
              Upload your resume in PDF format to get started.
            </p>

          </div>

        )}

      </div>

    </div>
  );
}

export default DashboardHome;
