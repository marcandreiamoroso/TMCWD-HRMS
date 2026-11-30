import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  Eye,
  Pencil,
  Trash2,
  X,
  Star,
  ClipboardCheck,
  Clock,
  CheckCircle,
} from "lucide-react";

const initialEvaluations = [
  {
    id: 1,
    employee: "Juan Dela Cruz",
    employeeId: "EMP-001",
    department: "Human Resources",
    period: "2026 - First Semester",
    reviewer: "HR Manager",
    rating: 4.5,
    status: "Completed",
    strengths: "Excellent communication and teamwork.",
    improvements: "Improve time management.",
    comments: "Consistently performs assigned responsibilities.",
  },
  {
    id: 2,
    employee: "Maria Santos",
    employeeId: "EMP-002",
    department: "Finance",
    period: "2026 - First Semester",
    reviewer: "Finance Manager",
    rating: 4.8,
    status: "Completed",
    strengths: "Accurate financial reporting and attention to detail.",
    improvements: "Continue developing leadership skills.",
    comments: "Outstanding performance throughout the evaluation period.",
  },
  {
    id: 3,
    employee: "Pedro Reyes",
    employeeId: "EMP-003",
    department: "Administration",
    period: "2026 - First Semester",
    reviewer: "Department Head",
    rating: 0,
    status: "Pending",
    strengths: "",
    improvements: "",
    comments: "",
  },
  {
    id: 4,
    employee: "Ana Garcia",
    employeeId: "EMP-004",
    department: "Operations",
    period: "2026 - First Semester",
    reviewer: "Operations Manager",
    rating: 0,
    status: "In Progress",
    strengths: "",
    improvements: "",
    comments: "",
  },
];

const emptyForm = {
  employee: "",
  employeeId: "",
  department: "",
  period: "2026 - First Semester",
  reviewer: "",
  rating: "3",
  status: "Pending",
  strengths: "",
  improvements: "",
  comments: "",
};

const statusStyles = {
  Completed: "bg-green-100 text-green-700",
  Pending: "bg-yellow-100 text-yellow-700",
  "In Progress": "bg-blue-100 text-blue-700",
};

function Performance() {
  const [evaluations, setEvaluations] = useState(initialEvaluations);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [viewingEvaluation, setViewingEvaluation] = useState(null);
  const [editingEvaluation, setEditingEvaluation] = useState(null);
  const [formData, setFormData] = useState(emptyForm);

  const filteredEvaluations = useMemo(() => {
    return evaluations.filter((evaluation) => {
      const matchesSearch =
        evaluation.employee.toLowerCase().includes(search.toLowerCase()) ||
        evaluation.employeeId.toLowerCase().includes(search.toLowerCase()) ||
        evaluation.department.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        filterStatus === "All" || evaluation.status === filterStatus;

      return matchesSearch && matchesStatus;
    });
  }, [evaluations, search, filterStatus]);

  const completedCount = evaluations.filter(
    (item) => item.status === "Completed",
  ).length;

  const pendingCount = evaluations.filter(
    (item) => item.status === "Pending",
  ).length;

  const averageRating = evaluations.filter(
    (item) => item.status === "Completed" && item.rating > 0,
  );

  const average = averageRating.length
    ? (
        averageRating.reduce((sum, item) => sum + Number(item.rating), 0) /
        averageRating.length
      ).toFixed(1)
    : "0.0";

  const openAddModal = () => {
    setEditingEvaluation(null);
    setFormData(emptyForm);
    setShowModal(true);
  };

  const openEditModal = (evaluation) => {
    setEditingEvaluation(evaluation);
    setFormData({
      ...evaluation,
      rating: String(evaluation.rating || 3),
    });
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newEvaluation = {
      ...formData,
      rating: Number(formData.rating),
    };

    if (editingEvaluation) {
      setEvaluations((current) =>
        current.map((item) =>
          item.id === editingEvaluation.id
            ? { ...newEvaluation, id: editingEvaluation.id }
            : item,
        ),
      );
    } else {
      setEvaluations((current) => [
        ...current,
        { ...newEvaluation, id: Date.now() },
      ]);
    }

    setShowModal(false);
    setEditingEvaluation(null);
    setFormData(emptyForm);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this evaluation?")) {
      setEvaluations((current) => current.filter((item) => item.id !== id));
    }
  };

  const summaryCards = [
    {
      label: "Total Evaluations",
      value: evaluations.length,
      icon: ClipboardCheck,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      label: "Pending Reviews",
      value: pendingCount,
      icon: Clock,
      color: "text-yellow-600",
      bg: "bg-yellow-50",
    },
    {
      label: "Completed Reviews",
      value: completedCount,
      icon: CheckCircle,
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      label: "Average Rating",
      value: `${average}/5`,
      icon: Star,
      color: "text-orange-500",
      bg: "bg-orange-50",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#123456]">
            Performance Management
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage employee evaluations and performance reviews.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 bg-[#0875C9] hover:bg-[#0665AD] text-white px-4 py-2.5 rounded-lg text-sm font-medium"
        >
          <Plus size={18} />
          Add Evaluation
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

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-600 outline-none focus:border-blue-400"
          >
            <option value="All">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        <div className="flex items-center justify-between mt-6 mb-4">
          <h2 className="font-semibold text-gray-800">Employee Evaluations</h2>
          <span className="text-sm text-gray-500">
            {filteredEvaluations.length} records
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="text-gray-500 border-b border-gray-100">
                <th className="py-3 px-3 font-medium">Employee</th>
                <th className="py-3 px-3 font-medium">Department</th>
                <th className="py-3 px-3 font-medium">Evaluation Period</th>
                <th className="py-3 px-3 font-medium">Reviewer</th>
                <th className="py-3 px-3 font-medium">Rating</th>
                <th className="py-3 px-3 font-medium">Status</th>
                <th className="py-3 px-3 font-medium text-right">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredEvaluations.map((evaluation) => (
                <tr
                  key={evaluation.id}
                  className="border-b border-gray-50 hover:bg-gray-50"
                >
                  <td className="py-4 px-3">
                    <p className="font-medium text-gray-800">
                      {evaluation.employee}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      {evaluation.employeeId}
                    </p>
                  </td>
                  <td className="py-4 px-3 text-gray-600">
                    {evaluation.department}
                  </td>
                  <td className="py-4 px-3 text-gray-600">
                    {evaluation.period}
                  </td>
                  <td className="py-4 px-3 text-gray-600">
                    {evaluation.reviewer}
                  </td>
                  <td className="py-4 px-3">
                    {evaluation.status === "Completed" ? (
                      <span className="flex items-center gap-1 text-orange-500 font-medium">
                        <Star size={15} fill="currentColor" />
                        {evaluation.rating}/5
                      </span>
                    ) : (
                      <span className="text-gray-400">Not rated</span>
                    )}
                  </td>
                  <td className="py-4 px-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${statusStyles[evaluation.status]}`}
                    >
                      {evaluation.status}
                    </span>
                  </td>
                  <td className="py-4 px-3">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => setViewingEvaluation(evaluation)}
                        className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg"
                        title="View evaluation"
                      >
                        <Eye size={16} />
                      </button>
                      <button
                        onClick={() => openEditModal(evaluation)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                        title="Edit evaluation"
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete(evaluation.id)}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                        title="Delete evaluation"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredEvaluations.length === 0 && (
                <tr>
                  <td colSpan="7" className="text-center py-12 text-gray-400">
                    No performance evaluations found.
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
                  {editingEvaluation ? "Edit Evaluation" : "Add Evaluation"}
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  Enter the employee's performance review details.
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
                    Reviewer
                  </label>
                  <input
                    required
                    value={formData.reviewer}
                    onChange={(e) =>
                      setFormData({ ...formData, reviewer: e.target.value })
                    }
                    placeholder="Enter reviewer name"
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Evaluation Period
                  </label>
                  <select
                    value={formData.period}
                    onChange={(e) =>
                      setFormData({ ...formData, period: e.target.value })
                    }
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-400"
                  >
                    <option>2026 - First Semester</option>
                    <option>2026 - Second Semester</option>
                    <option>2025 - First Semester</option>
                    <option>2025 - Second Semester</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Overall Rating
                  </label>
                  <select
                    value={formData.rating}
                    onChange={(e) =>
                      setFormData({ ...formData, rating: e.target.value })
                    }
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-400"
                  >
                    <option value="1">1 - Needs Improvement</option>
                    <option value="2">2 - Below Expectations</option>
                    <option value="3">3 - Meets Expectations</option>
                    <option value="4">4 - Exceeds Expectations</option>
                    <option value="5">5 - Outstanding</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Strengths
                  </label>
                  <textarea
                    rows="2"
                    value={formData.strengths}
                    onChange={(e) =>
                      setFormData({ ...formData, strengths: e.target.value })
                    }
                    placeholder="Describe the employee's strengths..."
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-400"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Areas for Improvement
                  </label>
                  <textarea
                    rows="2"
                    value={formData.improvements}
                    onChange={(e) =>
                      setFormData({ ...formData, improvements: e.target.value })
                    }
                    placeholder="Describe areas that need improvement..."
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-400"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Reviewer Comments
                  </label>
                  <textarea
                    rows="3"
                    value={formData.comments}
                    onChange={(e) =>
                      setFormData({ ...formData, comments: e.target.value })
                    }
                    placeholder="Additional comments..."
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-400"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Evaluation Status
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) =>
                      setFormData({ ...formData, status: e.target.value })
                    }
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-400"
                  >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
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
                  {editingEvaluation ? "Save Changes" : "Add Evaluation"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {viewingEvaluation && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-xl rounded-xl shadow-xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <div>
                <h2 className="text-lg font-semibold text-gray-800">
                  Performance Evaluation
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  {viewingEvaluation.employee}
                </p>
              </div>
              <button
                onClick={() => setViewingEvaluation(null)}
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
                    {viewingEvaluation.employeeId}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-400">Department</p>
                  <p className="text-sm font-medium text-gray-800 mt-1">
                    {viewingEvaluation.department}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-400">Evaluation Period</p>
                  <p className="text-sm font-medium text-gray-800 mt-1">
                    {viewingEvaluation.period}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-400">Reviewer</p>
                  <p className="text-sm font-medium text-gray-800 mt-1">
                    {viewingEvaluation.reviewer}
                  </p>
                </div>
              </div>

              <div className="bg-blue-50 rounded-lg p-4">
                <p className="text-sm text-blue-700">Overall Rating</p>
                <p className="text-2xl font-bold text-blue-800 mt-1">
                  {viewingEvaluation.rating > 0
                    ? `${viewingEvaluation.rating}/5`
                    : "Not yet rated"}
                </p>
              </div>

              <div>
                <p className="text-sm font-semibold text-gray-700">Strengths</p>
                <p className="text-sm text-gray-600 mt-1">
                  {viewingEvaluation.strengths || "No information provided."}
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-700">
                  Areas for Improvement
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  {viewingEvaluation.improvements || "No information provided."}
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-700">
                  Reviewer Comments
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  {viewingEvaluation.comments || "No comments provided."}
                </p>
              </div>

              <div className="flex justify-end pt-3">
                <button
                  onClick={() => setViewingEvaluation(null)}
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

export default Performance;
