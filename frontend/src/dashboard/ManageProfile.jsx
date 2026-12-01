
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  UserRound,
  Camera,
  Save,
  ArrowLeft,
  Plus,
  Trash2,
  GraduationCap,
  BriefcaseBusiness,
  Code,
  Target,
  MapPin,
  User,
  Mail,
  Phone,
} from "lucide-react";

// Get saved data safely
const getStorageData = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key) || "{}");
  } catch {
    return {};
  }
};

// Reusable input component
function FormInput({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = "text",
}) {
  return (
    <div className="w-full min-w-0">
      <label className="block text-sm font-semibold text-gray-700 mb-2">
        {label}
      </label>

      <input
        type={type}
        name={name}
        value={value || ""}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full min-w-0 h-12 px-4 rounded-xl border border-gray-200 bg-white text-sm text-gray-800 outline-none transition-all placeholder:text-gray-400 focus:border-cyan-600 focus:ring-4 focus:ring-cyan-50"
      />
    </div>
  );
}

// Section heading
function SectionHeading({ icon: Icon, title, description, color = "cyan" }) {
  const colors = {
    cyan: "bg-cyan-50 text-cyan-700",
    purple: "bg-purple-50 text-purple-700",
    blue: "bg-blue-50 text-blue-700",
  };

  return (
    <div className="flex items-center gap-4 mb-7">
      <div className={`w-12 h-12 shrink-0 rounded-xl flex items-center justify-center ${colors[color]}`}>
        <Icon size={23} />
      </div>

      <div className="min-w-0">
        <h2 className="text-lg font-bold text-[#172d55]">
          {title}
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          {description}
        </p>
      </div>
    </div>
  );
}

function ManageProfile() {
  const navigate = useNavigate();

  const savedUser = getStorageData("user");
  const savedProfile = getStorageData("profile");

  const [formData, setFormData] = useState(() => ({
    name: savedProfile.name || savedUser.name || savedUser.fullName || "",
    email: savedProfile.email || savedUser.email || "",
    phone: savedProfile.phone || "",
    location: savedProfile.location || "",
    college: savedProfile.college || "",
    degree: savedProfile.degree || "B.Tech",
    branch: savedProfile.branch || "Computer Science",
    graduationYear: savedProfile.graduationYear || "2027",
    experience: savedProfile.experience || "Fresher",
    objective: savedProfile.objective || "",
    profileImage: savedProfile.profileImage || savedUser.profileImage || "",
  }));

  const [skills, setSkills] = useState(() =>
    Array.isArray(savedProfile.skills)
      ? savedProfile.skills
      : ["React.js", "Node.js", "MongoDB"]
  );

  const [newSkill, setNewSkill] = useState("");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  // Input handler
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Image upload
  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setMessage("Please select a valid image.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setMessage("Image size should be less than 2 MB.");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setFormData((prev) => ({
        ...prev,
        profileImage: reader.result,
      }));
      setMessage("");
    };

    reader.readAsDataURL(file);
    e.target.value = "";
  };

  // Add skill
  const handleAddSkill = () => {
    const skill = newSkill.trim();

    if (!skill) return;

    if (skills.some((item) => item.toLowerCase() === skill.toLowerCase())) {
      setMessage("This skill is already added.");
      return;
    }

    setSkills((prev) => [...prev, skill]);
    setNewSkill("");
    setMessage("");
  };

  // Delete skill
  const handleDeleteSkill = (index) => {
    setSkills((prev) => prev.filter((_, i) => i !== index));
  };

  // Save profile
  const handleSave = (e) => {
    e.preventDefault();

    setSaving(true);
    setMessage("");

    try {
      const profileData = {
        ...formData,
        skills,
      };

      localStorage.setItem("profile", JSON.stringify(profileData));

      const currentUser = getStorageData("user");

      localStorage.setItem(
        "user",
        JSON.stringify({
          ...currentUser,
          name: formData.name,
          fullName: formData.name,
          email: formData.email,
          profileImage: formData.profileImage,
        })
      );

      setMessage("Profile saved successfully!");
    } catch (error) {
      console.error("Profile Save Error:", error);
      setMessage("Unable to save profile. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="w-full min-w-0 max-w-full">
      <form onSubmit={handleSave} className="w-full max-w-6xl mx-auto">

        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 mb-7">

          <div>
            <button
              type="button"
              onClick={() => navigate("/dashboard")}
              className="flex items-center gap-2 text-sm text-gray-500 hover:text-cyan-700 mb-4 transition"
            >
              <ArrowLeft size={17} />
              Back to Dashboard
            </button>

            <h1 className="text-2xl sm:text-3xl font-bold text-[#172d55]">
              Manage Profile
            </h1>

            <p className="text-sm text-gray-500 mt-2">
              Manage your personal and professional information.
            </p>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#087eaa] text-white text-sm font-semibold hover:bg-[#06688f] transition shadow-sm disabled:opacity-60"
          >
            <Save size={18} />
            {saving ? "Saving..." : "Save Profile"}
          </button>

        </div>

        {/* Success / Error Message */}
        {message && (
          <div
            role="status"
            className={`mb-5 p-4 rounded-xl text-sm font-medium ${
              message.includes("successfully")
                ? "bg-green-50 text-green-700 border border-green-200"
                : "bg-red-50 text-red-700 border border-red-200"
            }`}
          >
            {message}
          </div>
        )}

        {/* ONE MAIN WHITE CARD */}
        <div className="w-full min-w-0 bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sm:p-7 lg:p-9">

          {/* Profile Information */}
          <section>

            
            {/* Profile Image */}
            <div className="flex flex-col sm:flex-row items-center sm:items-center gap-5 mb-9 p-5 bg-[#f8fafc] rounded-xl border border-gray-100">

              <div className="relative shrink-0">

                {formData.profileImage ? (
                  <img
                    src={formData.profileImage}
                    alt="Profile"
                    className="w-24 h-24 rounded-full object-cover border-4 border-cyan-100"
                  />
                ) : (
                  <div className="w-24 h-24 rounded-full bg-cyan-50 border-4 border-cyan-100 flex items-center justify-center">
                    <UserRound size={42} className="text-cyan-700" />
                  </div>
                )}

                <label
                  htmlFor="profile-image"
                  className="absolute bottom-0 right-0 w-9 h-9 flex items-center justify-center rounded-full bg-[#087eaa] text-white cursor-pointer shadow-md hover:bg-[#06688f] transition"
                >
                  <Camera size={17} />

                  <input
                    id="profile-image"
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>

              </div>

              <div className="text-center sm:text-left">
                <h3 className="text-lg font-bold text-[#172d55]">
                  {formData.name || "Your Name"}
                </h3>

               
              </div>

            </div>

            {/* Personal Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-7 gap-y-6">

              <FormInput 
                label="Full Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
              />

              <FormInput
                label="Email Address"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email address"
                type="email"
              />

              <FormInput
                label="Phone Number"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter your phone number"
                type="tel"
              />

              <FormInput
                label="Location"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="City, State"
              />

            </div>

          </section>

          <div className="my-10 border-t border-gray-100" />

          {/* Education Details */}
          <section>

            <SectionHeading
              icon={GraduationCap}
              title="Education Details"
              description="Add your academic qualifications."
              color="purple"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-7 gap-y-6">

              <FormInput
                label="College / University"
                name="college"
                value={formData.college}
                onChange={handleChange}
                placeholder="Enter college name"
              />

              <div className="w-full">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Degree
                </label>

                <select
                  name="degree"
                  value={formData.degree}
                  onChange={handleChange}
                  className="w-full h-12 px-4 rounded-xl border border-gray-200 bg-white text-sm text-gray-800 outline-none focus:border-cyan-600 focus:ring-4 focus:ring-cyan-50"
                >
                  <option value="B.Tech">B.Tech</option>
                  <option value="B.E.">B.E.</option>
                  <option value="BCA">BCA</option>
                  <option value="MCA">MCA</option>
                  <option value="M.Tech">M.Tech</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <FormInput
                label="Branch / Specialization"
                name="branch"
                value={formData.branch}
                onChange={handleChange}
                placeholder="e.g. Computer Science"
              />

              <FormInput
                label="Graduation Year"
                name="graduationYear"
                value={formData.graduationYear}
                onChange={handleChange}
                placeholder="e.g. 2027"
              />

            </div>

          </section>

          <div className="my-10 border-t border-gray-100" />

          {/* Professional Details */}
          <section>

            <SectionHeading
              icon={BriefcaseBusiness}
              title="Professional Details"
              description="Share your professional experience and career goals."
              color="purple"
            />

            <div className="max-w-xl">
              <FormInput
                label="Experience"
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                placeholder="e.g. Fresher / 1 Year"
              />
            </div>

            <div className="mt-7">

              <div className="flex items-center gap-2 mb-3">
                <Target size={18} className="text-cyan-700" />

                <label className="text-sm font-semibold text-gray-700">
                  Career Objective
                </label>
              </div>

              <textarea
                name="objective"
                value={formData.objective}
                onChange={handleChange}
                rows={5}
                placeholder="Write your career objective..."
                className="w-full min-w-0 px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-800 outline-none resize-y transition focus:border-cyan-600 focus:ring-4 focus:ring-cyan-50 placeholder:text-gray-400"
              />

            </div>

          </section>

          <div className="my-10 border-t border-gray-100" />

          {/* Technical Skills */}
          <section>

            <SectionHeading
              icon={Code}
              title="Technical Skills"
              description="Add your programming languages, frameworks and tools."
              color="blue"
            />

            <div className="flex flex-col sm:flex-row gap-3">

              <input
                type="text"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAddSkill();
                  }
                }}
                placeholder="Enter a skill (e.g. React.js)"
                className="flex-1 min-w-0 h-12 px-4 rounded-xl border border-gray-200 text-sm outline-none focus:border-cyan-600 focus:ring-4 focus:ring-cyan-50"
              />

              <button
                type="button"
                onClick={handleAddSkill}
                className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#172d55] text-white text-sm font-semibold hover:bg-[#087eaa] transition"
              >
                <Plus size={18} />
                Add Skill
              </button>

            </div>

            {/* Skills List */}
            <div className="flex flex-wrap gap-3 mt-6">

              {skills.map((skill, index) => (
                <div
                  key={`${skill}-${index}`}
                  className="flex items-center gap-3 px-4 py-2.5 rounded-lg bg-cyan-50 text-cyan-800 text-sm font-medium border border-cyan-100"
                >
                  {skill}

                  <button
                    type="button"
                    onClick={() => handleDeleteSkill(index)}
                    className="text-red-500 hover:text-red-700 transition"
                    title="Remove skill"
                    aria-label={`Remove ${skill}`}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              ))}

              {skills.length === 0 && (
                <p className="text-sm text-gray-400">
                  No skills added yet.
                </p>
              )}

            </div>

          </section>

          {/* Bottom Save */}
          <div className="flex flex-col sm:flex-row justify-end gap-3 mt-10 pt-7 border-t border-gray-100">

            <button
              type="button"
              onClick={() => navigate("/dashboard")}
              className="px-6 py-3 rounded-xl border border-gray-200 text-gray-600 text-sm font-semibold hover:bg-gray-50 transition"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              className="flex items-center justify-center gap-2 px-8 py-3 rounded-xl bg-[#087eaa] text-white text-sm font-semibold shadow-sm hover:bg-[#06688f] transition disabled:opacity-60"
            >
              <Save size={18} />
              {saving ? "Saving..." : "Save Profile"}
            </button>

          </div>

        </div>

      </form>
    </div>
  );
}

export default ManageProfile;
