
import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

import {
  LayoutDashboard,
  UserRound,
  FileText,
  BriefcaseBusiness,
  Settings,
 
  Menu,
  X,
  Sparkles,
} from "lucide-react";

const menuItems = [
  {
    name: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
 {
  name: "Manage Profile",
  path: "/dashboard/manage-profile",
  icon: UserRound,
},
  {
    name: "Cover Letter",
    path: "/dashboard/cover-letter",
    icon: FileText,
  },
  {
    name: "Portfolio",
    path: "/dashboard/portfolio",
    icon: BriefcaseBusiness,
  },
  {
    name: "Settings",
    path: "/dashboard/settings",
    icon: Settings,
  },
];

function Sidebar({ user, onLogout }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

 

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="lg:hidden fixed top-0 left-4 z-50 p-2.5 bg-white text-[#101c36] rounded-xl shadow-md"
      >
        {mobileOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
        />
      )}

      {/* Main Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 z-40
          h-screen w-72
          bg-[#101c36] text-white
          flex flex-col
          shadow-xl
          transition-transform duration-300
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0
        `}
      >

        {/* Logo Section */}
      <div className="px-6 pb-2 border-b border-white/10 shrink-0">

  <div className="flex items-center gap-3">

    <div className="bg-cyan-500 p-2.5 rounded-xl shadow-md shadow-cyan-500/20">
      <Sparkles size={23} />
    </div>

    <div>
      <h1 className="text-xl font-bold tracking-wide pb-3 ">
        CareerAI
      </h1>

   <p className="text-xs text-gray-400 mt-1 pb-3">
        Career Assistant
      </p>
    </div>

  </div>

</div>

        {/* Center Navigation Section */}
       
{/* Navigation Section */}

{/* Navigation Section */}

{/* Navigation Section */}
<nav className="flex-1 px-6 flex items-start justify-center">
  <div className="mx-auto mt-5 w-full max-w-[250px] pl-8 pr-3">
    <div className="flex flex-col gap-8">

      {menuItems.map((item) => {
        const Icon = item.icon;

        return (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/dashboard"}
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `flex w-full items-center gap-4 rounded-xl px-5 py-3.5 transition-all duration-200 ${
                isActive
                  ? "bg-cyan-500 text-white shadow-lg shadow-cyan-500/20"
                  : "text-gray-300 hover:bg-white/10 hover:text-white"
              }`
            }
          >
            <Icon size={22} strokeWidth={2} className="shrink-0" />

            <span className="text-sm font-semibold tracking-wide">
              {item.name}
            </span>
          </NavLink>
        );
      })}

    </div>
  </div>
</nav>



        {/* Bottom Profile Section */}
     

      </aside>
    </>
  );
}

export default Sidebar;
