import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  Eye,
  Check,
  X,
  CalendarDays,
  Clock,
  CheckCircle,
  XCircle,
  CalendarCheck,
  Trash2,
} from "lucide-react";

const initialLeaves = [
  {
    id: 1,
    employee: "Juan Dela Cruz",
    department: "Human Resources",
    leaveType: "Vacation Leave",
    startDate: "2026-12-05",
    endDate: "2026-12-07",
    days: 3,
    reason: "Family vacation",
    status: "pending",
    dateFiled: "2026-11-25",
  },
  {
    id: 2,
    employee: "Maria Santos",
    department: "Finance",
    leaveType: "Sick Leave",
    startDate: "2026-12-01",
    endDate: "2026-12-02",
    days: 2,
    reason: "Medical rest",
    status: "approved",
    dateFiled: "2026-11-28",
  },
  {
    id: 3,
    employee: "Pedro Reyes",
    department: "Administration",
    leaveType: "Emergency Leave",
    startDate: "2026-11-29",
    endDate: "2026-11-29",
    days: 1,
    reason: "Personal emergency",
    status: "rejected",
    dateFiled: "2026-11-27",
  },
  {
    id: 4,
    employee: "Ana Garcia",
    department: "Operations",
    leaveType: "Vacation Leave",
    startDate: "2026-12-10",
    endDate: "2026-12-12",
    days: 3,
    reason: "Personal vacation",
    status: "pending",
    dateFiled: "2026-11-30",
  },
];

const statusStyles = {
  pending: "bg-amber-100 text-amber-700",
  approved: "bg-green-100 text-green-700",
  rejected: "bg-red-100 text-red-700",
};

const emptyForm = {
  employee: "",
  department: "",
  leaveType: "Vacation Leave",
  startDate: "",
  endDate: "",
  reason: "",
};

function LeaveManagement() {
  const [leaves, setLeaves] = useState(initialLeaves);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [showModal, setShowModal] = useState(false);
  const [selectedLeave, setSelectedLeave] = useState(null);
  const [formData, setFormData] = useState(emptyForm);

  const filteredLeaves = useMemo(() => {
    return leaves.filter((leave) => {
      const matchesSearch =
        leave.employee.toLowerCase().includes(search.toLowerCase()) ||
        leave.department.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        filterStatus === "all" || leave.status === filterStatus;

      return matchesSearch && matchesStatus;
    });
  }, [leaves, search, filterStatus]);

  const pendingCount = leaves.filter((l) => l.status === "pending").length;
  const approvedCount = leaves.filter((l) => l.status === "approved").length;
  const rejectedCount = leaves.filter((l) => l.status === "rejected").length;

  function handleInputChange(event) {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const start = new Date(formData.startDate);
    const end = new Date(formData.endDate);

    if (end < start) {
      alert("End date cannot be earlier than start date.");
      return;
    }

    const days = Math.round((end - start) / 86400000) + 1;

    setLeaves((previous) => [
      {
        ...formData,
        id: Date.now(),
        days,
        status: "pending",
        dateFiled: new Date().toISOString().slice(0, 10),
      },
      ...previous,
    ]);

    setShowModal(false);
    setFormData(emptyForm);
  }

  function updateStatus(id, status) {
    setLeaves((previous) =>
      previous.map((leave) => (leave.id === id ? { ...leave, status } : leave)),
    );

    setSelectedLeave(null);
  }

  function handleDelete(leave) {
    if (!window.confirm(`Delete the leave application of ${leave.employee}?`))
      return;

    setLeaves((previous) => previous.filter((item) => item.id !== leave.id));
  }

  return (
    <div className="space-y-6">
      {/* Heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Leave Management
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Review and manage employee leave applications.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg text-sm font-medium"
        >
          <Plus size={18} />
          Add Leave Application
        </button>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          {
            label: "Total Applications",
            value: leaves.length,
            icon: CalendarDays,
            color: "blue",
          },
          {
            label: "Pending Approval",
            value: pendingCount,
            icon: Clock,
            color: "amber",
          },
          {
            label: "Approved",
            value: approvedCount,
            icon: CheckCircle,
            color: "green",
          },
          {
            label: "Rejected",
            value: rejectedCount,
            icon: XCircle,
            color: "red",
          },
        ].map((card, index) => {
          const Icon = card.icon;
          const colors = {
            blue: "bg-blue-50 text-blue-600",
            amber: "bg-amber-50 text-amber-600",
            green: "bg-green-50 text-green-600",
            red: "bg-red-50 text-red-600",
          };

          return (
            <div
              key={index}
              className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">{card.label}</p>
                  <h2 className="text-2xl font-bold text-slate-800 mt-2">
                    {card.value}
                  </h2>
                </div>
                <div className={`p-3 rounded-xl ${colors[card.color]}`}>
                  <Icon size={23} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Leave table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-5 flex flex-col md:flex-row gap-3 justify-between">
          <div className="relative w-full md:max-w-sm">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search employee or department..."
              className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <select
            value={filterStatus}
            onChange={(event) => setFilterStatus(event.target.value)}
            className="border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-600"
          >
            <option value="all">All Applications</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="px-6 py-4">Employee</th>
                <th className="px-6 py-4">Leave Type</th>
                <th className="px-6 py-4">Date Range</th>
                <th className="px-6 py-4">Days</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredLeaves.map((leave) => (
                <tr key={leave.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4">
                    <p className="font-medium text-slate-800">
                      {leave.employee}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      {leave.department}
                    </p>
                  </td>

                  <td className="px-6 py-4 text-slate-600">
                    {leave.leaveType}
                  </td>

                  <td className="px-6 py-4 text-slate-600">
                    {leave.startDate} – {leave.endDate}
                  </td>

                  <td className="px-6 py-4 text-slate-600">{leave.days}</td>

                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${statusStyles[leave.status]}`}
                    >
                      {leave.status}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex justify-end gap-3">
                      <button
                        onClick={() => setSelectedLeave(leave)}
                        className="text-slate-500 hover:text-blue-600"
                        title="View details"
                      >
                        <Eye size={17} />
                      </button>

                      {leave.status === "pending" && (
                        <>
                          <button
                            onClick={() => updateStatus(leave.id, "approved")}
                            className="text-green-600 hover:text-green-800"
                            title="Approve"
                          >
                            <Check size={18} />
                          </button>

                          <button
                            onClick={() => updateStatus(leave.id, "rejected")}
                            className="text-red-600 hover:text-red-800"
                            title="Reject"
                          >
                            <X size={18} />
                          </button>
                        </>
                      )}

                      <button
                        onClick={() => handleDelete(leave)}
                        className="text-slate-400 hover:text-red-600"
                        title="Delete"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredLeaves.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center py-12 text-slate-500">
                    No leave applications found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="px-6 py-4 border-t border-slate-100 text-xs text-slate-500">
          Showing {filteredLeaves.length} of {leaves.length} applications
        </div>
      </div>

      {/* Add application modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-slate-200">
              <h2 className="text-lg font-semibold text-slate-800">
                New Leave Application
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Employee Name
                  </label>
                  <input
                    required
                    name="employee"
                    value={formData.employee}
                    onChange={handleInputChange}
                    placeholder="Enter employee name"
                    className="w-full border border-slate-300 rounded-lg px-3 py-2.5"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Department
                  </label>
                  <input
                    required
                    name="department"
                    value={formData.department}
                    onChange={handleInputChange}
                    placeholder="Enter department"
                    className="w-full border border-slate-300 rounded-lg px-3 py-2.5"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Leave Type
                  </label>
                  <select
                    name="leaveType"
                    value={formData.leaveType}
                    onChange={handleInputChange}
                    className="w-full border border-slate-300 rounded-lg px-3 py-2.5"
                  >
                    <option>Vacation Leave</option>
                    <option>Sick Leave</option>
                    <option>Emergency Leave</option>
                    <option>Personal Leave</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Start Date
                  </label>
                  <input
                    required
                    type="date"
                    name="startDate"
                    value={formData.startDate}
                    onChange={handleInputChange}
                    className="w-full border border-slate-300 rounded-lg px-3 py-2.5"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    End Date
                  </label>
                  <input
                    required
                    type="date"
                    name="endDate"
                    min={formData.startDate || undefined}
                    value={formData.endDate}
                    onChange={handleInputChange}
                    className="w-full border border-slate-300 rounded-lg px-3 py-2.5"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Reason
                </label>
                <textarea
                  required
                  name="reason"
                  value={formData.reason}
                  onChange={handleInputChange}
                  rows="3"
                  placeholder="Enter reason for leave..."
                  className="w-full border border-slate-300 rounded-lg px-3 py-2.5"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-lg border border-slate-300 text-slate-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
                >
                  Submit Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View details modal */}
      {selectedLeave && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg">
            <div className="p-6 border-b border-slate-200 flex justify-between items-center">
              <h2 className="text-lg font-semibold text-slate-800">
                Leave Application Details
              </h2>
              <button
                onClick={() => setSelectedLeave(null)}
                className="text-slate-400 hover:text-slate-700"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6 space-y-4">
              {[
                ["Employee", selectedLeave.employee],
                ["Department", selectedLeave.department],
                ["Leave Type", selectedLeave.leaveType],
                ["Start Date", selectedLeave.startDate],
                ["End Date", selectedLeave.endDate],
                ["Duration", `${selectedLeave.days} day(s)`],
                ["Date Filed", selectedLeave.dateFiled],
                ["Reason", selectedLeave.reason],
              ].map(([label, value]) => (
                <div key={label}>
                  <p className="text-xs text-slate-500">{label}</p>
                  <p className="text-sm font-medium text-slate-800">{value}</p>
                </div>
              ))}

              <div>
                <p className="text-xs text-slate-500 mb-1">Status</p>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${statusStyles[selectedLeave.status]}`}
                >
                  {selectedLeave.status}
                </span>
              </div>

              {selectedLeave.status === "pending" && (
                <div className="flex gap-3 pt-3">
                  <button
                    onClick={() => updateStatus(selectedLeave.id, "approved")}
                    className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => updateStatus(selectedLeave.id, "rejected")}
                    className="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700"
                  >
                    Reject
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default LeaveManagement;
