
import { useState } from "react";
import {
  Settings as SettingsIcon,
  User,
  Lock,
  Bell,
  Palette,
  Shield,
  Trash2,
  Save,
  Eye,
  EyeOff,
  Mail,
  BriefcaseBusiness,
} from "lucide-react";

function Settings() {
  const [activeTab, setActiveTab] = useState("account");
  const [showPassword, setShowPassword] = useState(false);

  const [settings, setSettings] = useState({
    name: "Vipashyana Wagh",
    email: "vipashyanawagh14@gmail.com",
    phone: "",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
    emailNotifications: true,
    jobAlerts: true,
    placementUpdates: true,
    profileVisibility: true,
    theme: "light",
  });

  const updateSetting = (key, value) => {
    setSettings((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleSave = () => {
    if (
      settings.newPassword &&
      settings.newPassword !== settings.confirmPassword
    ) {
      alert("New password and confirm password do not match!");
      return;
    }

    localStorage.setItem("careerSettings", JSON.stringify(settings));
    alert("Settings saved successfully!");
  };

  const tabs = [
    { id: "account", label: "Account", icon: User },
    { id: "security", label: "Security", icon: Lock },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "appearance", label: "Appearance", icon: Palette },
    { id: "privacy", label: "Privacy", icon: Shield },
  ];

  const inputClass =
    "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  const sectionClass =
    "rounded-2xl border border-gray-100 bg-white p-5 sm:p-7 shadow-sm";

  const Toggle = ({ checked, onChange }) => (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={`relative h-6 w-11 shrink-0 rounded-full transition ${
        checked ? "bg-blue-600" : "bg-gray-300"
      }`}
    >
      <span
        className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition ${
          checked ? "left-6" : "left-1"
        }`}
      />
    </button>
  );

  const renderContent = () => {
    switch (activeTab) {
      case "account":
        return (
          <div className={sectionClass}>
            <h2 className="text-lg font-bold text-[#172d55]">
              Account Information
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Manage your personal account details.
            </p>

            <div className="mt-7 space-y-5">
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Full Name
                </label>
                <input
                  className={inputClass}
                  value={settings.name}
                  onChange={(e) => updateSetting("name", e.target.value)}
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Email Address
                </label>
                <input
                  type="email"
                  className={inputClass}
                  value={settings.email}
                  onChange={(e) => updateSetting("email", e.target.value)}
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Phone Number
                </label>
                <input
                  type="tel"
                  placeholder="Enter your phone number"
                  className={inputClass}
                  value={settings.phone}
                  onChange={(e) => updateSetting("phone", e.target.value)}
                />
              </div>
            </div>
          </div>
        );

      case "security":
        return (
          <div className={sectionClass}>
            <h2 className="text-lg font-bold text-[#172d55]">
              Password & Security
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Keep your account secure with a strong password.
            </p>

            <div className="mt-7 space-y-5">
              {[
                ["currentPassword", "Current Password"],
                ["newPassword", "New Password"],
                ["confirmPassword", "Confirm New Password"],
              ].map(([key, label]) => (
                <div key={key}>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    {label}
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      className={inputClass + " pr-12"}
                      placeholder={`Enter ${label.toLowerCase()}`}
                      value={settings[key]}
                      onChange={(e) => updateSetting(key, e.target.value)}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-3 text-gray-400"
                    >
                      {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case "notifications":
        return (
          <div className={sectionClass}>
            <h2 className="text-lg font-bold text-[#172d55]">
              Notification Preferences
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Choose which notifications you want to receive.
            </p>

            <div className="mt-7 divide-y divide-gray-100">
              {[
                {
                  key: "emailNotifications",
                  title: "Email Notifications",
                  desc: "Receive important updates through email.",
                  icon: Mail,
                },
                {
                  key: "jobAlerts",
                  title: "Job Alerts",
                  desc: "Get notified about new job opportunities.",
                  icon: BriefcaseBusiness,
                },
                {
                  key: "placementUpdates",
                  title: "Placement Updates",
                  desc: "Stay updated about your placement progress.",
                  icon: Bell,
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.key}
                    className="flex items-center justify-between gap-4 py-5"
                  >
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                        <Icon size={20} />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-gray-800">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs text-gray-500">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                    <Toggle
                      checked={settings[item.key]}
                      onChange={(value) => updateSetting(item.key, value)}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        );

      case "appearance":
        return (
          <div className={sectionClass}>
            <h2 className="text-lg font-bold text-[#172d55]">
              Appearance
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Customize your dashboard appearance.
            </p>

            <div className="mt-7">
              <h3 className="text-sm font-semibold text-gray-700">
                Choose Theme
              </h3>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {["light", "dark"].map((theme) => (
                  <button
                    type="button"
                    key={theme}
                    onClick={() => updateSetting("theme", theme)}
                    className={`rounded-xl border-2 p-5 text-left transition ${
                      settings.theme === theme
                        ? "border-blue-600 bg-blue-50"
                        : "border-gray-200"
                    }`}
                  >
                    <div
                      className={`mb-4 h-16 rounded-lg ${
                        theme === "light" ? "bg-white border" : "bg-gray-800"
                      }`}
                    />
                    <span className="text-sm font-semibold capitalize text-gray-700">
                      {theme} Mode
                    </span>
                    <p className="mt-1 text-xs text-gray-500">
                      {theme === "light"
                        ? "Clean and bright interface."
                        : "Dark interface for low-light environments."}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        );

      case "privacy":
        return (
          <div className={sectionClass}>
            <h2 className="text-lg font-bold text-[#172d55]">
              Privacy & Data
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Manage your profile visibility and personal information.
            </p>

            <div className="mt-7 flex items-center justify-between gap-4 border-b border-gray-100 pb-5">
              <div>
                <h3 className="text-sm font-semibold text-gray-800">
                  Public Profile
                </h3>
                <p className="mt-1 text-xs text-gray-500">
                  Allow recruiters to view your professional profile.
                </p>
              </div>
              <Toggle
                checked={settings.profileVisibility}
                onChange={(value) =>
                  updateSetting("profileVisibility", value)
                }
              />
            </div>

            <div className="mt-8 rounded-xl border border-red-100 bg-red-50 p-5">
              <div className="flex items-center gap-2 text-red-600">
                <Trash2 size={20} />
                <h3 className="font-bold">Danger Zone</h3>
              </div>
              <p className="mt-2 text-sm text-gray-600">
                Permanently deleting your account will remove access to your
                career dashboard.
              </p>
              <button
                type="button"
                onClick={() => alert("Account deletion requires backend implementation.")}
                className="mt-4 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
              >
                Delete Account
              </button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#f4f7fb] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-7">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
              <SettingsIcon size={25} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#172d55] sm:text-3xl">
                Settings
              </h1>
              <p className="mt-1 text-sm text-gray-500">
                Manage your account preferences and settings.
              </p>
            </div>
          </div>
        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[250px_minmax(0,1fr)]">

          {/* Sidebar */}
          <div className="rounded-2xl border border-gray-100 bg-white p-3 shadow-sm">
            <p className="px-3 py-3 text-xs font-bold uppercase tracking-wider text-gray-400">
              Settings Menu
            </p>

            <div className="flex gap-2 overflow-x-auto lg:flex-col">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    type="button"
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                      activeTab === tab.id
                        ? "bg-blue-600 text-white shadow-md shadow-blue-100"
                        : "text-gray-600 hover:bg-blue-50 hover:text-blue-600"
                    }`}
                  >
                    <Icon size={19} />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Content */}
          <div className="min-w-0">
            {renderContent()}

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={handleSave}
                className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-3 text-sm font-semibold text-white shadow-md shadow-blue-100 transition hover:bg-blue-700"
              >
                <Save size={18} />
                Save Changes
              </button>
            </div>
          </div>
        </div>

        <p className="mt-8 text-center text-xs text-gray-400">
          Agentic AI Career & Placement Assistant
        </p>
      </div>
    </div>
  );
}

export default Settings;
