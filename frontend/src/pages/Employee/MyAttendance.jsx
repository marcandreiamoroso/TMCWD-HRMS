import { useMemo, useState } from "react";
import {
  Clock,
  CalendarDays,
  CheckCircle,
  XCircle,
  AlertCircle,
  Timer,
  Search,
} from "lucide-react";

const initialRecords = [
  {
    id: 1,
    date: "2026-12-01",
    day: "Monday",
    timeIn: "08:00 AM",
    timeOut: "05:00 PM",
    hours: "8 hrs",
    status: "Present",
  },
  {
    id: 2,
    date: "2026-11-30",
    day: "Monday",
    timeIn: "08:25 AM",
    timeOut: "05:00 PM",
    hours: "7.6 hrs",
    status: "Late",
  },
  {
    id: 3,
    date: "2026-11-27",
    day: "Friday",
    timeIn: "07:55 AM",
    timeOut: "05:00 PM",
    hours: "8 hrs",
    status: "Present",
  },
  {
    id: 4,
    date: "2026-11-26",
    day: "Thursday",
    timeIn: "--",
    timeOut: "--",
    hours: "--",
    status: "Absent",
  },
  {
    id: 5,
    date: "2026-11-25",
    day: "Wednesday",
    timeIn: "08:05 AM",
    timeOut: "05:00 PM",
    hours: "8 hrs",
    status: "Present",
  },
  {
    id: 6,
    date: "2026-11-24",
    day: "Tuesday",
    timeIn: "08:30 AM",
    timeOut: "05:00 PM",
    hours: "7.5 hrs",
    status: "Late",
  },
  {
    id: 7,
    date: "2026-11-23",
    day: "Monday",
    timeIn: "--",
    timeOut: "--",
    hours: "--",
    status: "On Leave",
  },
  {
    id: 8,
    date: "2026-11-20",
    day: "Friday",
    timeIn: "07:58 AM",
    timeOut: "05:00 PM",
    hours: "8 hrs",
    status: "Present",
  },
];

const statusStyles = {
  Present: "bg-green-50 text-green-700",
  Late: "bg-orange-50 text-orange-700",
  Absent: "bg-red-50 text-red-700",
  "On Leave": "bg-blue-50 text-blue-700",
};

function MyAttendance() {
  const [records] = useState(initialRecords);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedMonth, setSelectedMonth] = useState("2026-12");

  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      const matchesMonth = record.date.startsWith(selectedMonth);

      const matchesStatus =
        statusFilter === "All" || record.status === statusFilter;

      const matchesSearch =
        record.date.toLowerCase().includes(search.toLowerCase()) ||
        record.day.toLowerCase().includes(search.toLowerCase()) ||
        record.status.toLowerCase().includes(search.toLowerCase());

      return matchesMonth && matchesStatus && matchesSearch;
    });
  }, [records, selectedMonth, statusFilter, search]);

  const summary = useMemo(() => {
    const monthRecords = records.filter((record) =>
      record.date.startsWith(selectedMonth),
    );

    return {
      present: monthRecords.filter((r) => r.status === "Present").length,
      late: monthRecords.filter((r) => r.status === "Late").length,
      absent: monthRecords.filter((r) => r.status === "Absent").length,
      onLeave: monthRecords.filter((r) => r.status === "On Leave").length,
    };
  }, [records, selectedMonth]);

  const totalHours = selectedMonth === "2026-12" ? "8 hrs" : "39.1 hrs";

  const summaryCards = [
    {
      title: "Present Days",
      value: summary.present,
      icon: CheckCircle,
      color: "bg-green-50 text-green-600",
    },
    {
      title: "Late Arrivals",
      value: summary.late,
      icon: AlertCircle,
      color: "bg-orange-50 text-orange-600",
    },
    {
      title: "Absent Days",
      value: summary.absent,
      icon: XCircle,
      color: "bg-red-50 text-red-600",
    },
    {
      title: "Total Hours",
      value: totalHours,
      icon: Timer,
      color: "bg-blue-50 text-blue-600",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-[#062B50]">My Attendance</h1>
        <p className="text-sm text-gray-500 mt-1">
          View your daily attendance records and working hours.
        </p>
      </div>

      {/* Current Attendance Status */}
      <div className="bg-gradient-to-r from-[#062B50] to-[#0B65A5] rounded-xl p-6 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-sm text-blue-200">Today's Attendance</p>
          <h2 className="text-2xl font-bold mt-2">Present</h2>
          <p className="text-sm text-blue-100 mt-2">Time In: 08:00 AM</p>
        </div>

        <div className="w-14 h-14 rounded-xl bg-white/10 flex items-center justify-center">
          <Clock size={30} />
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
                  <Icon size={22} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Attendance Records */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
        <div className="p-5 border-b border-gray-100">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold text-[#062B50]">
                Attendance Records
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Your recorded attendance history.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type="text"
                  placeholder="Search records..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full sm:w-52 pl-9 pr-3 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-blue-400"
                />
              </div>

              <input
                type="month"
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="px-3 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-blue-400"
              />

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-blue-400"
              >
                <option value="All">All Status</option>
                <option value="Present">Present</option>
                <option value="Late">Late</option>
                <option value="Absent">Absent</option>
                <option value="On Leave">On Leave</option>
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 text-gray-500">
              <tr>
                <th className="px-6 py-4 font-medium">Date</th>
                <th className="px-6 py-4 font-medium">Day</th>
                <th className="px-6 py-4 font-medium">Time In</th>
                <th className="px-6 py-4 font-medium">Time Out</th>
                <th className="px-6 py-4 font-medium">Hours Worked</th>
                <th className="px-6 py-4 font-medium">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredRecords.length === 0 ? (
                <tr>
                  <td
                    colSpan="6"
                    className="px-6 py-12 text-center text-gray-500"
                  >
                    No attendance records found.
                  </td>
                </tr>
              ) : (
                filteredRecords.map((record) => (
                  <tr key={record.id} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4 font-medium text-gray-800">
                      {record.date}
                    </td>
                    <td className="px-6 py-4 text-gray-600">{record.day}</td>
                    <td className="px-6 py-4 text-gray-600">{record.timeIn}</td>
                    <td className="px-6 py-4 text-gray-600">
                      {record.timeOut}
                    </td>
                    <td className="px-6 py-4 text-gray-600">{record.hours}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          statusStyles[record.status]
                        }`}
                      >
                        {record.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 rounded-b-xl">
          <p className="text-xs text-gray-500">
            Showing {filteredRecords.length} of{" "}
            {records.filter((r) => r.date.startsWith(selectedMonth)).length}{" "}
            attendance records
          </p>
        </div>
      </div>
    </div>
  );
}

export default MyAttendance;
