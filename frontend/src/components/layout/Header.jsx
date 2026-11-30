import { Bell, Search, ChevronDown, UserCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

function Header({ role }) {
  const navigate = useNavigate();

  const displayName =
    role === "Super Admin"
      ? "Administrator"
      : role === "HR Staff"
        ? "HR Staff"
        : "Employee";

  return (
    <header className="h-20 bg-white border-b border-slate-200 px-8 flex items-center justify-between">
      <div>
        <h2 className="text-lg font-semibold text-slate-800">
          TMCWD HR Management System
        </h2>
        <p className="text-xs text-slate-500">
          Trece Martires City Water District
        </p>
      </div>

      <div className="flex items-center gap-5">
        {/* <Search size={19} className="text-slate-500 cursor-pointer" /> */}
        <button
          onClick={() => navigate("/notifications")}
          className="relative text-slate-500 cursor-pointer transition-colors hover:text-slate-800"
          title="Notifications"
        >
          <Bell size={20} />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full" />
        </button>
        <div className="flex items-center gap-2">
          <UserCircle size={34} className="text-slate-500" />

          <div>
            <p className="text-sm font-medium text-slate-800">{displayName}</p>
            <p className="text-xs text-slate-500">{role}</p>
          </div>

          <ChevronDown size={15} className="text-slate-500" />
        </div>
      </div>
    </header>
  );
}

export default Header;
