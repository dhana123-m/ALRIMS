import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import TopNavbar from "../components/TopNavbar";

export default function DashboardLayout() {
  return (
    <div className="flex h-screen bg-[#050B18] text-white">

      <Sidebar />

      <div className="flex flex-col flex-1">

        <TopNavbar />

        <main className="flex-1 overflow-auto p-6">

          <Outlet />

        </main>

      </div>

    </div>
  );
}