
import { useState } from "react";
import {
  FileText,
  Sparkles,
  Copy,
  RefreshCw,
  BriefcaseBusiness,
  Building2,
  MapPin,
  GraduationCap,
} from "lucide-react";

function CoverLetter() {
  const [formData, setFormData] = useState({
    jobTitle: "",
    company: "",
    location: "",
    experience: "Fresher",
    tone: "Professional",
    description: "",
  });

  const [coverLetter, setCoverLetter] = useState("");
  const [loading, setLoading] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Generate Cover Letter
  const handleGenerate = () => {
    if (
      !formData.jobTitle.trim() ||
      !formData.company.trim() ||
      !formData.description.trim()
    ) {
      alert("Please fill in all required fields.");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      const generatedLetter = `Dear Hiring Manager,

I am writing to express my interest in the ${formData.jobTitle} position at ${formData.company}.

As a ${formData.experience.toLowerCase()} candidate with a strong interest in software development, I have developed skills in JavaScript, React.js, Node.js, Express.js, MongoDB and Python.

I am passionate about building practical applications, solving problems and continuously improving my technical skills.

Based on the job requirements, I believe my technical knowledge, willingness to learn and dedication would allow me to contribute positively to your team.

Thank you for considering my application. I look forward to the opportunity to discuss my qualifications.

Sincerely,
Vipashyana Wagh`;

      setCoverLetter(generatedLetter);
      setLoading(false);
    }, 1200);
  };

  // Copy Cover Letter
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(coverLetter);
      alert("Cover letter copied successfully!");
    } catch (error) {
      alert("Unable to copy. Please copy the text manually.");
    }
  };

  // Common input styling
  const inputClass =
    "w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 bg-white placeholder:text-gray-400 outline-none focus:border-[#087eaa] focus:ring-2 focus:ring-blue-100 transition";

  const iconInputClass =
    "w-full border border-gray-200 rounded-xl pl-10 pr-4 py-3 text-sm text-gray-800 bg-white placeholder:text-gray-400 outline-none focus:border-[#087eaa] focus:ring-2 focus:ring-blue-100 transition";

  const labelClass =
    "block text-sm font-semibold text-gray-700 mb-2";

  return (
    <div className="min-h-screen w-full bg-[#f4f7fb] p-4 sm:p-6 lg:p-8">

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <div className="bg-blue-100 p-3 rounded-xl">
            <FileText className="text-[#087eaa]" size={25} />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-[#172d55]">
              Cover Letter Generator
            </h1>

            <p className="text-sm text-gray-500 mt-1">
              Create a professional cover letter for your dream job.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        {/* Form Section */}
        <div className="min-w-0 bg-white rounded-2xl shadow-sm border border-gray-100 p-5 sm:p-6">

          <h2 className="text-lg font-bold text-[#172d55] mb-6">
            Job Details
          </h2>

          <div className="space-y-5">

            {/* Job Title */}
            <div>
              <label className={labelClass}>
                Job Title *
              </label>

              <div className="relative">
                <BriefcaseBusiness
                  size={18}
                  className="absolute left-3 top-3.5 text-gray-400 pointer-events-none"
                />

                <input
                  type="text"
                  name="jobTitle"
                  value={formData.jobTitle}
                  onChange={handleChange}
                  placeholder="e.g. Software Developer"
                  className={iconInputClass}
                />
              </div>
            </div>

            {/* Company Name */}
            <div>
              <label className={labelClass}>
                Company Name *
              </label>

              <div className="relative">
                <Building2
                  size={18}
                  className="absolute left-3 top-3.5 text-gray-400 pointer-events-none"
                />

                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Enter company name"
                  className={iconInputClass}
                />
              </div>
            </div>

            {/* Job Location */}
            <div>
              <label className={labelClass}>
                Job Location
              </label>

              <div className="relative">
                <MapPin
                  size={18}
                  className="absolute left-3 top-3.5 text-gray-400 pointer-events-none"
                />

                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="e.g. Indore / Remote"
                  className={iconInputClass}
                />
              </div>
            </div>

            {/* Experience and Tone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

              <div>
                <label className={labelClass}>
                  Experience Level
                </label>

                <select
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="Fresher">Fresher</option>
                  <option value="Entry Level">Entry Level</option>
                  <option value="Experienced">Experienced</option>
                </select>
              </div>

              <div>
                <label className={labelClass}>
                  Writing Tone
                </label>

                <select
                  name="tone"
                  value={formData.tone}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="Professional">Professional</option>
                  <option value="Confident">Confident</option>
                  <option value="Formal">Formal</option>
                </select>
              </div>

            </div>

            {/* Job Description */}
            <div>
              <label className={labelClass}>
                Job Description *
              </label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={6}
                placeholder="Paste the job description here..."
                className={`${inputClass} resize-y min-h-[140px] leading-6`}
              />
            </div>

            {/* Generate Button */}
            <button
              type="button"
              onClick={handleGenerate}
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#172d55] to-[#087eaa] text-white py-3.5 rounded-xl font-semibold hover:opacity-90 transition disabled:opacity-60"
            >
              <Sparkles size={19} />

              {loading ? "Generating..." : "Generate Cover Letter"}
            </button>

          </div>
        </div>

        {/* Preview Section */}
        <div className="min-w-0 bg-white rounded-2xl shadow-sm border border-gray-100 p-5 sm:p-6">

          <div className="flex items-center justify-between gap-2 mb-6">
            <div>
              <h2 className="text-lg font-bold text-[#172d55]">
                Cover Letter Preview
              </h2>

              <p className="text-xs text-gray-500 mt-1">
                Review and edit your generated cover letter.
              </p>
            </div>

            <FileText className="text-[#087eaa]" size={22} />
          </div>

          {coverLetter ? (
            <>
              {/* Editable Preview */}
              <textarea
                value={coverLetter}
                onChange={(e) => setCoverLetter(e.target.value)}
                rows={19}
                placeholder="Your generated cover letter will appear here..."
                className="w-full min-h-[400px] border border-gray-200 rounded-xl p-4 text-sm leading-7 text-gray-800 bg-white placeholder:text-gray-400 outline-none focus:border-[#087eaa] focus:ring-2 focus:ring-blue-100 resize-y"
              />

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3 mt-5">

                <button
                  type="button"
                  onClick={handleCopy}
                  className="flex items-center gap-2 px-5 py-2.5 bg-blue-50 text-[#172d55] rounded-xl text-sm font-semibold hover:bg-blue-100 transition"
                >
                  <Copy size={17} />
                  Copy
                </button>

                <button
                  type="button"
                  onClick={handleGenerate}
                  disabled={loading}
                  className="flex items-center gap-2 px-5 py-2.5 bg-cyan-50 text-[#087eaa] rounded-xl text-sm font-semibold hover:bg-cyan-100 transition disabled:opacity-60"
                >
                  <RefreshCw size={17} />
                  {loading ? "Generating..." : "Regenerate"}
                </button>

              </div>
            </>
          ) : (

            /* Empty Preview */
            <div className="min-h-[400px] flex flex-col items-center justify-center text-center border-2 border-dashed border-gray-200 rounded-xl p-6">

              <div className="bg-blue-50 p-5 rounded-full mb-4">
                <GraduationCap
                  size={35}
                  className="text-[#087eaa]"
                />
              </div>

              <h3 className="text-lg font-bold text-[#172d55]">
                Your Cover Letter Will Appear Here
              </h3>

              <p className="text-sm text-gray-500 mt-2 max-w-xs">
                Enter your job details and generate a personalized cover letter.
              </p>

            </div>
          )}

        </div>
      </div>

      {/* Footer */}
      <p className="mt-8 text-center text-xs text-gray-400">
        Agentic AI Career & Placement Assistant
      </p>

    </div>
  );
}

export default CoverLetter;
