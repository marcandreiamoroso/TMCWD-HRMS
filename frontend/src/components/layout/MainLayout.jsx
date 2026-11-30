import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header from "./Header";

function MainLayout({ role, onLogout }) {
  return (
    <div className="min-h-screen flex bg-[#F3F7FC]">
      <Sidebar role={role} onLogout={onLogout} />

      <div className="flex-1 min-w-0">
        <Header role={role} />

        <main className="p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default MainLayout;
