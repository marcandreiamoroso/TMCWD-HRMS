import { useEffect, useMemo, useState } from "react";
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  MoreVertical,
  Users,
} from "lucide-react";

const API_URL = "http://127.0.0.1:8000/api";

function Employees() {
  function handleEdit(employee) {
    setEditingEmployee(employee);

    setFormError("");

    setFormData({
      employee_number: employee.employee_number,
      first_name: employee.first_name,
      middle_name: employee.middle_name || "",
      last_name: employee.last_name,
      suffix: employee.suffix || "",
      email: employee.email || "",
      phone: employee.phone || "",
      hire_date: employee.hire_date || "",
      employment_status: employee.employment_status,
      department_id: String(employee.department_id),
      position_id: String(employee.position_id),
    });

    setShowModal(true);
  }

  function handleInputChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleDelete(employee) {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${employee.first_name} ${employee.last_name}?`,
    );

    if (!confirmed) return;

    try {
      const response = await fetch(`${API_URL}/employees/${employee.id}`, {
        method: "DELETE",
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Unable to delete employee.");
      }

      setEmployees((previous) =>
        previous.filter((item) => item.id !== employee.id),
      );
    } catch (error) {
      alert(error.message);
    }
  }

  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [positions, setPositions] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const [editingEmployee, setEditingEmployee] = useState(null);

  const [formData, setFormData] = useState({
    employee_number: "",
    first_name: "",
    middle_name: "",
    last_name: "",
    suffix: "",
    email: "",
    phone: "",
    hire_date: "",
    employment_status: "active",
    department_id: "",
    position_id: "",
  });

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        setError("");

        const [employeeResponse, departmentResponse, positionResponse] =
          await Promise.all([
            fetch(`${API_URL}/employees`),
            fetch(`${API_URL}/departments`),
            fetch(`${API_URL}/positions`),
          ]);

        if (
          !employeeResponse.ok ||
          !departmentResponse.ok ||
          !positionResponse.ok
        ) {
          throw new Error("Unable to retrieve HR records.");
        }

        const positionResult = await positionResponse.json();
        const employeeResult = await employeeResponse.json();
        const departmentResult = await departmentResponse.json();

        setPositions(positionResult.data);
        setEmployees(employeeResult.data);
        setDepartments(departmentResult.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) => {
      const fullName = [
        employee.first_name,
        employee.middle_name,
        employee.last_name,
        employee.suffix,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        fullName.includes(search.toLowerCase()) ||
        employee.employee_number.toLowerCase().includes(search.toLowerCase()) ||
        employee.position?.title?.toLowerCase().includes(search.toLowerCase());

      const matchesDepartment =
        departmentFilter === "all" ||
        String(employee.department_id) === departmentFilter;

      return matchesSearch && matchesDepartment;
    });
  }, [employees, search, departmentFilter]);

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      setSaving(true);
      setFormError("");

      const url = editingEmployee
        ? `${API_URL}/employees/${editingEmployee.id}`
        : `${API_URL}/employees`;

      const response = await fetch(url, {
        method: editingEmployee ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          ...formData,
          department_id: Number(formData.department_id),
          position_id: Number(formData.position_id),
          middle_name: formData.middle_name || null,
          suffix: formData.suffix || null,
          email: formData.email || null,
          phone: formData.phone || null,
          hire_date: formData.hire_date || null,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        const validationErrors = result.errors
          ? Object.values(result.errors).flat().join(" ")
          : result.message;

        throw new Error(validationErrors || "Unable to create employee.");
      }

      setEmployees((previous) =>
        editingEmployee
          ? previous.map((employee) =>
              employee.id === result.data.id ? result.data : employee,
            )
          : [...previous, result.data],
      );
      setShowModal(false);
      setEditingEmployee(null);

      setFormData({
        employee_number: "",
        first_name: "",
        middle_name: "",
        last_name: "",
        suffix: "",
        email: "",
        phone: "",
        hire_date: "",
        employment_status: "active",
        department_id: "",
        position_id: "",
      });
    } catch (error) {
      setFormError(error.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Page Heading */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800">
          Employee Management
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Manage employee records and information.
        </p>
      </div>

      {/* Employee Table */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm">
        {/* Table Toolbar */}
        <div className="p-5 flex flex-col md:flex-row gap-3 justify-between">
          <div className="relative flex-1 max-w-md">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              placeholder="Search by name, employee ID, or position..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-sm border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex gap-3">
            <select
              value={departmentFilter}
              onChange={(event) => setDepartmentFilter(event.target.value)}
              className="px-3 py-2.5 text-sm border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Departments</option>

              {departments.map((department) => (
                <option key={department.id} value={department.id}>
                  {department.name}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => {
                setFormError("");
                setShowModal(true);
              }}
              className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded-lg"
            >
              <Plus size={18} />
              Add Employee
            </button>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mx-5 mb-4 p-3 bg-red-50 text-red-700 rounded-lg text-sm">
            {error}
          </div>
        )}

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
              <tr>
                <th className="px-5 py-4">Employee ID</th>
                <th className="px-5 py-4">Name</th>
                <th className="px-5 py-4">Department</th>
                <th className="px-5 py-4">Position</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4 text-center">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan="6" className="text-center py-12 text-slate-500">
                    Loading employees...
                  </td>
                </tr>
              ) : filteredEmployees.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-12">
                    <Users size={32} className="mx-auto text-slate-300 mb-2" />
                    <p className="text-slate-600 font-medium">
                      No employees found
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      Try changing your search or department filter.
                    </p>
                  </td>
                </tr>
              ) : (
                filteredEmployees.map((employee) => {
                  const fullName = [
                    employee.first_name,
                    employee.middle_name,
                    employee.last_name,
                    employee.suffix,
                  ]
                    .filter(Boolean)
                    .join(" ");

                  return (
                    <tr key={employee.id} className="hover:bg-slate-50">
                      <td className="px-5 py-4 font-medium text-slate-700">
                        {employee.employee_number}
                      </td>

                      <td className="px-5 py-4 text-slate-700">{fullName}</td>

                      <td className="px-5 py-4 text-slate-600">
                        {employee.department?.name ?? "—"}
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        {employee.position?.title ?? "—"}
                      </td>

                      <td className="px-5 py-4">
                        <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700">
                          {employee.employment_status}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex justify-center gap-3">
                          <button
                            type="button"
                            title="Edit employee"
                            onClick={() => handleEdit(employee)}
                            className="text-blue-600 opacity-50 cursor-pointer hover:opacity-100 transition-opacity"
                          >
                            <Pencil size={17} />
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDelete(employee)}
                            className="text-red-600 hover:text-red-800 cursor-pointer transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>

                          <button
                            type="button"
                            title="More actions"
                            disabled
                            className="text-slate-500 opacity-50 cursor-not-allowed"
                          >
                            <MoreVertical size={17} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>

          {showModal && (
            <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
              <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                <div className="p-6 border-b border-slate-200 flex justify-between items-center">
                  <div>
                    <h2 className="text-xl font-bold text-slate-800">
                      {editingEmployee ? "Edit Employee" : "Add Employee"}
                    </h2>
                    <p className="text-sm text-slate-500 mt-1">
                      Enter the employee's information.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleEdit(employee)}
                    className="text-slate-400 hover:text-slate-700 text-xl"
                  >
                    ×
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-5">
                  {formError && (
                    <div className="p-3 bg-red-50 text-red-700 text-sm rounded-lg">
                      {formError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">
                        Employee Number *
                      </label>
                      <input
                        name="employee_number"
                        value={formData.employee_number}
                        onChange={handleInputChange}
                        required
                        className="w-full border rounded-lg p-2.5 text-sm"
                        placeholder="TMCWD-001"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-1">
                        First Name *
                      </label>
                      <input
                        name="first_name"
                        value={formData.first_name}
                        onChange={handleInputChange}
                        required
                        className="w-full border rounded-lg p-2.5 text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-1">
                        Middle Name
                      </label>
                      <input
                        name="middle_name"
                        value={formData.middle_name}
                        onChange={handleInputChange}
                        className="w-full border rounded-lg p-2.5 text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-1">
                        Last Name *
                      </label>
                      <input
                        name="last_name"
                        value={formData.last_name}
                        onChange={handleInputChange}
                        required
                        className="w-full border rounded-lg p-2.5 text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-1">
                        Suffix
                      </label>
                      <input
                        name="suffix"
                        value={formData.suffix}
                        onChange={handleInputChange}
                        className="w-full border rounded-lg p-2.5 text-sm"
                        placeholder="Jr., Sr., III"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full border rounded-lg p-2.5 text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-1">
                        Phone Number
                      </label>
                      <input
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full border rounded-lg p-2.5 text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-1">
                        Hire Date
                      </label>
                      <input
                        type="date"
                        name="hire_date"
                        value={formData.hire_date}
                        onChange={handleInputChange}
                        className="w-full border rounded-lg p-2.5 text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-1">
                        Department *
                      </label>
                      <select
                        name="department_id"
                        value={formData.department_id}
                        onChange={handleInputChange}
                        required
                        className="w-full border rounded-lg p-2.5 text-sm bg-white"
                      >
                        <option value="">Select Department</option>
                        {departments.map((department) => (
                          <option key={department.id} value={department.id}>
                            {department.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-1">
                        Position *
                      </label>
                      <select
                        name="position_id"
                        value={formData.position_id}
                        onChange={handleInputChange}
                        required
                        className="w-full border rounded-lg p-2.5 text-sm bg-white"
                      >
                        <option value="">Select Position</option>
                        {positions.map((position) => (
                          <option key={position.id} value={position.id}>
                            {position.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-1">
                        Employment Status
                      </label>
                      <select
                        name="employment_status"
                        value={formData.employment_status}
                        onChange={handleInputChange}
                        className="w-full border rounded-lg p-2.5 text-sm bg-white"
                      >
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                        <option value="on_leave">On Leave</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex justify-end gap-3 pt-4 border-t">
                    <button
                      type="button"
                      onClick={() => {
                        setShowModal(false);
                        setEditingEmployee(null);
                      }}
                      className="px-4 py-2.5 border rounded-lg text-sm"
                    >
                      Cancel
                    </button>

                    <button
                      type="submit"
                      disabled={saving}
                      className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm disabled:opacity-50"
                    >
                      {saving
                        ? "Saving..."
                        : editingEmployee
                          ? "Update Employee"
                          : "Save Employee"}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>

        {/* Table Footer */}
        {!loading && (
          <div className="px-5 py-4 border-t border-slate-100 text-xs text-slate-500">
            Showing {filteredEmployees.length} of {employees.length} employees
          </div>
        )}
      </div>
    </div>
  );
}

export default Employees;
