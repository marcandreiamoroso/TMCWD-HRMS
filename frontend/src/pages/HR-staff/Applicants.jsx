
import { useMemo, useState } from 'react'
import {
  Plus, Search, Pencil, Trash2, Eye,
  Users, Clock, Star, CheckCircle, X
} from 'lucide-react'

const initialApplicants = [
  {
    id: 1,
    first_name: 'Juan',
    last_name: 'Dela Cruz',
    email: 'juan.delacruz@email.com',
    phone: '09171234567',
    position: 'HR Officer',
    application_date: '2026-11-20',
    status: 'pending',
    notes: 'Experienced in human resource management.'
  },
  {
    id: 2,
    first_name: 'Maria',
    last_name: 'Santos',
    email: 'maria.santos@email.com',
    phone: '09181234567',
    position: 'Accountant',
    application_date: '2026-11-18',
    status: 'shortlisted',
    notes: 'Has accounting experience.'
  },
  {
    id: 3,
    first_name: 'Pedro',
    last_name: 'Reyes',
    email: 'pedro.reyes@email.com',
    phone: '09191234567',
    position: 'Administrative Officer',
    application_date: '2026-11-15',
    status: 'interviewed',
    notes: 'Completed initial interview.'
  },
  {
    id: 4,
    first_name: 'Ana',
    last_name: 'Garcia',
    email: 'ana.garcia@email.com',
    phone: '09201234567',
    position: 'IT Officer',
    application_date: '2026-11-12',
    status: 'accepted',
    notes: 'Successfully passed the interview.'
  },
]

const statusStyles = {
  pending: 'bg-amber-100 text-amber-700',
  shortlisted: 'bg-blue-100 text-blue-700',
  interviewed: 'bg-purple-100 text-purple-700',
  accepted: 'bg-green-100 text-green-700',
  rejected: 'bg-red-100 text-red-700',
}

const emptyForm = {
  first_name: '',
  last_name: '',
  email: '',
  phone: '',
  position: '',
  application_date: new Date().toISOString().slice(0, 10),
  status: 'pending',
  notes: '',
}

function Applicants() {
  const [applicants, setApplicants] = useState(initialApplicants)
  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [showModal, setShowModal] = useState(false)
  const [selectedApplicant, setSelectedApplicant] = useState(null)
  const [editingApplicant, setEditingApplicant] = useState(null)
  const [formData, setFormData] = useState(emptyForm)

  const filteredApplicants = useMemo(() => {
    return applicants.filter(applicant => {
      const fullName = `${applicant.first_name} ${applicant.last_name}`.toLowerCase()

      const matchesSearch =
        fullName.includes(search.toLowerCase()) ||
        applicant.email.toLowerCase().includes(search.toLowerCase()) ||
        applicant.position.toLowerCase().includes(search.toLowerCase())

      const matchesStatus =
        filterStatus === 'all' || applicant.status === filterStatus

      return matchesSearch && matchesStatus
    })
  }, [applicants, search, filterStatus])

  const pendingCount = applicants.filter(a => a.status === 'pending').length
  const shortlistedCount = applicants.filter(a => a.status === 'shortlisted').length
  const acceptedCount = applicants.filter(a => a.status === 'accepted').length

  function openAddModal() {
    setEditingApplicant(null)
    setFormData(emptyForm)
    setShowModal(true)
  }

  function openEditModal(applicant) {
    setEditingApplicant(applicant)
    setFormData({
      ...applicant,
      application_date: applicant.application_date || '',
    })
    setShowModal(true)
  }

  function handleInputChange(event) {
    const { name, value } = event.target
    setFormData(previous => ({ ...previous, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (editingApplicant) {
      setApplicants(previous =>
        previous.map(applicant =>
          applicant.id === editingApplicant.id
            ? { ...formData, id: editingApplicant.id }
            : applicant
        )
      )
    } else {
      setApplicants(previous => [
        ...previous,
        { ...formData, id: Date.now() }
      ])
    }

    setShowModal(false)
    setEditingApplicant(null)
    setFormData(emptyForm)
  }

  function handleDelete(applicant) {
    if (!window.confirm(`Delete ${applicant.first_name} ${applicant.last_name}?`)) return

    setApplicants(previous =>
      previous.filter(item => item.id !== applicant.id)
    )
  }

  return (
    <div className="space-y-6">

      {/* Page heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Applicant Management
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Manage job applications and recruitment progress.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg text-sm font-medium"
        >
          <Plus size={18} />
          Add Applicant
        </button>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          { label: 'Total Applicants', value: applicants.length, icon: Users, color: 'blue' },
          { label: 'Pending Applications', value: pendingCount, icon: Clock, color: 'amber' },
          { label: 'Shortlisted', value: shortlistedCount, icon: Star, color: 'purple' },
          { label: 'Accepted Applicants', value: acceptedCount, icon: CheckCircle, color: 'green' },
        ].map((card, index) => {
          const Icon = card.icon
          const colors = {
            blue: 'bg-blue-50 text-blue-600',
            amber: 'bg-amber-50 text-amber-600',
            purple: 'bg-purple-50 text-purple-600',
            green: 'bg-green-50 text-green-600',
          }

          return (
            <div key={index} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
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
          )
        })}
      </div>

      {/* Applicants table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">

        <div className="p-5 flex flex-col md:flex-row gap-3 justify-between">
          <div className="relative w-full md:max-w-sm">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={search}
              onChange={event => setSearch(event.target.value)}
              placeholder="Search applicants..."
              className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <select
            value={filterStatus}
            onChange={event => setFilterStatus(event.target.value)}
            className="border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-600 outline-none"
          >
            <option value="all">All Applications</option>
            <option value="pending">Pending</option>
            <option value="shortlisted">Shortlisted</option>
            <option value="interviewed">Interviewed</option>
            <option value="accepted">Accepted</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="px-6 py-4">Applicant</th>
                <th className="px-6 py-4">Position Applied</th>
                <th className="px-6 py-4">Application Date</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredApplicants.map(applicant => (
                <tr key={applicant.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4">
                    <p className="font-medium text-slate-800">
                      {applicant.first_name} {applicant.last_name}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      {applicant.email}
                    </p>
                  </td>

                  <td className="px-6 py-4 text-slate-600">
                    {applicant.position}
                  </td>

                  <td className="px-6 py-4 text-slate-600">
                    {applicant.application_date}
                  </td>

                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${statusStyles[applicant.status]}`}>
                      {applicant.status}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex justify-end gap-3">
                      <button
                        onClick={() => setSelectedApplicant(applicant)}
                        className="text-slate-500 hover:text-blue-600"
                        title="View"
                      >
                        <Eye size={17} />
                      </button>

                      <button
                        onClick={() => openEditModal(applicant)}
                        className="text-blue-600 hover:text-blue-800"
                        title="Edit"
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        onClick={() => handleDelete(applicant)}
                        className="text-red-600 hover:text-red-800"
                        title="Delete"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredApplicants.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center py-12 text-slate-500">
                    No applicants found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="px-6 py-4 border-t border-slate-100 text-xs text-slate-500">
          Showing {filteredApplicants.length} of {applicants.length} applicants
        </div>
      </div>

      {/* Add / Edit modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">

            <div className="p-6 border-b border-slate-200 flex justify-between items-center">
              <h2 className="text-lg font-semibold text-slate-800">
                {editingApplicant ? 'Edit Applicant' : 'Add Applicant'}
              </h2>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-700">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  ['first_name', 'First Name'],
                  ['last_name', 'Last Name'],
                  ['email', 'Email Address'],
                  ['phone', 'Phone Number'],
                  ['position', 'Position Applied'],
                ].map(([name, label]) => (
                  <div key={name}>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      {label}
                    </label>
                    <input
                      required={['first_name', 'last_name', 'email', 'position'].includes(name)}
                      type={name === 'email' ? 'email' : 'text'}
                      name={name}
                      value={formData[name]}
                      onChange={handleInputChange}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                ))}

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Application Date
                  </label>
                  <input
                    type="date"
                    name="application_date"
                    value={formData.application_date}
                    onChange={handleInputChange}
                    className="w-full border border-slate-300 rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Application Status
                  </label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleInputChange}
                    className="w-full border border-slate-300 rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="pending">Pending</option>
                    <option value="shortlisted">Shortlisted</option>
                    <option value="interviewed">Interviewed</option>
                    <option value="accepted">Accepted</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Notes
                </label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  rows="3"
                  className="w-full border border-slate-300 rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Additional applicant information..."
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
                  {editingApplicant ? 'Update Applicant' : 'Save Applicant'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Applicant details modal */}
      {selectedApplicant && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg">
            <div className="p-6 border-b border-slate-200 flex justify-between items-center">
              <h2 className="text-lg font-semibold text-slate-800">
                Applicant Details
              </h2>
              <button onClick={() => setSelectedApplicant(null)} className="text-slate-400 hover:text-slate-700">
                <X size={20} />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <p className="text-xs text-slate-500">Full Name</p>
                <p className="font-semibold text-slate-800">
                  {selectedApplicant.first_name} {selectedApplicant.last_name}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Email</p>
                <p className="text-slate-700">{selectedApplicant.email}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Phone</p>
                <p className="text-slate-700">{selectedApplicant.phone || '—'}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Position Applied</p>
                <p className="text-slate-700">{selectedApplicant.position}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Application Date</p>
                <p className="text-slate-700">{selectedApplicant.application_date}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Notes</p>
                <p className="text-slate-700">{selectedApplicant.notes || 'No notes available.'}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">Status</p>
                <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${statusStyles[selectedApplicant.status]}`}>
                  {selectedApplicant.status}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Applicants
