
import { useState } from "react";
import {
  FileText,
  Upload,
  Download,
  Eye,
  Trash2,
  UserRound,
  BriefcaseBusiness,
  GraduationCap,
  Sparkles,
  CalendarDays,
  FileCheck,
} from "lucide-react";

function Dashboard() {
  const [resume, setResume] = useState(null);

  // Get student details from localStorage
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const studentName = user.name || user.fullName || "Student";
  const studentEmail = user.email || "student@example.com";
  const profileImage = user.profileImage || "";

  // Handle resume upload
  const handleResumeUpload = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (file.type !== "application/pdf") {
      alert("Please upload a PDF file.");
      return;
    }

    setResume({
      name: file.name,
      size: (file.size / 1024 / 1024).toFixed(2),
      date: new Date().toLocaleDateString(),
      file: file,
    });
  };

  // Download resume
  const handleDownload = () => {
    if (!resume) return;

    const url = URL.createObjectURL(resume.file);
    const link = document.createElement("a");

    link.href = url;
    link.download = resume.name;
    link.click();

    URL.revokeObjectURL(url);
  };

  // View resume
  const handleView = () => {
    if (!resume) return;

    const url = URL.createObjectURL(resume.file);
    window.open(url, "_blank");
  };

  return (
    <div className="min-h-screen bg-[#0b1530] text-white p-5 md:p-8">

      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-5 mb-8">

        <div>
          <h1 className="text-2xl md:text-3xl font-bold">
            Student Dashboard
          </h1>
          <p className="text-gray-400 text-sm mt-2">
            Manage your profile and placement journey.
          </p>
        </div>

        {/* Student Profile */}
        <div className="flex items-center gap-3 bg-[#172746] border border-gray-700 rounded-xl px-4 py-3">

          {profileImage ? (
            <img
              src={profileImage}
              alt="Student"
              className="w-12 h-12 rounded-full object-cover"
            />
          ) : (
            <div className="w-12 h-12 rounded-full bg-cyan-600 flex items-center justify-center">
              <UserRound size={24} />
            </div>
          )}

          <div>
            <h3 className="font-semibold text-sm">
              {studentName}
            </h3>
            <p className="text-xs text-gray-400">
              {studentEmail}
            </p>
          </div>

          <button
            onClick={() => {
              localStorage.removeItem("user");
              localStorage.removeItem("token");
              window.location.href = "/login";
            }}
            title="Logout"
            className="ml-3 p-2 rounded-lg text-gray-400 hover:bg-red-500/20 hover:text-red-400 transition"
          >
            <LogOutIcon />
          </button>

        </div>
      </div>

      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-[#173a68] to-[#087eaa] rounded-2xl p-6 md:p-8 mb-8">

        <div className="flex flex-col md:flex-row justify-between items-center gap-5">

          <div>
            <h2 className="text-2xl font-bold mb-2">
              Welcome back, {studentName}!
            </h2>

            <p className="text-blue-100 text-sm">
              Your career journey starts with a strong profile and resume.
            </p>
          </div>

          <Sparkles size={55} className="text-cyan-200" />
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">

        <div className="bg-[#172746] border border-gray-700 rounded-2xl p-5">
          <div className="flex justify-between">
            <p className="text-gray-400 text-sm">Uploaded Resume</p>
            <FileText className="text-cyan-400" />
          </div>

          <h2 className="text-3xl font-bold mt-4">
            {resume ? "1" : "0"}
          </h2>

          <p className="text-xs text-gray-400 mt-2">
            Total resumes uploaded
          </p>
        </div>

        <div className="bg-[#172746] border border-gray-700 rounded-2xl p-5">
          <div className="flex justify-between">
            <p className="text-gray-400 text-sm">Profile Status</p>
            <UserRound className="text-green-400" />
          </div>

          <h2 className="text-3xl font-bold mt-4">Active</h2>

          <p className="text-xs text-gray-400 mt-2">
            Your account is active
          </p>
        </div>

        <div className="bg-[#172746] border border-gray-700 rounded-2xl p-5">
          <div className="flex justify-between">
            <p className="text-gray-400 text-sm">Career Assistant</p>
            <BriefcaseBusiness className="text-purple-400" />
          </div>

          <h2 className="text-3xl font-bold mt-4">AI</h2>

          <p className="text-xs text-gray-400 mt-2">
            Your personal career assistant
          </p>
        </div>

      </div>

      {/* Resume Section */}
      <div className="bg-[#172746] border border-gray-700 rounded-2xl p-6">

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">

          <div>
            <h2 className="text-xl font-bold">
              My Uploaded Resume
            </h2>

            <p className="text-gray-400 text-sm mt-1">
              View and manage your uploaded resume.
            </p>
          </div>

          <label className="flex items-center gap-2 bg-cyan-600 hover:bg-cyan-500 px-5 py-3 rounded-xl text-sm font-semibold cursor-pointer transition">
            <Upload size={18} />
            Upload Resume

            <input
              type="file"
              accept=".pdf,application/pdf"
              onChange={handleResumeUpload}
              className="hidden"
            />
          </label>

        </div>

        {/* Resume Display */}
        {resume ? (

          <div className="bg-[#0d1c37] border border-gray-700 rounded-xl p-5">

            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-5">

              <div className="flex items-center gap-4">

                <div className="bg-red-500/20 p-4 rounded-xl">
                  <FileText size={30} className="text-red-400" />
                </div>

                <div>
                  <h3 className="font-semibold break-all">
                    {resume.name}
                  </h3>

                  <p className="text-xs text-gray-400 mt-2">
                    {resume.size} MB • Uploaded on {resume.date}
                  </p>
                </div>

              </div>

              <div className="flex gap-2">

                <button
                  onClick={handleView}
                  className="p-3 bg-blue-500/20 text-blue-400 rounded-lg hover:bg-blue-500/30"
                  title="View Resume"
                >
                  <Eye size={18} />
                </button>

                <button
                  onClick={handleDownload}
                  className="p-3 bg-green-500/20 text-green-400 rounded-lg hover:bg-green-500/30"
                  title="Download Resume"
                >
                  <Download size={18} />
                </button>

                <button
                  onClick={() => setResume(null)}
                  className="p-3 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30"
                  title="Remove Resume"
                >
                  <Trash2 size={18} />
                </button>

              </div>

            </div>

            <div className="flex items-center gap-2 mt-5 text-green-400 text-sm">
              <FileCheck size={17} />
              Resume uploaded successfully
            </div>

          </div>

        ) : (

          <div className="border-2 border-dashed border-gray-600 rounded-xl p-10 text-center">

            <div className="bg-cyan-500/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Upload size={30} className="text-cyan-400" />
            </div>

            <h3 className="font-semibold text-lg">
              No Resume Uploaded Yet
            </h3>

            <p className="text-sm text-gray-400 mt-2">
              Upload your resume in PDF format to get started.
            </p>

          </div>

        )}

      </div>

    </div>
  );
}

function LogOutIcon() {
  return <span className="inline-flex"><LogOut /></span>;
}

export default Dashboard;
