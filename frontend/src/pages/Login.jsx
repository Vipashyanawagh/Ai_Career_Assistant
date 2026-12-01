
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Sparkles } from "lucide-react";
import { loginUser } from "../services/authService";

export default function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);

      const response = await loginUser({
        email: email.trim(),
        password: password
      });

      console.log("Login Response:", response);

      // Save token if backend returns one
      if (response.token) {
        localStorage.setItem("token", response.token);
      }

      // Save user details if backend returns user object
      if (response.user) {
        localStorage.setItem(
          "careerUser",
          JSON.stringify(response.user)
        );
      }

      alert("Login Successful!");

      navigate("/dashboard");

    } catch (error) {
      console.error("Login Error:", error);

      setError(
        error.response?.data?.message ||
        "Login failed. Please check your email and password."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b1530] flex items-center justify-center p-5">

      <div className="w-full max-w-md bg-[#14213f] border border-white/10 rounded-2xl p-8 shadow-2xl">

        <Link to="/" className="block text-center mb-7">
          <div className="w-14 h-14 bg-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-3">
            <Sparkles size={28} />
          </div>

          <h1 className="text-3xl font-bold text-white">
            Career<span className="text-cyan-400">AI</span>
          </h1>

          <p className="text-gray-400 text-sm mt-2">
            Welcome back! Login to continue.
          </p>
        </Link>

        <form onSubmit={handleLogin} className="space-y-5">

          <div>
            <label className="text-gray-300 text-sm block mb-2">
              Email Address
            </label>

            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full bg-[#0b1530] border border-white/10 rounded-lg px-4 py-3 text-white outline-none focus:border-cyan-400"
            />
          </div>

          <div>
            <label className="text-gray-300 text-sm block mb-2">
              Password
            </label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full bg-[#0b1530] border border-white/10 rounded-lg px-4 py-3 pr-12 text-white outline-none focus:border-cyan-400"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>
          </div>

          {error && (
            <p className="text-red-400 text-sm">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-white font-bold transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        <p className="text-gray-400 text-sm text-center mt-10">
          Don't have an account?{" "}
          <Link to="/signup" className="text-cyan-400 font-semibold">
            Sign Up
          </Link>
        </p>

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
