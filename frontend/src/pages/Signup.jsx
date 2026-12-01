
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Sparkles } from "lucide-react";
import { registerUser } from "../services/authService";

export default function Signup() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [error, setError] = useState("");

  // Handle Input Changes
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // Signup API Integration
  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");

    if (form.password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    try {
      setLoading(true);

      const userData = {
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password
      };

      const response = await registerUser(userData);

      console.log("Signup Response:", response);

      alert("Registration Successful!");

      navigate("/login");

    } catch (error) {
      console.error("Signup Error:", error);

      setError(
        error.response?.data?.message ||
        "Registration failed. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b1530] flex items-center justify-center p-5">

      <div className="w-full max-w-md bg-[#14213f] border border-white/10 rounded-2xl p-8 shadow-2xl">

        {/* Logo */}
        <Link to="/" className="block text-center mb-7">

          <div className="w-14 h-14 bg-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-3">
            <Sparkles size={28} />
          </div>

          <h1 className="text-3xl font-bold text-white">
            Career<span className="text-cyan-400">AI</span>
          </h1>

          <p className="text-gray-400 text-sm mt-2">
            Create your student account.
          </p>

        </Link>

        {/* Signup Form */}
        <form onSubmit={handleSignup} className="space-y-4">

          {/* Full Name */}
          <div>
            <label className="text-gray-300 text-sm block mb-2">
              Full Name
            </label>

            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              placeholder="Enter your full name"
              className="w-full bg-[#0b1530] border border-white/10 rounded-lg px-4 py-3 text-white outline-none focus:border-cyan-400"
            />
          </div>

          {/* Email */}
          <div>
            <label className="text-gray-300 text-sm block mb-2">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              placeholder="Enter your email"
              className="w-full bg-[#0b1530] border border-white/10 rounded-lg px-4 py-3 text-white outline-none focus:border-cyan-400"
            />
          </div>

          {/* Password */}
          <div>
            <label className="text-gray-300 text-sm block mb-2">
              Password
            </label>

            <div className="relative">

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={form.password}
                onChange={handleChange}
                required
                minLength={6}
                placeholder="Create password"
                className="w-full bg-[#0b1530] border border-white/10 rounded-lg px-4 py-3 pr-12 text-white outline-none focus:border-cyan-400"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
              >
                {showPassword ? (
                  <EyeOff size={19} />
                ) : (
                  <Eye size={19} />
                )}
              </button>

            </div>
          </div>

          {/* Error Message */}
          {error && (
            <p className="text-red-400 text-sm">
              {error}
            </p>
          )}

          {/* Signup Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-white font-bold transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>

        </form>

        {/* Login Link */}
        <p className="text-gray-400 text-sm text-center mt-6">
          Already have an account?{" "}

          <Link
            to="/login"
            className="text-cyan-400 font-semibold"
          >
            Login
          </Link>
        </p>

        {/* Back Home */}
        <Link
          to="/"
          className="block text-center text-gray-500 text-sm mt-5 hover:text-white"
        >
          Back to Home
        </Link>

      </div>
    </div>
  );
}
