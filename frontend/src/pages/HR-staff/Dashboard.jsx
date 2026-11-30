import {
  Users,
  CalendarDays,
  FileText,
  UserCheck,
  UserPlus,
  ClipboardList,
  Settings,
  ArrowUpRight,
  Clock,
  Calendar,
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import { Link } from "react-router-dom";

const summaryCards = [
  {
    title: "Total Employees",
    value: "0",
    description: "Registered employees",
    icon: Users,
    color: "blue",
  },
  {
    title: "Pending Leave",
    value: "0",
    description: "Awaiting approval",
    icon: CalendarDays,
    color: "amber",
  },
  {
    title: "Pending Requests",
    value: "0",
    description: "Employee requests",
    icon: FileText,
    color: "violet",
  },
  {
    title: "Active Users",
    value: "0",
    description: "Active system accounts",
    icon: UserCheck,
    color: "emerald",
  },
];

const chartData = [
  { date: "Week 1", employees: 0 },
  { date: "Week 2", employees: 0 },
  { date: "Week 3", employees: 0 },
  { date: "Week 4", employees: 0 },
];

const quickActions = [
  {
    title: "Add Employee",
    description: "Register a new employee",
    icon: UserPlus,
    path: "/employees",
  },
  {
    title: "Manage Leave",
    description: "Review leave applications",
    icon: CalendarDays,
    path: "/leave",
  },
  {
    title: "View Reports",
    description: "Access HR reports",
    icon: ClipboardList,
    path: "/reports",
  },
  {
    title: "System Settings",
    description: "Configure the system",
    icon: Settings,
    path: "/settings",
  },
];

function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Page Heading */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Dashboard</h1>
          <p className="text-sm text-slate-500 mt-1">
            Welcome to the TMCWD HRMS dashboard.
          </p>
        </div>

        <p className="text-sm text-slate-500">System Overview</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {summaryCards.map((card) => {
          const Icon = card.icon;

          const iconColors = {
            blue: "bg-blue-50 text-blue-600",
            amber: "bg-amber-50 text-amber-600",
            violet: "bg-violet-50 text-violet-600",
            emerald: "bg-emerald-50 text-emerald-600",
          };

          return (
            <div
              key={card.title}
              className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">{card.title}</p>

                  <h2 className="text-3xl font-bold text-slate-800 mt-2">
                    {card.value}
                  </h2>
                </div>

                <div className={`p-3 rounded-xl ${iconColors[card.color]}`}>
                  <Icon size={24} />
                </div>
              </div>

              <p className="text-xs text-slate-400 mt-4">{card.description}</p>
            </div>
          );
        })}
      </div>

      {/* Chart and Quick Actions */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        {/* System Overview Chart */}
        <div className="xl:col-span-2 bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-semibold text-slate-800">System Overview</h2>
              <p className="text-xs text-slate-500 mt-1">
                Employee registration overview
              </p>
            </div>

            <span className="text-xs bg-slate-100 text-slate-600 px-3 py-2 rounded-lg">
              This Month
            </span>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient
                    id="employeeGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#2563eb" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                  </linearGradient>
                </defs>

                <CartesianGrid strokeDasharray="3 3" vertical={false} />

                <XAxis
                  dataKey="date"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 12, fill: "#64748b" }}
                />

                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 12, fill: "#64748b" }}
                />

                <Tooltip />

                <Area
                  type="monotone"
                  dataKey="employees"
                  stroke="#2563eb"
                  strokeWidth={3}
                  fill="url(#employeeGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          <h2 className="font-semibold text-slate-800 mb-4">Quick Actions</h2>

          <div className="space-y-3">
            {quickActions.map((action) => {
              const Icon = action.icon;

              return (
                <Link
                  key={action.title}
                  to={action.path}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-50 transition-colors group"
                >
                  <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                    <Icon size={19} />
                  </div>

                  <div className="flex-1">
                    <p className="text-sm font-medium text-slate-700">
                      {action.title}
                    </p>
                    <p className="text-xs text-slate-400">
                      {action.description}
                    </p>
                  </div>

                  <ArrowUpRight
                    size={16}
                    className="text-slate-400 group-hover:text-blue-600"
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Recent Activities and Upcoming Events */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-semibold text-slate-800">Recent Activities</h2>

            <span className="text-xs text-blue-600">View All</span>
          </div>

          <div className="flex flex-col items-center justify-center py-10 text-center">
            <Clock size={32} className="text-slate-300 mb-3" />
            <p className="text-sm font-medium text-slate-600">
              No recent activities
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Activities will appear here when users interact with the system.
            </p>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-semibold text-slate-800">Upcoming Events</h2>

            <span className="text-xs text-blue-600">View Calendar</span>
          </div>

          <div className="flex flex-col items-center justify-center py-10 text-center">
            <Calendar size={32} className="text-slate-300 mb-3" />
            <p className="text-sm font-medium text-slate-600">
              No upcoming events
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Scheduled events will appear here.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
