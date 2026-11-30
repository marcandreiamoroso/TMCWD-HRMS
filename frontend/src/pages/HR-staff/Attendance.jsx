import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  Clock,
  CheckCircle,
  XCircle,
  CalendarDays,
  Pencil,
  Trash2,
  X,
} from "lucide-react";

const initialRecords = [
  {
    id: 1,
    employee: "Juan Dela Cruz",
    employeeId: "EMP-001",
    department: "Human Resources",
    date: "2026-12-01",
    timeIn: "08:00",
    timeOut: "17:00",
    status: "Present",
  },
  {
    id: 2,
    employee: "Maria Santos",
    employeeId: "EMP-002",
    department: "Finance",
    date: "2026-12-01",
    timeIn: "08:25",
    timeOut: "17:00",
    status: "Late",
  },
  {
    id: 3,
    employee: "Pedro Reyes",
    employeeId: "EMP-003",
    department: "Administration",
    date: "2026-12-01",
    timeIn: "--",
    timeOut: "--",
    status: "Absent",
  },
  {
    id: 4,
    employee: "Ana Garcia",
    employeeId: "EMP-004",
    department: "Operations",
    date: "2026-12-01",
    timeIn: "--",
    timeOut: "--",
    status: "On Leave",
  },
  {
    id: 5,
    employee: "Carlos Mendoza",
    employeeId: "EMP-005",
    department: "Operations",
    date: "2026-12-01",
    timeIn: "07:55",
    timeOut: "17:05",
    status: "Present",
  },
];

const emptyForm = {
  employee: "",
  employeeId: "",
  department: "",
  date: "2026-12-01",
  timeIn: "",
  timeOut: "",
  status: "Present",
};

const statusStyles = {
  Present: "bg-green-100 text-green-700",
  Late: "bg-yellow-100 text-yellow-700",
  Absent: "bg-red-100 text-red-700",
  "On Leave": "bg-blue-100 text-blue-700",
};

function getHours(timeIn, timeOut) {
  if (!timeIn || !timeOut || timeIn === "--" || timeOut === "--") {
    return "--";
  }

  const [inHour, inMinute] = timeIn.split(":").map(Number);
  const [outHour, outMinute] = timeOut.split(":").map(Number);

  const minutes = outHour * 60 + outMinute - (inHour * 60 + inMinute);

  if (minutes <= 0) return "--";

  return `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
}

function Attendance() {
  const [records, setRecords] = useState(initialRecords);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [selectedDate, setSelectedDate] = useState("2026-12-01");
  const [showModal, setShowModal] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  const [formData, setFormData] = useState(emptyForm);

  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      const matchesSearch =
        record.employee.toLowerCase().includes(search.toLowerCase()) ||
        record.employeeId.toLowerCase().includes(search.toLowerCase()) ||
        record.department.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        filterStatus === "All" || record.status === filterStatus;

      const matchesDate = record.date === selectedDate;

      return matchesSearch && matchesStatus && matchesDate;
    });
  }, [records, search, filterStatus, selectedDate]);

  const presentCount = filteredRecords.filter(
    (record) => record.status === "Present",
  ).length;

  const lateCount = filteredRecords.filter(
    (record) => record.status === "Late",
  ).length;

  const absentCount = filteredRecords.filter(
    (record) => record.status === "Absent",
  ).length;

  const leaveCount = filteredRecords.filter(
    (record) => record.status === "On Leave",
  ).length;

  const openAddModal = () => {
    setEditingRecord(null);
    setFormData({ ...emptyForm, date: selectedDate });
    setShowModal(true);
  };

  const openEditModal = (record) => {
    setEditingRecord(record);
    setFormData({
      employee: record.employee,
      employeeId: record.employeeId,
      department: record.department,
      date: record.date,
      timeIn: record.timeIn === "--" ? "" : record.timeIn,
      timeOut: record.timeOut === "--" ? "" : record.timeOut,
      status: record.status,
    });
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newRecord = {
      ...formData,
      timeIn: formData.timeIn || "--",
      timeOut: formData.timeOut || "--",
    };

    if (editingRecord) {
      setRecords((current) =>
        current.map((record) =>
          record.id === editingRecord.id
            ? { ...newRecord, id: editingRecord.id }
            : record,
        ),
      );
    } else {
      setRecords((current) => [...current, { ...newRecord, id: Date.now() }]);
    }

    setShowModal(false);
    setEditingRecord(null);
    setFormData(emptyForm);
  };

  const handleDelete = (id) => {
    if (
      window.confirm("Are you sure you want to delete this attendance record?")
    ) {
      setRecords((current) => current.filter((record) => record.id !== id));
    }
  };

  const summaryCards = [
    {
      label: "Present Today",
      value: presentCount,
      icon: CheckCircle,
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      label: "Late Arrivals",
      value: lateCount,
      icon: Clock,
      color: "text-yellow-600",
      bg: "bg-yellow-50",
    },
    {
      label: "Absent",
      value: absentCount,
      icon: XCircle,
      color: "text-red-600",
      bg: "bg-red-50",
    },
    {
      label: "On Leave",
      value: leaveCount,
      icon: CalendarDays,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#123456]">
            Attendance Management
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Monitor and manage employee attendance records.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 bg-[#0875C9] hover:bg-[#0665AD] text-white px-4 py-2.5 rounded-lg text-sm font-medium"
        >
          <Plus size={18} />
          Add Attendance
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {summaryCards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.label}
              className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{card.label}</p>
                  <h2 className="text-2xl font-bold text-gray-800 mt-2">
                    {card.value}
                  </h2>
                </div>
                <div className={`${card.bg} ${card.color} p-3 rounded-xl`}>
                  <Icon size={23} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-5">
        <div className="flex flex-col lg:flex-row gap-3 lg:items-center lg:justify-between">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="Search employee, ID, or department..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border border-gray-200 rounded-lg pl-10 pr-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-600 outline-none focus:border-blue-400"
            />

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-600 outline-none focus:border-blue-400"
            >
              <option value="All">All Statuses</option>
              <option value="Present">Present</option>
              <option value="Late">Late</option>
              <option value="Absent">Absent</option>
              <option value="On Leave">On Leave</option>
            </select>
          </div>
        </div>

        <div className="flex items-center justify-between mt-6 mb-4">
          <h2 className="font-semibold text-gray-800">Attendance Records</h2>
          <span className="text-sm text-gray-500">
            {filteredRecords.length} records
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="text-gray-500 border-b border-gray-100">
                <th className="py-3 px-3 font-medium">Employee</th>
                <th className="py-3 px-3 font-medium">Department</th>
                <th className="py-3 px-3 font-medium">Time In</th>
                <th className="py-3 px-3 font-medium">Time Out</th>
                <th className="py-3 px-3 font-medium">Hours Worked</th>
                <th className="py-3 px-3 font-medium">Status</th>
                <th className="py-3 px-3 font-medium text-right">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredRecords.map((record) => (
                <tr
                  key={record.id}
                  className="border-b border-gray-50 hover:bg-gray-50"
                >
                  <td className="py-4 px-3">
                    <p className="font-medium text-gray-800">
                      {record.employee}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      {record.employeeId}
                    </p>
                  </td>
                  <td className="py-4 px-3 text-gray-600">
                    {record.department}
                  </td>
                  <td className="py-4 px-3 text-gray-600">{record.timeIn}</td>
                  <td className="py-4 px-3 text-gray-600">{record.timeOut}</td>
                  <td className="py-4 px-3 text-gray-600">
                    {getHours(record.timeIn, record.timeOut)}
                  </td>
                  <td className="py-4 px-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${statusStyles[record.status]}`}
                    >
                      {record.status}
                    </span>
                  </td>
                  <td className="py-4 px-3">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => openEditModal(record)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                        title="Edit attendance"
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete(record.id)}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                        title="Delete attendance"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredRecords.length === 0 && (
                <tr>
                  <td colSpan="7" className="text-center py-12 text-gray-400">
                    No attendance records found for this date.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-xl rounded-xl shadow-xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <div>
                <h2 className="text-lg font-semibold text-gray-800">
                  {editingRecord ? "Edit Attendance" : "Add Attendance"}
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  Enter the employee's attendance information.
                </p>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-400 hover:text-gray-700"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Employee Name
                  </label>
                  <input
                    required
                    value={formData.employee}
                    onChange={(e) =>
                      setFormData({ ...formData, employee: e.target.value })
                    }
                    placeholder="Enter employee name"
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Employee ID
                  </label>
                  <input
                    required
                    value={formData.employeeId}
                    onChange={(e) =>
                      setFormData({ ...formData, employeeId: e.target.value })
                    }
                    placeholder="e.g. EMP-006"
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Department
                  </label>
                  <input
                    required
                    value={formData.department}
                    onChange={(e) =>
                      setFormData({ ...formData, department: e.target.value })
                    }
                    placeholder="Enter department"
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Date
                  </label>
                  <input
                    required
                    type="date"
                    value={formData.date}
                    onChange={(e) =>
                      setFormData({ ...formData, date: e.target.value })
                    }
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Time In
                  </label>
                  <input
                    type="time"
                    value={formData.timeIn}
                    onChange={(e) =>
                      setFormData({ ...formData, timeIn: e.target.value })
                    }
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Time Out
                  </label>
                  <input
                    type="time"
                    value={formData.timeOut}
                    onChange={(e) =>
                      setFormData({ ...formData, timeOut: e.target.value })
                    }
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-400"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Attendance Status
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) =>
                      setFormData({ ...formData, status: e.target.value })
                    }
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-400"
                  >
                    <option value="Present">Present</option>
                    <option value="Late">Late</option>
                    <option value="Absent">Absent</option>
                    <option value="On Leave">On Leave</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2.5 rounded-lg border border-gray-200 text-gray-600 text-sm hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-lg bg-[#0875C9] hover:bg-[#0665AD] text-white text-sm font-medium"
                >
                  {editingRecord ? "Save Changes" : "Add Attendance"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Attendance;
