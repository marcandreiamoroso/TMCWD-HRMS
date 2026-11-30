
import { useState } from "react";
import {
  UserRound,
  Mail,
  Phone,
  MapPin,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  Pencil,
  X,
  Save,
  ShieldCheck,
} from "lucide-react";

function MyProfile() {
  const [isEditing, setIsEditing] = useState(false);

  const [profile, setProfile] = useState({
    employeeId: "TMCWD-2026-001",
    firstName: "Juan",
    middleName: "Santos",
    lastName: "Dela Cruz",
    suffix: "",
    email: "juan.delacruz@email.com",
    phone: "09123456789",
    birthDate: "1998-05-15",
    gender: "Male",
    civilStatus: "Single",
    address: "Trece Martires City, Cavite",
    department: "Human Resources",
    position: "HR Officer",
    employmentStatus: "Active",
    hireDate: "2024-06-01",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    setIsEditing(false);
  };

  const fullName = [
    profile.firstName,
    profile.middleName,
    profile.lastName,
    profile.suffix,
  ]
    .filter(Boolean)
    .join(" ");

  const inputClass =
    "w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400";

  const Detail = ({ label, value }) => (
    <div>
      <p className="text-xs text-gray-500 mb-1">{label}</p>
      <p className="text-sm font-medium text-gray-800">
        {value || "Not provided"}
      </p>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#062B50]">
            My Profile
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            View and manage your personal and employment information.
          </p>
        </div>

        {!isEditing && (
          <button
            onClick={() => setIsEditing(true)}
            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-[#0B65A5] text-white rounded-lg text-sm font-medium hover:bg-[#084F83]"
          >
            <Pencil size={17} />
            Edit Profile
          </button>
        )}
      </div>

      {/* Profile Header Card */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-5">
          <div className="w-20 h-20 rounded-full bg-blue-50 text-[#0B65A5] flex items-center justify-center">
            <UserRound size={42} />
          </div>

          <div className="flex-1">
            <h2 className="text-xl font-bold text-[#062B50]">
              {fullName}
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              {profile.position}
            </p>
            <p className="text-sm text-gray-500">
              {profile.department}
            </p>

            <div className="flex flex-wrap items-center gap-3 mt-3">
              <span className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-semibold">
                {profile.employmentStatus}
              </span>

              <span className="text-xs text-gray-500">
                Employee ID: {profile.employeeId}
              </span>
            </div>
          </div>
        </div>
      </div>

      {isEditing ? (
        /* Edit Profile Form */
        <form onSubmit={handleSave} className="space-y-6">
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h2 className="text-lg font-semibold text-[#062B50] mb-5">
              Personal Information
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  First Name
                </label>
                <input
                  name="firstName"
                  value={profile.firstName}
                  onChange={handleChange}
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Middle Name
                </label>
                <input
                  name="middleName"
                  value={profile.middleName}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Last Name
                </label>
                <input
                  name="lastName"
                  value={profile.lastName}
                  onChange={handleChange}
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Suffix
                </label>
                <input
                  name="suffix"
                  value={profile.suffix}
                  onChange={handleChange}
                  placeholder="Jr., Sr., III"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Birth Date
                </label>
                <input
                  type="date"
                  name="birthDate"
                  value={profile.birthDate}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Gender
                </label>
                <select
                  name="gender"
                  value={profile.gender}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option>Male</option>
                  <option>Female</option>
                  <option>Prefer not to say</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Civil Status
                </label>
                <select
                  name="civilStatus"
                  value={profile.civilStatus}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option>Single</option>
                  <option>Married</option>
                  <option>Widowed</option>
                  <option>Separated</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number
                </label>
                <input
                  name="phone"
                  value={profile.phone}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={profile.email}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              <div className="md:col-span-2 lg:col-span-3">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Complete Address
                </label>
                <input
                  name="address"
                  value={profile.address}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="flex items-center gap-2 px-5 py-2.5 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50"
            >
              <X size={17} />
              Cancel
            </button>

            <button
              type="submit"
              className="flex items-center gap-2 px-5 py-2.5 bg-[#0B65A5] text-white rounded-lg text-sm font-medium hover:bg-[#084F83]"
            >
              <Save size={17} />
              Save Changes
            </button>
          </div>
        </form>
      ) : (
        <>
          {/* Personal Details */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center gap-2 mb-6">
              <UserRound size={20} className="text-blue-600" />
              <h2 className="text-lg font-semibold text-[#062B50]">
                Personal Information
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <Detail label="First Name" value={profile.firstName} />
              <Detail label="Middle Name" value={profile.middleName} />
              <Detail label="Last Name" value={profile.lastName} />
              <Detail label="Birth Date" value={profile.birthDate} />
              <Detail label="Gender" value={profile.gender} />
              <Detail label="Civil Status" value={profile.civilStatus} />
              <Detail label="Complete Address" value={profile.address} />
            </div>
          </div>

          {/* Contact Details */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center gap-2 mb-6">
              <Mail size={20} className="text-blue-600" />
              <h2 className="text-lg font-semibold text-[#062B50]">
                Contact Information
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <Detail label="Email Address" value={profile.email} />
              <Detail label="Phone Number" value={profile.phone} />
            </div>
          </div>

          {/* Employment Details */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center gap-2 mb-6">
              <BriefcaseBusiness size={20} className="text-blue-600" />
              <h2 className="text-lg font-semibold text-[#062B50]">
                Employment Information
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <Detail label="Employee ID" value={profile.employeeId} />
              <Detail label="Department" value={profile.department} />
              <Detail label="Position" value={profile.position} />
              <Detail label="Employment Status" value={profile.employmentStatus} />
              <Detail label="Date Hired" value={profile.hireDate} />
            </div>

            <div className="flex items-start gap-3 mt-6 p-4 bg-blue-50 rounded-lg">
              <ShieldCheck size={20} className="text-blue-600 shrink-0" />
              <p className="text-xs text-blue-800 leading-relaxed">
                Employment information is managed by the Human Resources
                Department. Contact HR if any of these details need correction.
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default MyProfile;
