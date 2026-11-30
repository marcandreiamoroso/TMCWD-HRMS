import {
  Clock,
  CalendarDays,
  FileText,
  ClipboardCheck,
  ArrowRight,
  Bell,
  CalendarCheck,
  UserRound,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  // Sample employee information for the prototype
  const employee = {
    name: "Juan Dela Cruz",
    employeeId: "TMCWD-2026-001",
    department: "Human Resources",
    position: "HR Officer",
  };

  const summaryCards = [
    {
      title: "Attendance Today",
      value: "Present",
      description: "Time In: 8:00 AM",
      icon: Clock,
      color: "bg-green-50 text-green-600",
    },
    {
      title: "Leave Balance",
      value: "12 Days",
      description: "Available leave credits",
      icon: CalendarDays,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Pending Leave",
      value: "1",
      description: "Application awaiting approval",
      icon: ClipboardCheck,
      color: "bg-orange-50 text-orange-600",
    },
    {
      title: "Document Requests",
      value: "1",
      description: "Request currently processing",
      icon: FileText,
      color: "bg-purple-50 text-purple-600",
    },
  ];

  const recentActivities = [
    {
      title: "Vacation Leave Application Submitted",
      description: "Your leave application is awaiting approval.",
      date: "December 1, 2026",
      icon: CalendarDays,
      color: "text-blue-600 bg-blue-50",
    },
    {
      title: "Certificate of Employment Requested",
      description: "Your document request is being processed.",
      date: "November 30, 2026",
      icon: FileText,
      color: "text-purple-600 bg-purple-50",
    },
    {
      title: "Attendance Recorded",
      description: "Your attendance was recorded successfully.",
      date: "December 1, 2026",
      icon: Clock,
      color: "text-green-600 bg-green-50",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-[#062B50] to-[#0B65A5] rounded-2xl p-7 text-white flex flex-col md:flex-row md:items-center md:justify-between gap-5">
        <div>
          <p className="text-blue-200 text-sm">Employee Dashboard</p>

          <h1 className="text-2xl md:text-3xl font-bold mt-2">
            Welcome back, {employee.name}!
          </h1>

          <p className="text-blue-100 text-sm mt-2">
            Here's an overview of your employee account and activities.
          </p>

          <div className="flex flex-wrap gap-4 mt-5 text-sm text-blue-100">
            <span>{employee.employeeId}</span>
            <span>{employee.department}</span>
            <span>{employee.position}</span>
          </div>
        </div>

        <div className="hidden md:flex w-20 h-20 rounded-2xl bg-white/10 items-center justify-center">
          <UserRound size={45} className="text-white" />
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {summaryCards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{card.title}</p>

                  <h2 className="text-2xl font-bold text-[#062B50] mt-2">
                    {card.value}
                  </h2>
                </div>

                <div className={`p-3 rounded-xl ${card.color}`}>
                  <Icon size={23} />
                </div>
              </div>

              <p className="text-xs text-gray-400 mt-3">{card.description}</p>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
        <div className="mb-5">
          <h2 className="text-lg font-semibold text-[#062B50]">
            Quick Actions
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Access your commonly used employee services.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <button
            onClick={() => navigate("/leave-application")}
            className="flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:border-blue-400 hover:bg-blue-50/50 transition text-left"
          >
            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
                <CalendarCheck size={21} />
              </div>
              <div>
                <p className="font-semibold text-sm text-gray-800">
                  Apply for Leave
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Submit a leave application
                </p>
              </div>
            </div>
            <ArrowRight size={18} className="text-gray-400" />
          </button>

          <button
            onClick={() => navigate("/request-documents")}
            className="flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:border-blue-400 hover:bg-blue-50/50 transition text-left"
          >
            <div className="flex items-center gap-3">
              <div className="p-3 bg-purple-50 text-purple-600 rounded-lg">
                <FileText size={21} />
              </div>
              <div>
                <p className="font-semibold text-sm text-gray-800">
                  Request Documents
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Request HR documents
                </p>
              </div>
            </div>
            <ArrowRight size={18} className="text-gray-400" />
          </button>

          <button
            onClick={() => navigate("/my-attendance")}
            className="flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:border-blue-400 hover:bg-blue-50/50 transition text-left"
          >
            <div className="flex items-center gap-3">
              <div className="p-3 bg-green-50 text-green-600 rounded-lg">
                <Clock size={21} />
              </div>
              <div>
                <p className="font-semibold text-sm text-gray-800">
                  View Attendance
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Check your attendance records
                </p>
              </div>
            </div>
            <ArrowRight size={18} className="text-gray-400" />
          </button>
        </div>
      </div>

      {/* Recent Activities and Announcements */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        {/* Recent Activities */}
        <div className="xl:col-span-2 bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-lg font-semibold text-[#062B50]">
                Recent Activities
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Your latest account activities.
              </p>
            </div>

            <button
              onClick={() => navigate("/notifications")}
              className="text-sm text-blue-600 hover:text-blue-800 font-medium"
            >
              View all
            </button>
          </div>

          <div className="space-y-5">
            {recentActivities.map((activity, index) => {
              const Icon = activity.icon;

              return (
                <div key={index} className="flex items-start gap-4">
                  <div className={`p-3 rounded-xl ${activity.color}`}>
                    <Icon size={20} />
                  </div>

                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-800">
                      {activity.title}
                    </p>

                    <p className="text-sm text-gray-500 mt-1">
                      {activity.description}
                    </p>

                    <p className="text-xs text-gray-400 mt-2">
                      {activity.date}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Announcements */}
        <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-5">
            <Bell size={20} className="text-blue-600" />
            <h2 className="text-lg font-semibold text-[#062B50]">
              Announcements
            </h2>
          </div>

          <div className="space-y-4">
            <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
              <p className="text-xs font-semibold text-blue-700">
                HR ANNOUNCEMENT
              </p>
              <h3 className="text-sm font-semibold text-gray-800 mt-2">
                Upcoming Holiday
              </h3>
              <p className="text-sm text-gray-600 mt-2">
                Please check the official holiday schedule for December.
              </p>
              <p className="text-xs text-gray-400 mt-3">December 1, 2026</p>
            </div>

            <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
              <p className="text-xs font-semibold text-green-700">REMINDER</p>
              <h3 className="text-sm font-semibold text-gray-800 mt-2">
                Update Your Information
              </h3>
              <p className="text-sm text-gray-600 mt-2">
                Make sure your personal and contact information is up to date.
              </p>
              <button
                onClick={() => navigate("/my-profile")}
                className="text-xs font-semibold text-blue-600 mt-3 hover:underline"
              >
                View My Profile
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
