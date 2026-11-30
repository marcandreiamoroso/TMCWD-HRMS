import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  Eye,
  Pencil,
  Trash2,
  X,
  FileText,
  Clock,
  CheckCircle,
  ClipboardList,
} from "lucide-react";

const initialRequests = [
  {
    id: 1,
    employee: "Juan Dela Cruz",
    employeeId: "EMP-001",
    department: "Human Resources",
    requestType: "Certificate of Employment",
    dateSubmitted: "2026-11-28",
    purpose: "For bank loan application",
    status: "Pending",
    remarks: "",
  },
  {
    id: 2,
    employee: "Maria Santos",
    employeeId: "EMP-002",
    department: "Finance",
    requestType: "Certificate of Compensation",
    dateSubmitted: "2026-11-27",
    purpose: "For personal documentation",
    status: "Processing",
    remarks: "Preparing the requested document.",
  },
  {
    id: 3,
    employee: "Pedro Reyes",
    employeeId: "EMP-003",
    department: "Administration",
    requestType: "Service Record",
    dateSubmitted: "2026-11-25",
    purpose: "For employment verification",
    status: "Completed",
    remarks: "Document is ready for release.",
  },
  {
    id: 4,
    employee: "Ana Garcia",
    employeeId: "EMP-004",
    department: "Operations",
    requestType: "Leave Balance Inquiry",
    dateSubmitted: "2026-11-29",
    purpose: "Checking remaining leave credits",
    status: "Pending",
    remarks: "",
  },
  {
    id: 5,
    employee: "Carlos Mendoza",
    employeeId: "EMP-005",
    department: "Operations",
    requestType: "Certificate of Employment",
    dateSubmitted: "2026-11-26",
    purpose: "For visa application",
    status: "Completed",
    remarks: "Released to employee.",
  },
];

const emptyForm = {
  employee: "",
  employeeId: "",
  department: "",
  requestType: "Certificate of Employment",
  dateSubmitted: "2026-12-01",
  purpose: "",
  status: "Pending",
  remarks: "",
};

const statusStyles = {
  Pending: "bg-yellow-100 text-yellow-700",
  Processing: "bg-blue-100 text-blue-700",
  Completed: "bg-green-100 text-green-700",
  Rejected: "bg-red-100 text-red-700",
};

function EmployeeRequests() {
  const [requests, setRequests] = useState(initialRequests);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [viewingRequest, setViewingRequest] = useState(null);
  const [editingRequest, setEditingRequest] = useState(null);
  const [formData, setFormData] = useState(emptyForm);

  const filteredRequests = useMemo(() => {
    return requests.filter((request) => {
      const matchesSearch =
        request.employee.toLowerCase().includes(search.toLowerCase()) ||
        request.employeeId.toLowerCase().includes(search.toLowerCase()) ||
        request.requestType.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        filterStatus === "All" || request.status === filterStatus;

      return matchesSearch && matchesStatus;
    });
  }, [requests, search, filterStatus]);

  const pendingCount = requests.filter(
    (request) => request.status === "Pending",
  ).length;

  const processingCount = requests.filter(
    (request) => request.status === "Processing",
  ).length;

  const completedCount = requests.filter(
    (request) => request.status === "Completed",
  ).length;

  const openAddModal = () => {
    setEditingRequest(null);
    setFormData(emptyForm);
    setShowModal(true);
  };

  const openEditModal = (request) => {
    setEditingRequest(request);
    setFormData({ ...request });
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingRequest) {
      setRequests((current) =>
        current.map((request) =>
          request.id === editingRequest.id
            ? { ...formData, id: editingRequest.id }
            : request,
        ),
      );
    } else {
      setRequests((current) => [...current, { ...formData, id: Date.now() }]);
    }

    setShowModal(false);
    setEditingRequest(null);
    setFormData(emptyForm);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this request?")) {
      setRequests((current) => current.filter((request) => request.id !== id));
    }
  };

  const summaryCards = [
    {
      label: "Total Requests",
      value: requests.length,
      icon: ClipboardList,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      label: "Pending",
      value: pendingCount,
      icon: Clock,
      color: "text-yellow-600",
      bg: "bg-yellow-50",
    },
    {
      label: "Processing",
      value: processingCount,
      icon: FileText,
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
    {
      label: "Completed",
      value: completedCount,
      icon: CheckCircle,
      color: "text-green-600",
      bg: "bg-green-50",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#123456]">
            Employee Requests
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage employee document requests and HR services.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 bg-[#0875C9] hover:bg-[#0665AD] text-white px-4 py-2.5 rounded-lg text-sm font-medium"
        >
          <Plus size={18} />
          Add Request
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
              placeholder="Search employee, ID, or request type..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border border-gray-200 rounded-lg pl-10 pr-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400"
            />
          </div>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-600 outline-none focus:border-blue-400"
          >
            <option value="All">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Processing">Processing</option>
            <option value="Completed">Completed</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>

        <div className="flex items-center justify-between mt-6 mb-4">
          <h2 className="font-semibold text-gray-800">Request Records</h2>
          <span className="text-sm text-gray-500">
            {filteredRequests.length} records
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="text-gray-500 border-b border-gray-100">
                <th className="py-3 px-3 font-medium">Employee</th>
                <th className="py-3 px-3 font-medium">Request Type</th>
                <th className="py-3 px-3 font-medium">Date Submitted</th>
                <th className="py-3 px-3 font-medium">Purpose</th>
                <th className="py-3 px-3 font-medium">Status</th>
                <th className="py-3 px-3 font-medium text-right">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredRequests.map((request) => (
                <tr
                  key={request.id}
                  className="border-b border-gray-50 hover:bg-gray-50"
                >
                  <td className="py-4 px-3">
                    <p className="font-medium text-gray-800">
                      {request.employee}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      {request.employeeId} · {request.department}
                    </p>
                  </td>
                  <td className="py-4 px-3 text-gray-600">
                    {request.requestType}
                  </td>
                  <td className="py-4 px-3 text-gray-600">
                    {request.dateSubmitted}
                  </td>
                  <td className="py-4 px-3 text-gray-600 max-w-48">
                    <p className="truncate">{request.purpose}</p>
                  </td>
                  <td className="py-4 px-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${statusStyles[request.status]}`}
                    >
                      {request.status}
                    </span>
                  </td>
                  <td className="py-4 px-3">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => setViewingRequest(request)}
                        className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg"
                        title="View request"
                      >
                        <Eye size={16} />
                      </button>
                      <button
                        onClick={() => openEditModal(request)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                        title="Edit request"
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete(request.id)}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                        title="Delete request"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredRequests.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center py-12 text-gray-400">
                    No employee requests found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-2xl rounded-xl shadow-xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <div>
                <h2 className="text-lg font-semibold text-gray-800">
                  {editingRequest ? "Edit Request" : "Add Request"}
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  Enter the employee request details.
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
                    Request Type
                  </label>
                  <select
                    value={formData.requestType}
                    onChange={(e) =>
                      setFormData({ ...formData, requestType: e.target.value })
                    }
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-400"
                  >
                    <option>Certificate of Employment</option>
                    <option>Certificate of Compensation</option>
                    <option>Service Record</option>
                    <option>Leave Balance Inquiry</option>
                    <option>Other HR Request</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Date Submitted
                  </label>
                  <input
                    required
                    type="date"
                    value={formData.dateSubmitted}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        dateSubmitted: e.target.value,
                      })
                    }
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Status
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) =>
                      setFormData({ ...formData, status: e.target.value })
                    }
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-400"
                  >
                    <option>Pending</option>
                    <option>Processing</option>
                    <option>Completed</option>
                    <option>Rejected</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Purpose of Request
                  </label>
                  <textarea
                    required
                    rows="2"
                    value={formData.purpose}
                    onChange={(e) =>
                      setFormData({ ...formData, purpose: e.target.value })
                    }
                    placeholder="Why is the employee requesting this?"
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-400"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    HR Remarks
                  </label>
                  <textarea
                    rows="2"
                    value={formData.remarks}
                    onChange={(e) =>
                      setFormData({ ...formData, remarks: e.target.value })
                    }
                    placeholder="Add notes or processing remarks..."
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-400"
                  />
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
                  {editingRequest ? "Save Changes" : "Add Request"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {viewingRequest && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-xl rounded-xl shadow-xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <div>
                <h2 className="text-lg font-semibold text-gray-800">
                  Request Details
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  {viewingRequest.employee}
                </p>
              </div>
              <button
                onClick={() => setViewingRequest(null)}
                className="text-gray-400 hover:text-gray-700"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-400">Employee ID</p>
                  <p className="text-sm font-medium text-gray-800 mt-1">
                    {viewingRequest.employeeId}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-400">Department</p>
                  <p className="text-sm font-medium text-gray-800 mt-1">
                    {viewingRequest.department}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-400">Request Type</p>
                  <p className="text-sm font-medium text-gray-800 mt-1">
                    {viewingRequest.requestType}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-400">Date Submitted</p>
                  <p className="text-sm font-medium text-gray-800 mt-1">
                    {viewingRequest.dateSubmitted}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-sm font-semibold text-gray-700">Purpose</p>
                <p className="text-sm text-gray-600 mt-1">
                  {viewingRequest.purpose}
                </p>
              </div>

              <div>
                <p className="text-sm font-semibold text-gray-700">
                  HR Remarks
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  {viewingRequest.remarks || "No remarks yet."}
                </p>
              </div>

              <div>
                <p className="text-sm font-semibold text-gray-700">Status</p>
                <span
                  className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-medium ${statusStyles[viewingRequest.status]}`}
                >
                  {viewingRequest.status}
                </span>
              </div>

              <div className="flex justify-end pt-3">
                <button
                  onClick={() => setViewingRequest(null)}
                  className="px-4 py-2.5 rounded-lg bg-[#0875C9] text-white text-sm"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default EmployeeRequests;
