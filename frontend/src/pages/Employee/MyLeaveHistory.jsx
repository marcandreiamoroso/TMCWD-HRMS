import { useState } from "react";
import {
  CalendarDays,
  CheckCircle2,
  Clock,
  XCircle,
  Eye,
  Search,
} from "lucide-react";

function MyLeaveHistory() {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedLeave, setSelectedLeave] = useState(null);

  const [leaveRecords] = useState([
    {
      id: "LV-2026-001",
      type: "Sick Leave",
      start: "2026-11-10",
      end: "2026-11-11",
      days: 2,
      reason: "Not feeling well.",
      dateFiled: "2026-11-08",
      status: "Approved",
      remarks: "Approved by HR.",
    },
    {
      id: "LV-2026-002",
      type: "Vacation Leave",
      start: "2026-12-10",
      end: "2026-12-10",
      days: 1,
      reason: "Personal matters.",
      dateFiled: "2026-11-28",
      status: "Pending",
      remarks: "Waiting for HR approval.",
    },
    {
      id: "LV-2026-003",
      type: "Emergency Leave",
      start: "2026-10-15",
      end: "2026-10-15",
      days: 1,
      reason: "Family emergency.",
      dateFiled: "2026-10-14",
      status: "Rejected",
      remarks: "Insufficient supporting documentation.",
    },
    {
      id: "LV-2026-004",
      type: "Vacation Leave",
      start: "2026-09-05",
      end: "2026-09-06",
      days: 2,
      reason: "Personal vacation.",
      dateFiled: "2026-08-25",
      status: "Approved",
      remarks: "Approved by HR.",
    },
    {
      id: "LV-2026-005",
      type: "Sick Leave",
      start: "2026-08-20",
      end: "2026-08-20",
      days: 1,
      reason: "Medical appointment.",
      dateFiled: "2026-08-19",
      status: "Approved",
      remarks: "Approved by HR.",
    },
  ]);

  const filteredRecords = leaveRecords.filter((record) => {
    const matchesFilter = filter === "All" || record.status === filter;

    const matchesSearch =
      record.id.toLowerCase().includes(search.toLowerCase()) ||
      record.type.toLowerCase().includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const approved = leaveRecords.filter(
    (record) => record.status === "Approved",
  );

  const pending = leaveRecords.filter((record) => record.status === "Pending");

  const rejected = leaveRecords.filter(
    (record) => record.status === "Rejected",
  );

  const totalApprovedDays = approved.reduce(
    (total, record) => total + record.days,
    0,
  );

  const statusStyle = {
    Approved: "bg-green-100 text-green-700",
    Pending: "bg-amber-100 text-amber-700",
    Rejected: "bg-red-100 text-red-700",
  };

  const formatDate = (date) =>
    new Date(`${date}T00:00:00`).toLocaleDateString("en-PH", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });

  return (
    <div className="space-y-7">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800">My Leave History</h1>
        <p className="mt-1 text-sm text-slate-500">
          View your previous leave applications and their approval status.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500">
              Total Applications
            </p>
            <CalendarDays className="text-blue-600" size={22} />
          </div>
          <p className="mt-3 text-3xl font-bold text-slate-800">
            {leaveRecords.length}
          </p>
          <p className="mt-1 text-xs text-slate-500">All submitted requests</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500">Approved</p>
            <CheckCircle2 className="text-green-600" size={22} />
          </div>
          <p className="mt-3 text-3xl font-bold text-slate-800">
            {approved.length}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {totalApprovedDays} approved leave days
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500">Pending</p>
            <Clock className="text-amber-600" size={22} />
          </div>
          <p className="mt-3 text-3xl font-bold text-slate-800">
            {pending.length}
          </p>
          <p className="mt-1 text-xs text-slate-500">Awaiting HR review</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500">Rejected</p>
            <XCircle className="text-red-600" size={22} />
          </div>
          <p className="mt-3 text-3xl font-bold text-slate-800">
            {rejected.length}
          </p>
          <p className="mt-1 text-xs text-slate-500">Declined applications</p>
        </div>
      </div>

      {/* Leave History Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 p-6 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-lg font-semibold text-slate-800">
              Leave Records
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              A complete record of your submitted leave requests.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search records..."
                className="w-full rounded-lg border border-slate-300 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-blue-500 sm:w-56"
              />
            </div>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
            >
              <option value="All">All Status</option>
              <option value="Approved">Approved</option>
              <option value="Pending">Pending</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-6 py-4 font-semibold">Reference No.</th>
                <th className="px-6 py-4 font-semibold">Leave Type</th>
                <th className="px-6 py-4 font-semibold">Date Filed</th>
                <th className="px-6 py-4 font-semibold">Leave Period</th>
                <th className="px-6 py-4 font-semibold">Days</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 text-center font-semibold">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredRecords.map((record) => (
                <tr key={record.id} className="hover:bg-slate-50">
                  <td className="whitespace-nowrap px-6 py-4 font-medium text-blue-700">
                    {record.id}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 font-medium text-slate-800">
                    {record.type}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-slate-600">
                    {formatDate(record.dateFiled)}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-slate-600">
                    {formatDate(record.start)} – {formatDate(record.end)}
                  </td>
                  <td className="px-6 py-4 text-slate-600">{record.days}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyle[record.status]}`}
                    >
                      {record.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button
                      onClick={() => setSelectedLeave(record)}
                      className="rounded-lg p-2 text-blue-600 transition hover:bg-blue-50"
                      title="View details"
                    >
                      <Eye size={18} />
                    </button>
                  </td>
                </tr>
              ))}

              {filteredRecords.length === 0 && (
                <tr>
                  <td
                    colSpan="7"
                    className="px-6 py-12 text-center text-slate-400"
                  >
                    No leave records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-200 px-6 py-4 text-sm text-slate-500">
          Showing {filteredRecords.length} of {leaveRecords.length} records
        </div>
      </div>

      {/* Details Modal */}
      {selectedLeave && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="w-full max-w-lg rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 p-6">
              <div>
                <h2 className="text-lg font-semibold text-slate-800">
                  Leave Application Details
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  {selectedLeave.id}
                </p>
              </div>
              <button
                onClick={() => setSelectedLeave(null)}
                className="text-2xl text-slate-400 hover:text-slate-700"
              >
                &times;
              </button>
            </div>

            <div className="space-y-4 p-6">
              <div>
                <p className="text-xs text-slate-500">Leave Type</p>
                <p className="mt-1 font-medium text-slate-800">
                  {selectedLeave.type}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-slate-500">Start Date</p>
                  <p className="mt-1 font-medium text-slate-800">
                    {formatDate(selectedLeave.start)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">End Date</p>
                  <p className="mt-1 font-medium text-slate-800">
                    {formatDate(selectedLeave.end)}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-xs text-slate-500">Duration</p>
                <p className="mt-1 font-medium text-slate-800">
                  {selectedLeave.days} day(s)
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-500">Reason</p>
                <p className="mt-1 text-sm text-slate-700">
                  {selectedLeave.reason}
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-500">Date Filed</p>
                <p className="mt-1 font-medium text-slate-800">
                  {formatDate(selectedLeave.dateFiled)}
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-500">Status</p>
                <span
                  className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-semibold ${statusStyle[selectedLeave.status]}`}
                >
                  {selectedLeave.status}
                </span>
              </div>

              <div className="rounded-lg bg-slate-50 p-4">
                <p className="text-xs font-semibold text-slate-500">
                  HR Remarks
                </p>
                <p className="mt-1 text-sm text-slate-700">
                  {selectedLeave.remarks}
                </p>
              </div>
            </div>

            <div className="flex justify-end border-t border-slate-200 p-6">
              <button
                onClick={() => setSelectedLeave(null)}
                className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MyLeaveHistory;
