import { useState } from "react";
import { Droplets, Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";

function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("HR Staff");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      setError("Please enter your email and password.");
      return;
    }

    setError("");
    onLogin(role);
  };

  return (
    <div className="min-h-screen flex bg-[#F3F7FC]">
      {/* Left Panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#062B50] relative overflow-hidden items-center justify-center p-12">
        <div className="absolute inset-0 bg-gradient-to-br from-[#062B50] via-[#0B4775] to-[#0878B9]" />

        <div className="absolute w-96 h-96 bg-blue-400/10 rounded-full -top-32 -left-32" />
        <div className="absolute w-96 h-96 bg-cyan-300/10 rounded-full -bottom-32 -right-32" />

        <div className="relative z-10 max-w-lg text-white">
          <div className="w-20 h-20 bg-white/10 border border-white/20 rounded-2xl flex items-center justify-center mb-8">
            <Droplets size={44} className="text-cyan-300" />
          </div>

          <h1 className="text-4xl font-bold leading-tight">
            Trece Martires City Water District
          </h1>

          <p className="text-blue-100 text-lg mt-5 leading-relaxed">
            Human Resource Management System
          </p>

          <div className="w-20 h-1 bg-cyan-300 rounded-full mt-8" />

          <p className="text-blue-100/80 text-sm mt-8 leading-relaxed">
            A centralized platform for managing employee information,
            attendance, leave applications, performance, and other human
            resource services.
          </p>
        </div>
      </div>

      {/* Login Form */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md">
          <div className="text-center mb-8 lg:hidden">
            <div className="w-16 h-16 mx-auto bg-[#062B50] rounded-2xl flex items-center justify-center text-cyan-300">
              <Droplets size={34} />
            </div>
            <h1 className="text-xl font-bold text-[#062B50] mt-4">
              TMCWD HRMS
            </h1>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 sm:p-10">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-[#062B50]">
                Welcome Back
              </h2>
              <p className="text-gray-500 text-sm mt-2">
                Sign in to access your HRMS account.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Role */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Account Type
                </label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm bg-white outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400"
                >
                  <option value="Super Admin">Super Admin</option>
                  <option value="HR Staff">HR Staff</option>
                  <option value="Employee">Employee</option>
                </select>
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <LockKeyhole
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full pl-10 pr-12 py-3 border border-gray-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {error && <p className="text-sm text-red-600">{error}</p>}

              <button
                type="submit"
                className="w-full bg-[#0B65A5] hover:bg-[#084F83] text-white font-semibold py-3 rounded-lg transition shadow-sm"
              >
                Sign In
              </button>
            </form>

            <p className="text-center text-xs text-gray-400 mt-8">
              TMCWD Human Resource Management System
            </p>
          </div>

          <p className="text-center text-xs text-gray-400 mt-6">
            © 2026 Trece Martires City Water District
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
