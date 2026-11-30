import { useState } from "react";
import {
  CalendarDays,
  Clock,
  FileText,
  Send,
  CheckCircle2,
  Info,
} from "lucide-react";

function LeaveApplication() {
  const [leaveType, setLeaveType] = useState("Vacation Leave");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [reason, setReason] = useState("");
  const [applications, setApplications] = useState([
    {
      id: 1,
      type: "Sick Leave",
      start: "2026-11-10",
      end: "2026-11-11",
      days: 2,
      reason: "Not feeling well.",
      status: "Approved",
    },
    {
      id: 2,
      type: "Vacation Leave",
      start: "2026-12-10",
      end: "2026-12-10",
      days: 1,
      reason: "Personal matters.",
      status: "Pending",
    },
  ]);

  const calculateDays = () => {
    if (!startDate || !endDate) return 0;

    const start = new Date(startDate);
    const end = new Date(endDate);

    if (end < start) return 0;

    return Math.floor((end - start) / 86400000) + 1;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const days = calculateDays();

    if (!startDate || !endDate || !reason.trim()) {
      alert("Please complete all fields.");
      return;
    }

    if (days <= 0) {
      alert("Please select a valid date range.");
      return;
    }

    const newApplication = {
      id: Date.now(),
      type: leaveType,
      start: startDate,
      end: endDate,
      days,
      reason,
      status: "Pending",
    };

    setApplications((prev) => [newApplication, ...prev]);
    setStartDate("");
    setEndDate("");
    setReason("");
    alert("Leave application submitted successfully!");
  };

  const statusStyle = {
    Approved: "bg-green-100 text-green-700",
    Pending: "bg-amber-100 text-amber-700",
    Rejected: "bg-red-100 text-red-700",
  };

  return (
    <div className="space-y-7">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Leave Application</h1>
        <p className="mt-1 text-sm text-slate-500">
          Submit and monitor your leave applications.
        </p>
      </div>

      {/* Leave Balance */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500">Vacation Leave</p>
            <CalendarDays className="text-blue-600" size={22} />
          </div>
          <p className="mt-3 text-3xl font-bold text-slate-800">8</p>
          <p className="mt-1 text-xs text-slate-500">Days available</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500">Sick Leave</p>
            <Clock className="text-emerald-600" size={22} />
          </div>
          <p className="mt-3 text-3xl font-bold text-slate-800">5</p>
          <p className="mt-1 text-xs text-slate-500">Days available</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500">
              Pending Applications
            </p>
            <FileText className="text-amber-600" size={22} />
          </div>
          <p className="mt-3 text-3xl font-bold text-slate-800">
            {applications.filter((a) => a.status === "Pending").length}
          </p>
          <p className="mt-1 text-xs text-slate-500">Awaiting approval</p>
        </div>
      </div>

      {/* Application Form */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-slate-800">
            Apply for Leave
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Fill out the form below to submit a leave request.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Leave Type
            </label>
            <select
              value={leaveType}
              onChange={(e) => setLeaveType(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option>Vacation Leave</option>
              <option>Sick Leave</option>
              <option>Emergency Leave</option>
              <option>Special Privilege Leave</option>
              <option>Other Leave</option>
            </select>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Start Date
              </label>
              <input
                type="date"
                value={startDate}
                min="2026-12-01"
                onChange={(e) => setStartDate(e.target.value)}
                required
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                End Date
              </label>
              <input
                type="date"
                value={endDate}
                min={startDate || "2026-12-01"}
                onChange={(e) => setEndDate(e.target.value)}
                required
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>

          {startDate && endDate && calculateDays() > 0 && (
            <div className="rounded-lg bg-blue-50 p-4 text-sm text-blue-700">
              Requested duration: <strong>{calculateDays()} day(s)</strong>
            </div>
          )}

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Reason for Leave
            </label>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              rows={4}
              placeholder="Enter your reason for requesting leave..."
              required
              className="w-full resize-none rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div className="flex items-start gap-3 rounded-lg bg-amber-50 p-4 text-sm text-amber-800">
            <Info size={19} className="mt-0.5 shrink-0" />
            <p>
              Your application will be sent to HR for review. Submission does
              not guarantee approval.
            </p>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              <Send size={17} />
              Submit Application
            </button>
          </div>
        </form>
      </div>

      {/* Recent Applications */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 p-6">
          <h2 className="text-lg font-semibold text-slate-800">
            Recent Applications
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Your recently submitted leave requests.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-6 py-4 font-semibold">Leave Type</th>
                <th className="px-6 py-4 font-semibold">Date Range</th>
                <th className="px-6 py-4 font-semibold">Days</th>
                <th className="px-6 py-4 font-semibold">Reason</th>
                <th className="px-6 py-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {applications.map((application) => (
                <tr key={application.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 font-medium text-slate-800">
                    {application.type}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-slate-600">
                    {application.start} – {application.end}
                  </td>
                  <td className="px-6 py-4 text-slate-600">
                    {application.days}
                  </td>
                  <td className="max-w-xs truncate px-6 py-4 text-slate-600">
                    {application.reason}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyle[application.status]}`}
                    >
                      {application.status}
                    </span>
                  </td>
                </tr>
              ))}

              {applications.length === 0 && (
                <tr>
                  <td
                    colSpan="5"
                    className="px-6 py-10 text-center text-slate-400"
                  >
                    No leave applications yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default LeaveApplication;
