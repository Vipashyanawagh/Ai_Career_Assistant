
import { Link, NavLink } from "react-router-dom";
import {
  Home,
  FileText,
  MessageSquare,
  TrendingUp,
  BriefcaseBusiness,
  History,
  Menu,
  X
} from "lucide-react";
import { useState } from "react";

const navItems = [
  { name: "Home", path: "/", icon: Home },
  { name: "Resume Checker", path: "/resume", icon: FileText },
  { name: "Mock Interview", path: "/interview", icon: MessageSquare },
  { name: "Skill Gap", path: "/skills", icon: TrendingUp },
  { name: "Job Match", path: "/jobs", icon: BriefcaseBusiness },
  { name: "History", path: "/history", icon: History },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="relative z-50 border-b border-white/10 bg-[#101b38]/95 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        <div className="h-20 flex items-center justify-between">

          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500 flex items-center justify-center font-bold text-white text-lg">
              CA
            </div>

            <span className="text-white text-xl font-bold">
              Career<span className="text-cyan-400">AI</span>
            </span>
          </Link>

          <div className="hidden xl:flex items-center gap-5">
            {navItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition ${
                      isActive
                        ? "bg-cyan-500/20 text-cyan-300"
                        : "text-gray-300 hover:text-cyan-300"
                    }`
                  }
                >
                  <Icon size={16} />
                  {item.name}
                </NavLink>
              );
            })}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/login"
              className="text-white hover:text-cyan-400 px-3 py-2"
            >
              Login
            </Link>

            <Link
              to="/signup"
              className="bg-cyan-500 hover:bg-cyan-400 text-white px-5 py-2.5 rounded-full font-semibold transition"
            >
              Sign Up
            </Link>
          </div>

          <button
            className="xl:hidden text-white"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>

        </div>

        {menuOpen && (
          <div className="xl:hidden pb-5 space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-3 text-gray-300 p-3 hover:bg-white/10 rounded-lg"
              >
                <item.icon size={18} />
                {item.name}
              </Link>
            ))}

            <div className="flex gap-3 pt-3">
              <Link to="/login" className="text-white p-3">
                Login
              </Link>

              <Link to="/signup" className="bg-cyan-500 text-white px-5 py-3 rounded-lg">
                Sign Up
              </Link>
            </div>
          </div>
        )}

      </div>
    </nav>
  );
}
