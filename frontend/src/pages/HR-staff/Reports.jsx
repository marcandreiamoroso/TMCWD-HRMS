import { useMemo, useState } from "react";
import {
  Download,
  FileText,
  Users,
  CalendarDays,
  ClipboardList,
  TrendingUp,
  BarChart3,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const departmentData = [
  { name: "HR", employees: 12 },
  { name: "Finance", employees: 9 },
  { name: "Admin", employees: 15 },
  { name: "Operations", employees: 24 },
];

const attendanceData = [
  { day: "Mon", present: 48, absent: 3, late: 2 },
  { day: "Tue", present: 50, absent: 2, late: 1 },
  { day: "Wed", present: 47, absent: 4, late: 3 },
  { day: "Thu", present: 49, absent: 2, late: 2 },
  { day: "Fri", present: 46, absent: 5, late: 2 },
];

const leaveData = [
  { name: "Approved", value: 18, color: "#16A34A" },
  { name: "Pending", value: 7, color: "#EAB308" },
  { name: "Rejected", value: 3, color: "#DC2626" },
];

const requestData = [
  { name: "Completed", value: 24, color: "#16A34A" },
  { name: "Processing", value: 8, color: "#3B82F6" },
  { name: "Pending", value: 6, color: "#EAB308" },
];

function downloadCSV(filename, rows) {
  const csv = rows
    .map((row) =>
      row
        .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
        .join(","),
    )
    .join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = filename;
  link.click();

  URL.revokeObjectURL(url);
}

function Reports() {
  const [reportType, setReportType] = useState("All Reports");
  const [dateRange, setDateRange] = useState("This Month");

  const reportCards = [
    {
      title: "Employee Summary",
      description: "Employee headcount and department distribution.",
      icon: Users,
      color: "text-blue-600",
      bg: "bg-blue-50",
      type: "Employee",
    },
    {
      title: "Attendance Report",
      description: "Present, absent, and late attendance records.",
      icon: CalendarDays,
      color: "text-green-600",
      bg: "bg-green-50",
      type: "Attendance",
    },
    {
      title: "Leave Report",
      description: "Leave applications and approval summaries.",
      icon: ClipboardList,
      color: "text-purple-600",
      bg: "bg-purple-50",
      type: "Leave",
    },
    {
      title: "Employee Requests",
      description: "Document requests and processing status.",
      icon: FileText,
      color: "text-orange-600",
      bg: "bg-orange-50",
      type: "Requests",
    },
  ];

  const visibleCards = useMemo(() => {
    if (reportType === "All Reports") return reportCards;
    return reportCards.filter((card) => card.type === reportType);
  }, [reportType]);

  const handleDownloadSummary = () => {
    downloadCSV("tmcwd-hrms-summary.csv", [
      ["TMCWD HRMS - Sample HR Summary"],
      ["Report Period", dateRange],
      [],
      ["Department", "Employee Count"],
      ...departmentData.map((item) => [item.name, item.employees]),
      [],
      ["Attendance Day", "Present", "Absent", "Late"],
      ...attendanceData.map((item) => [
        item.day,
        item.present,
        item.absent,
        item.late,
      ]),
      [],
      ["Leave Status", "Count"],
      ...leaveData.map((item) => [item.name, item.value]),
      [],
      ["Request Status", "Count"],
      ...requestData.map((item) => [item.name, item.value]),
    ]);
  };

  const handleDownloadDepartment = () => {
    downloadCSV("tmcwd-department-summary.csv", [
      ["Department", "Employee Count"],
      ...departmentData.map((item) => [item.name, item.employees]),
    ]);
  };

  const handleDownloadAttendance = () => {
    downloadCSV("tmcwd-attendance-summary.csv", [
      ["Day", "Present", "Absent", "Late"],
      ...attendanceData.map((item) => [
        item.day,
        item.present,
        item.absent,
        item.late,
      ]),
    ]);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#123456]">
            Reports & Analytics
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            View HR statistics and generate management reports.
          </p>
        </div>

        <button
          onClick={handleDownloadSummary}
          className="flex items-center justify-center gap-2 bg-[#0875C9] hover:bg-[#0665AD] text-white px-4 py-2.5 rounded-lg text-sm font-medium"
        >
          <Download size={18} />
          Download Summary
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          {
            label: "Total Employees",
            value: "60",
            icon: Users,
            color: "text-blue-600",
            bg: "bg-blue-50",
          },
          {
            label: "Present Today",
            value: "48",
            icon: CalendarDays,
            color: "text-green-600",
            bg: "bg-green-50",
          },
          {
            label: "Pending Leaves",
            value: "7",
            icon: ClipboardList,
            color: "text-yellow-600",
            bg: "bg-yellow-50",
          },
          {
            label: "Completed Requests",
            value: "24",
            icon: TrendingUp,
            color: "text-purple-600",
            bg: "bg-purple-50",
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{item.label}</p>
                  <h2 className="text-2xl font-bold text-gray-800 mt-2">
                    {item.value}
                  </h2>
                </div>
                <div className={`${item.bg} ${item.color} p-3 rounded-xl`}>
                  <Icon size={23} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="font-semibold text-gray-800">Report Filters</h2>
            <p className="text-sm text-gray-500 mt-1">
              Select which reports you want to view.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <select
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-600 outline-none focus:border-blue-400"
            >
              <option>All Reports</option>
              <option value="Employee">Employee</option>
              <option value="Attendance">Attendance</option>
              <option value="Leave">Leave</option>
              <option value="Requests">Requests</option>
            </select>

            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-600 outline-none focus:border-blue-400"
            >
              <option>This Month</option>
              <option>Last Month</option>
              <option>This Quarter</option>
              <option>This Year</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        {visibleCards.some((card) => card.type === "Employee") && (
          <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-5">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="font-semibold text-gray-800">
                  Employees by Department
                </h2>
                <p className="text-xs text-gray-500 mt-1">
                  Sample employee distribution
                </p>
              </div>
              <button
                onClick={handleDownloadDepartment}
                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                title="Download department report"
              >
                <Download size={18} />
              </button>
            </div>

            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={departmentData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Bar
                    dataKey="employees"
                    fill="#0875C9"
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {visibleCards.some((card) => card.type === "Attendance") && (
          <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-5">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="font-semibold text-gray-800">
                  Attendance Overview
                </h2>
                <p className="text-xs text-gray-500 mt-1">
                  Sample weekly attendance records
                </p>
              </div>
              <button
                onClick={handleDownloadAttendance}
                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                title="Download attendance report"
              >
                <Download size={18} />
              </button>
            </div>

            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={attendanceData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="day" />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Bar
                    dataKey="present"
                    name="Present"
                    fill="#16A34A"
                    radius={[4, 4, 0, 0]}
                  />
                  <Bar
                    dataKey="late"
                    name="Late"
                    fill="#EAB308"
                    radius={[4, 4, 0, 0]}
                  />
                  <Bar
                    dataKey="absent"
                    name="Absent"
                    fill="#DC2626"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {visibleCards.some((card) => card.type === "Leave") && (
          <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-5">
            <h2 className="font-semibold text-gray-800">Leave Applications</h2>
            <p className="text-xs text-gray-500 mt-1">
              Sample leave application status distribution
            </p>

            <div className="h-64 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={leaveData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={85}
                    label
                  >
                    {leaveData.map((item) => (
                      <Cell key={item.name} fill={item.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              {leaveData.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center gap-2 text-sm text-gray-600"
                >
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  {item.name}: {item.value}
                </div>
              ))}
            </div>
          </div>
        )}

        {visibleCards.some((card) => card.type === "Requests") && (
          <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-5">
            <h2 className="font-semibold text-gray-800">Employee Requests</h2>
            <p className="text-xs text-gray-500 mt-1">
              Sample employee request status distribution
            </p>

            <div className="h-64 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={requestData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={85}
                    label
                  >
                    {requestData.map((item) => (
                      <Cell key={item.name} fill={item.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              {requestData.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center gap-2 text-sm text-gray-600"
                >
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  {item.name}: {item.value}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="bg-blue-50 border border-blue-100 rounded-xl p-5 flex gap-3">
        <BarChart3 className="text-blue-600 shrink-0" size={22} />
        <div>
          <h3 className="font-semibold text-blue-900">About these reports</h3>
          <p className="text-sm text-blue-800 mt-1">
            All figures and charts on this prototype page use sample data for
            presentation purposes. They are not live TMCWD HR records.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Reports;
