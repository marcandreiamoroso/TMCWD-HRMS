import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  UserRoundSearch,
  CalendarDays,
  Clock,
  ChartNoAxesCombined,
  FileText,
  ClipboardList,
  Bell,
  Droplets,
  Building2,
  BriefcaseBusiness,
  UserRound,
  LogOut,
} from "lucide-react";

const hrMenuItems = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/" },
  { name: "Employee Management", icon: Users, path: "/employees" },
  { name: "Departments", icon: Building2, path: "/departments" },
  { name: "Positions", icon: BriefcaseBusiness, path: "/positions" },
  { name: "Applicant Management", icon: UserRoundSearch, path: "/applicants" },
  { name: "Leave Management", icon: CalendarDays, path: "/leave" },
  { name: "Attendance", icon: Clock, path: "/attendance" },
  { name: "Performance", icon: ChartNoAxesCombined, path: "/performance" },
  { name: "Employee Requests", icon: FileText, path: "/requests" },
  { name: "Reports", icon: ClipboardList, path: "/reports" },
  { name: "Notifications", icon: Bell, path: "/notifications" },
];

const employeeMenuItems = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/" },
  { name: "My Profile", icon: UserRound, path: "/my-profile" },
  { name: "My Attendance", icon: Clock, path: "/my-attendance" },
  {
    name: "Leave Applications",
    icon: CalendarDays,
    path: "/leave-application",
  },
  { name: "Leave History", icon: CalendarDays, path: "/my-leave-history" },
  {
    name: "My Performance",
    icon: ChartNoAxesCombined,
    path: "/my-performance",
  },
  { name: "Request Documents", icon: FileText, path: "/request-documents" },
  { name: "Notifications", icon: Bell, path: "/notifications" },
];

function Sidebar({ role, onLogout }) {
  const isEmployee = role === "Employee";
  const menuItems = isEmployee ? employeeMenuItems : hrMenuItems;

  return (
    <aside className="w-64 h-screen bg-[#062B50] text-white flex flex-col shrink-0 sticky top-0">
      {/* Branding */}
      <div className="h-20 min-h-20 flex items-center gap-3 px-5 border-b border-white/10">
        <div className="bg-white rounded-full p-2">
          <Droplets size={25} className="text-blue-700" />
        </div>

        <div>
          <h1 className="font-bold text-lg">TMCWD HR</h1>
          <p className="text-xs text-blue-200">Human Resource System</p>
        </div>
      </div>

      {/* Account Information */}
      <div className="px-5 py-4 border-b border-white/10 shrink-0">
        <p className="text-xs text-blue-200">Logged in as</p>
        <p className="text-sm font-semibold mt-1">{role}</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 min-h-0 p-3 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-3 rounded-lg text-sm transition-colors ${
                  isActive
                    ? "bg-blue-600 text-white font-semibold"
                    : "text-blue-100 hover:bg-white/10"
                }`
              }
            >
              <Icon size={18} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Logout - Always at the bottom */}
      <div className="shrink-0 p-3 border-t border-white/10 bg-[#062B50]">
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm text-blue-100 hover:bg-red-500/20 hover:text-white transition-colors"
        >
          <LogOut size={18} />
          <span>Logout</span>
        </button>

        <p className="text-xs text-blue-200 text-center mt-3">
          TMCWD Human Resource Management
        </p>
      </div>
    </aside>
  );
}

export default Sidebar;
