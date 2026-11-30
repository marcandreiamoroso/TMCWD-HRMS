import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, BriefcaseBusiness } from "lucide-react";

const API_URL = "http://127.0.0.1:8000/api";

function Positions() {
  const [positions, setPositions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingPosition, setEditingPosition] = useState(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  async function fetchPositions() {
    try {
      const response = await fetch(`${API_URL}/positions`);
      if (!response.ok) throw new Error("Unable to load positions.");

      const result = await response.json();
      setPositions(result.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchPositions();
  }, []);

  function openModal(position = null) {
    setEditingPosition(position);
    setTitle(position?.title || "");
    setDescription(position?.description || "");
    setError("");
    setShowModal(true);
  }

  function closeModal() {
    setShowModal(false);
    setEditingPosition(null);
    setTitle("");
    setDescription("");
    setError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    try {
      const response = await fetch(
        editingPosition
          ? `${API_URL}/positions/${editingPosition.id}`
          : `${API_URL}/positions`,
        {
          method: editingPosition ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({ title, description }),
        },
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.errors
            ? Object.values(result.errors).flat().join(" ")
            : result.message || "Unable to save position.",
        );
      }

      if (editingPosition) {
        setPositions((previous) =>
          previous.map((item) =>
            item.id === result.data.id ? result.data : item,
          ),
        );
      } else {
        setPositions((previous) => [...previous, result.data]);
      }

      closeModal();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(position) {
    if (!window.confirm(`Delete ${position.title}?`)) return;

    try {
      const response = await fetch(`${API_URL}/positions/${position.id}`, {
        method: "DELETE",
        headers: { Accept: "application/json" },
      });

      if (!response.ok) {
        throw new Error(
          "Unable to delete position. It may have employees assigned to it.",
        );
      }

      setPositions((previous) =>
        previous.filter((item) => item.id !== position.id),
      );
    } catch (err) {
      alert(err.message);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Positions</h1>
          <p className="text-sm text-slate-500 mt-1">
            Manage employee job positions.
          </p>
        </div>

        <button
          onClick={() => openModal()}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg text-sm font-medium"
        >
          <Plus size={18} />
          Add Position
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        {loading ? (
          <p className="p-6 text-slate-500">Loading positions...</p>
        ) : positions.length === 0 ? (
          <div className="p-10 text-center">
            <BriefcaseBusiness
              size={35}
              className="mx-auto text-slate-400 mb-3"
            />
            <p className="font-medium text-slate-700">No positions yet</p>
            <p className="text-sm text-slate-500 mt-1">
              Add your first employee position to get started.
            </p>
          </div>
        ) : (
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="px-6 py-4">Position Title</th>
                <th className="px-6 py-4">Description</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {positions.map((position) => (
                <tr key={position.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 font-medium text-slate-800">
                    {position.title}
                  </td>
                  <td className="px-6 py-4 text-slate-500">
                    {position.description || "—"}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-end gap-3">
                      <button
                        onClick={() => openModal(position)}
                        className="text-blue-600 hover:text-blue-800"
                        title="Edit"
                      >
                        <Pencil size={17} />
                      </button>
                      <button
                        onClick={() => handleDelete(position)}
                        className="text-red-600 hover:text-red-800"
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
                {editingPosition ? "Edit Position" : "Add Position"}
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Position Title
                </label>
                <input
                  required
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter position title"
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
                  {editingPosition ? "Update Position" : "Save Position"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Positions;
