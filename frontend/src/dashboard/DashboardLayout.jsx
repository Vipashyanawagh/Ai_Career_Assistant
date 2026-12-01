
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";

function DashboardLayout() {
  return (
   <div className="min-h-screen w-full bg-[#f4f7fb] flex flex-col lg:flex-row gap-4">

  {/* Sidebar */}
  <aside className="w-full lg:w-72 lg:min-w-72 lg:shrink-0">
    <Sidebar />
  </aside>

  {/* Main Content */}
  <div className="flex-1 min-w-0 w-full overflow-x-hidden">
    <main className="w-full min-w-0 p-4 md:p-6 lg:p-8">
      <div>  
         <Outlet />
      </div>
   
    </main>
  </div>

</div>
  );
}

export default DashboardLayout;
