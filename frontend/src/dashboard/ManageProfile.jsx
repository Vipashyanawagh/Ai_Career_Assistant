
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
  Mail,
  Phone,
  MapPin,
  Target,
} from "lucide-react";

// Get saved user data
const getSavedUser = () => {
  try {
    return JSON.parse(localStorage.getItem("user") || "{}");
  } catch {
    return {};
  }
};

function ManageProfile() {
  const navigate = useNavigate();

  const savedUser = getSavedUser();
  const savedProfile = JSON.parse(
    localStorage.getItem("profile") || "{}"
  );

  const [formData, setFormData] = useState({
    name: savedProfile.name || savedUser.name || savedUser.fullName || "",
    email: savedProfile.email || savedUser.email || "",
    phone: savedProfile.phone || "",
    location: savedProfile.location || "",
    college: savedProfile.college || "",
    degree: savedProfile.degree || "B.Tech",
    branch: savedProfile.branch || "Computer Science",
    graduationYear: savedProfile.graduationYear || "2027",
    experience: savedProfile.experience || "",
    objective: savedProfile.objective || "",
    profileImage:
      savedProfile.profileImage || savedUser.profileImage || "",
  });

  const [skills, setSkills] = useState(
    savedProfile.skills || ["React.js", "Node.js", "MongoDB"]
  );

  const [newSkill, setNewSkill] = useState("");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Upload profile image
  const handleImageUpload = (e) => {
    const file = e.target.files[0];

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
    };

    reader.readAsDataURL(file);
  };

  // Add skill
  const handleAddSkill = () => {
    const skill = newSkill.trim();

    if (!skill) return;

    if (skills.some((item) => item.toLowerCase() === skill.toLowerCase())) {
      return;
    }

    setSkills((prev) => [...prev, skill]);
    setNewSkill("");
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

      // Update existing user information too
      const currentUser = getSavedUser();

      const updatedUser = {
        ...currentUser,
        name: formData.name,
        fullName: formData.name,
        email: formData.email,
        profileImage: formData.profileImage,
      };

      localStorage.setItem("user", JSON.stringify(updatedUser));

      setMessage("Profile saved successfully!");
    } catch (error) {
      console.error("Profile Save Error:", error);
      setMessage("Unable to save profile. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  // Reusable input
  const FormInput = ({
    label,
    name,
    placeholder,
    type = "text",
  }) => (
    <div className="w-full min-w-0">
      <label className="block text-sm font-semibold text-gray-700 mb-2">
        {label}
      </label>

      <input
        type={type}
        name={name}
        value={formData[name]}
        onChange={handleChange}
        placeholder={placeholder}
        className="w-full min-w-0 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100 transition"
      />
    </div>
  );

  return (
   <div className="w-full min-w-0 max-w-full overflow-x-hidden bg-[#f4f7fb]">
      <form onSubmit={handleSave} className="w-full min-w-0">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-7">

          <div>
            <button
              type="button"
              onClick={() => navigate("/dashboard")}
              className="flex items-center gap-2 text-sm text-gray-500 hover:text-cyan-700 mb-3"
            >
              <ArrowLeft size={17} />
              Back to Dashboard
            </button>

            <h1 className="text-2xl md:text-3xl font-bold text-[#172d55]">
              Manage Profile
            </h1>

            <p className="text-sm text-gray-500 mt-2">
              Update your personal information and professional details.
            </p>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="flex items-center justify-center gap-2 bg-[#087eaa] hover:bg-[#06688f] disabled:opacity-60 text-white px-6 py-3 rounded-xl font-semibold text-sm shadow-sm transition"
          >
            <Save size={18} />
            {saving ? "Saving..." : "Save Profile"}
          </button>

        </div>

        {/* Message */}
        {message && (
          <div
            className={`mb-5 p-4 rounded-xl text-sm ${
              message.includes("successfully")
                ? "bg-green-50 text-green-700 border border-green-200"
                : "bg-red-50 text-red-700 border border-red-200"
            }`}
          >
            {message}
          </div>
        )}

        {/* Profile Photo */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sm:p-7 mb-6">

          <h2 className="text-lg font-bold text-[#172d55] mb-6">
            Profile Information
          </h2>

          <div className="flex flex-col sm:flex-row items-center gap-5">

            <div className="relative shrink-0">

              {formData.profileImage ? (
                <img
                  src={formData.profileImage}
                  alt="Profile"
                  className="w-28 h-28 rounded-full object-cover border-4 border-cyan-100"
                />
              ) : (
                <div className="w-28 h-28 rounded-full bg-cyan-50 flex items-center justify-center border-4 border-cyan-100">
                  <UserRound size={48} className="text-cyan-700" />
                </div>
              )}

              <label className="absolute bottom-0 right-0 bg-[#087eaa] text-white p-2 rounded-full cursor-pointer shadow-md hover:bg-blue-700">
                <Camera size={17} />

                <input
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
        
{/* Personal Details */}
<div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5 mt-10">

  <div className="max-w-[320px] w-full pt-3 ">
    <FormInput label="Full Name" name="name" placeholder="Enter your full name" />
  </div>

  <div className="max-w-[320px] w-full">
    <FormInput label="Email Address" name="email" placeholder="Enter your email" type="email" />
  </div>

  <div className="max-w-[320px] w-full">
    <FormInput label="Phone Number" name="phone" placeholder="Enter your phone number" type="tel" />
  </div>

  <div className="max-w-[320px] w-full">
    <FormInput label="Location" name="location" placeholder="City, State" />
  </div>

</div>

         
         </div>

        {/* Education */}
       

        {/* Professional Details */}
        

<div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sm:p-7 mt-5 mb-6">

  <div className="flex items-center gap-3 mb-6">
    <div className="p-3 bg-purple-50 text-purple-600 rounded-xl">
      <BriefcaseBusiness size={23} />
    </div>

    <div className="mt-4 mb-4">
  <h2 className="text-lg font-bold text-[#172d55]">
    Professional Details
  </h2>
  <p className="text-xs text-gray-500">
    Share your professional experience.
  </p>
</div>
  </div>

  {/* Experience */}
  <div className="max-w-md">
    <FormInput
      label="Experience"
      name="experience"
      placeholder="e.g. Fresher"
    />
  </div>

  {/* Career Objective */}
  <div className="mt-6 max-w-2xl">

    <div className="flex items-center gap-2 mb-3">
      <Target size={19} className="text-cyan-700" />

      <label className="text-sm font-semibold text-gray-700">
        Career Objective
      </label>
    </div>

    <textarea
      name="objective"
      value={formData.objective}
      onChange={handleChange}
      rows={4}
      placeholder="Write your career objective..."
      className="w-full min-w-0 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100 resize-y"
    />

  </div>
</div>



        {/* Skills */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sm:p-7 mb-6">

          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-cyan-50 text-cyan-700 rounded-xl">
              <Code size={23} />
            </div>

            <div>
              <h2 className="text-lg font-bold text-[#172d55]">
                Technical Skills
              </h2>
              <p className="text-xs text-gray-500">
                Add your technical skills.
              </p>
            </div>
          </div>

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
              className="flex-1 min-w-0 border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-cyan-500"
            />

            <button
              type="button"
              onClick={handleAddSkill}
              className="flex items-center justify-center gap-2 bg-[#172d55] text-white px-5 py-3 rounded-xl hover:bg-[#087eaa] transition"
            >
              <Plus size={18} />
              Add Skill
            </button>

          </div>

          <div className="flex flex-wrap gap-3 mt-5">

            {skills.map((skill, index) => (
              <div
                key={`${skill}-${index}`}
                className="flex items-center gap-2 bg-cyan-50 text-cyan-800 px-4 py-2 rounded-lg text-sm font-medium"
              >
                {skill}

                <button
                  type="button"
                  onClick={() => handleDeleteSkill(index)}
                  className="text-red-500 hover:text-red-700"
                  title="Remove skill"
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
        </div>

        {/* Bottom Save Button */}
        <div className="flex justify-end pb-6">

          <button
            type="submit"
            disabled={saving}
            className="flex items-center justify-center gap-2 bg-[#087eaa] hover:bg-[#06688f] text-white px-8 py-3 rounded-xl font-semibold shadow-md transition disabled:opacity-60"
          >
            <Save size={18} />
            {saving ? "Saving..." : "Save Profile"}
          </button>

        </div>

      </form>
    </div>
  );
}

export default ManageProfile;
