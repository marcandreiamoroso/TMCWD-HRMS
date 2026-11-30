import { useState } from "react";
import {
  FileText,
  Clock,
  CheckCircle2,
  Send,
  Eye,
  XCircle,
} from "lucide-react";

function RequestDocuments() {
  const [documentType, setDocumentType] = useState("Certificate of Employment");
  const [purpose, setPurpose] = useState("");
  const [otherDocument, setOtherDocument] = useState("");
  const [remarks, setRemarks] = useState("");
  const [selectedRequest, setSelectedRequest] = useState(null);

  const [requests, setRequests] = useState([
    {
      id: "DOC-2026-001",
      document: "Certificate of Employment",
      purpose: "Bank loan application",
      date: "2026-11-20",
      status: "Completed",
      remarks: "Document is ready for release.",
    },
    {
      id: "DOC-2026-002",
      document: "Service Record",
      purpose: "Personal records",
      date: "2026-11-28",
      status: "Processing",
      remarks: "Currently being prepared by HR.",
    },
    {
      id: "DOC-2026-003",
      document: "Certificate of Compensation",
      purpose: "Loan application",
      date: "2026-12-01",
      status: "Pending",
      remarks: "Waiting for HR review.",
    },
  ]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!purpose.trim()) {
      alert("Please enter the purpose of your request.");
      return;
    }

    if (documentType === "Other" && !otherDocument.trim()) {
      alert("Please specify the document you need.");
      return;
    }

    const newRequest = {
      id: `DOC-2026-${String(requests.length + 1).padStart(3, "0")}`,
      document: documentType === "Other" ? otherDocument : documentType,
      purpose,
      date: new Date().toISOString().split("T")[0],
      status: "Pending",
      remarks: "Waiting for HR review.",
    };

    setRequests((prev) => [newRequest, ...prev]);
    setPurpose("");
    setOtherDocument("");
    setRemarks("");

    alert("Document request submitted successfully!");
  };

  const statusStyle = {
    Completed: "bg-green-100 text-green-700",
    Processing: "bg-blue-100 text-blue-700",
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
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Request Documents</h1>
        <p className="mt-1 text-sm text-slate-500">
          Request employment-related documents from the HR Department.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500">Total Requests</p>
            <FileText className="text-blue-600" size={22} />
          </div>
          <p className="mt-3 text-3xl font-bold text-slate-800">
            {requests.length}
          </p>
          <p className="mt-1 text-xs text-slate-500">All document requests</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500">
              Pending Requests
            </p>
            <Clock className="text-amber-600" size={22} />
          </div>
          <p className="mt-3 text-3xl font-bold text-slate-800">
            {requests.filter((r) => r.status === "Pending").length}
          </p>
          <p className="mt-1 text-xs text-slate-500">Awaiting HR review</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500">
              Completed Requests
            </p>
            <CheckCircle2 className="text-green-600" size={22} />
          </div>
          <p className="mt-3 text-3xl font-bold text-slate-800">
            {requests.filter((r) => r.status === "Completed").length}
          </p>
          <p className="mt-1 text-xs text-slate-500">Ready for release</p>
        </div>
      </div>

      {/* Request Form */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-slate-800">
            New Document Request
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Provide the details of the document you need.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Document Type
            </label>
            <select
              value={documentType}
              onChange={(e) => setDocumentType(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option>Certificate of Employment</option>
              <option>Service Record</option>
              <option>Certificate of Compensation</option>
              <option>Certificate of Employment with Compensation</option>
              <option>Certificate of Leave Credits</option>
              <option>Certificate of No Pending Accountabilities</option>
              <option>Other</option>
            </select>
          </div>

          {documentType === "Other" && (
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Specify Document
              </label>
              <input
                type="text"
                value={otherDocument}
                onChange={(e) => setOtherDocument(e.target.value)}
                placeholder="Enter the document name..."
                required
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>
          )}

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Purpose of Request
            </label>
            <input
              type="text"
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
              placeholder="e.g. Bank loan application, personal records..."
              required
              className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Additional Remarks (Optional)
            </label>
            <textarea
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              rows={3}
              placeholder="Add any additional instructions..."
              className="w-full resize-none rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div className="flex items-start gap-3 rounded-lg bg-blue-50 p-4 text-sm text-blue-700">
            <FileText size={19} className="mt-0.5 shrink-0" />
            <p>
              Your request will be forwarded to the HR Department. You can
              monitor its status in the request history below.
            </p>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              <Send size={17} />
              Submit Request
            </button>
          </div>
        </form>
      </div>

      {/* Request History */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 p-6">
          <h2 className="text-lg font-semibold text-slate-800">
            My Document Requests
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Track the status of your document requests.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-6 py-4 font-semibold">Reference No.</th>
                <th className="px-6 py-4 font-semibold">Document</th>
                <th className="px-6 py-4 font-semibold">Purpose</th>
                <th className="px-6 py-4 font-semibold">Date Requested</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 text-center font-semibold">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {requests.map((request) => (
                <tr key={request.id} className="hover:bg-slate-50">
                  <td className="whitespace-nowrap px-6 py-4 font-medium text-blue-700">
                    {request.id}
                  </td>
                  <td className="px-6 py-4 font-medium text-slate-800">
                    {request.document}
                  </td>
                  <td className="px-6 py-4 text-slate-600">
                    {request.purpose}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-slate-600">
                    {formatDate(request.date)}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyle[request.status]}`}
                    >
                      {request.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button
                      onClick={() => setSelectedRequest(request)}
                      className="rounded-lg p-2 text-blue-600 transition hover:bg-blue-50"
                      title="View details"
                    >
                      <Eye size={18} />
                    </button>
                  </td>
                </tr>
              ))}

              {requests.length === 0 && (
                <tr>
                  <td
                    colSpan="6"
                    className="px-6 py-10 text-center text-slate-400"
                  >
                    No document requests yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Request Details Modal */}
      {selectedRequest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="w-full max-w-lg rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 p-6">
              <div>
                <h2 className="text-lg font-semibold text-slate-800">
                  Request Details
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  {selectedRequest.id}
                </p>
              </div>
              <button
                onClick={() => setSelectedRequest(null)}
                className="text-2xl text-slate-400 hover:text-slate-700"
              >
                &times;
              </button>
            </div>

            <div className="space-y-4 p-6">
              <div>
                <p className="text-xs text-slate-500">Document Type</p>
                <p className="mt-1 font-medium text-slate-800">
                  {selectedRequest.document}
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-500">Purpose</p>
                <p className="mt-1 text-sm text-slate-700">
                  {selectedRequest.purpose}
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-500">Date Requested</p>
                <p className="mt-1 font-medium text-slate-800">
                  {formatDate(selectedRequest.date)}
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-500">Status</p>
                <span
                  className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-semibold ${statusStyle[selectedRequest.status]}`}
                >
                  {selectedRequest.status}
                </span>
              </div>

              <div className="rounded-lg bg-slate-50 p-4">
                <p className="text-xs font-semibold text-slate-500">
                  HR Remarks
                </p>
                <p className="mt-1 text-sm text-slate-700">
                  {selectedRequest.remarks}
                </p>
              </div>
            </div>

            <div className="flex justify-end border-t border-slate-200 p-6">
              <button
                onClick={() => setSelectedRequest(null)}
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

export default RequestDocuments;
