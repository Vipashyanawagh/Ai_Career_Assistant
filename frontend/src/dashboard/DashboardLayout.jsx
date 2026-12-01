
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";

function DashboardLayout() {
  return (
    <div className="min-h-screen w-full bg-[#f4f7fb] flex">

      {/* Sidebar */}
      <Sidebar />

      {/* Desktop Sidebar Space */}
      <div className="hidden lg:block w-72 shrink-0" />

      {/* Main Content */}
      <main className="flex-1 min-w-0 w-full p-4 pt-16 md:p-6 md:pt-16 lg:p-8">
        <div className="w-full min-w-0">
          <Outlet />
        </div>
      </main>

    </div>
  );
}

export default DashboardLayout;
