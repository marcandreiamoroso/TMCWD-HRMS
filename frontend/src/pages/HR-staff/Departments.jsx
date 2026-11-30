import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, Building2 } from "lucide-react";

const API_URL = "http://127.0.0.1:8000/api";

function Departments() {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingDepartment, setEditingDepartment] = useState(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  async function fetchDepartments() {
    try {
      const response = await fetch(`${API_URL}/departments`);
      if (!response.ok) throw new Error("Unable to load departments.");

      const result = await response.json();
      setDepartments(result.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchDepartments();
  }, []);

  function openModal(department = null) {
    setEditingDepartment(department);
    setName(department?.name || "");
    setDescription(department?.description || "");
    setError("");
    setShowModal(true);
  }

  function closeModal() {
    setShowModal(false);
    setEditingDepartment(null);
    setName("");
    setDescription("");
    setError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    try {
      const response = await fetch(
        editingDepartment
          ? `${API_URL}/departments/${editingDepartment.id}`
          : `${API_URL}/departments`,
        {
          method: editingDepartment ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({ name, description }),
        },
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.errors
            ? Object.values(result.errors).flat().join(" ")
            : result.message || "Unable to save department.",
        );
      }

      if (editingDepartment) {
        setDepartments((previous) =>
          previous.map((item) =>
            item.id === result.data.id ? result.data : item,
          ),
        );
      } else {
        setDepartments((previous) => [...previous, result.data]);
      }

      closeModal();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(department) {
    if (!window.confirm(`Delete ${department.name}?`)) return;

    try {
      const response = await fetch(`${API_URL}/departments/${department.id}`, {
        method: "DELETE",
        headers: { Accept: "application/json" },
      });

      if (!response.ok) {
        throw new Error(
          "Unable to delete department. It may have employees assigned to it.",
        );
      }

      setDepartments((previous) =>
        previous.filter((item) => item.id !== department.id),
      );
    } catch (err) {
      alert(err.message);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Departments</h1>
          <p className="text-sm text-slate-500 mt-1">
            Manage your organization's departments.
          </p>
        </div>

        <button
          onClick={() => openModal()}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg text-sm font-medium"
        >
          <Plus size={18} />
          Add Department
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        {loading ? (
          <p className="p-6 text-slate-500">Loading departments...</p>
        ) : departments.length === 0 ? (
          <div className="p-10 text-center">
            <Building2 size={35} className="mx-auto text-slate-400 mb-3" />
            <p className="font-medium text-slate-700">No departments yet</p>
            <p className="text-sm text-slate-500 mt-1">
              Add your first department to get started.
            </p>
          </div>
        ) : (
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="px-6 py-4">Department Name</th>
                <th className="px-6 py-4">Description</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {departments.map((department) => (
                <tr key={department.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 font-medium text-slate-800">
                    {department.name}
                  </td>
                  <td className="px-6 py-4 text-slate-500">
                    {department.description || "—"}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-end gap-3">
                      <button
                        onClick={() => openModal(department)}
                        className="text-blue-600 hover:text-blue-800 cursor-pointer transition-colors"
                        title="Edit"
                      >
                        <Pencil size={17} />
                      </button>
                      <button
                        onClick={() => handleDelete(department)}
                        className="text-red-600 hover:text-red-800 cursor-pointer transition-colors"
                        title="Delete"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg">
            <div className="p-6 border-b border-slate-200">
              <h2 className="text-lg font-semibold text-slate-800">
                {editingDepartment ? "Edit Department" : "Add Department"}
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Department Name
                </label>
                <input
                  required
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter department name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Description
                </label>
                <textarea
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
                  rows="3"
                  placeholder="Enter description"
                />
              </div>

              {error && <p className="text-sm text-red-600">{error}</p>}

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-4 py-2 rounded-lg border border-slate-300 text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
                >
                  {editingDepartment ? "Update Department" : "Save Department"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Departments;
