import { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from "react-router-dom";

import MainLayout from "./components/layout/MainLayout";
import Login from "./pages/Login";

import Dashboard from "./pages/HR-staff/Dashboard";
import ModulePage from "./pages/HR-staff/ModulePage";
import Employees from "./pages/HR-staff/Employees";
import Departments from "./pages/HR-staff/Departments";
import Positions from "./pages/HR-staff/Positions";
import Applicants from "./pages/HR-staff/Applicants";
import LeaveManagement from "./pages/HR-staff/LeaveManagement";
import Attendance from "./pages/HR-staff/Attendance";
import Performance from "./pages/HR-staff/Performance";
import EmployeeRequests from "./pages/HR-staff/EmployeeRequests";
import Reports from "./pages/HR-staff/Reports";
import Notifications from "./pages/HR-staff/Notifications";
import EmployeeDashboard from "./pages/Employee/Dashboard";
import MyProfile from "./pages/Employee/MyProfile";
import MyAttendance from "./pages/Employee/MyAttendance";
import LeaveApplication from "./pages/Employee/LeaveApplication";
import MyLeaveHistory from "./pages/Employee/MyLeaveHistory";
import MyPerformance from "./pages/Employee/MyPerformance";
import RequestDocuments from "./pages/Employee/RequestDocuments";
import EmployeeNotifications from "./pages/Employee/Notifications";

function AppContent() {
  const [role, setRole] = useState(null);
  const navigate = useNavigate();

  const handleLogin = (selectedRole) => {
    setRole(selectedRole);
    navigate("/");
  };

  const handleLogout = () => {
    setRole(null);
    navigate("/login");
  };

  return (
    <Routes>
      <Route
        path="/login"
        element={
          role ? <Navigate to="/" replace /> : <Login onLogin={handleLogin} />
        }
      />

      <Route
        element={
          role ? (
            <MainLayout role={role} onLogout={handleLogout} />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      >
        <Route
          path="/"
          element={role === "Employee" ? <EmployeeDashboard /> : <Dashboard />}
        />

        {/* Admin and HR Staff pages */}
        {role !== "Employee" && (
          <>
            <Route path="/employees" element={<Employees />} />
            <Route path="/departments" element={<Departments />} />
            <Route path="/positions" element={<Positions />} />
            <Route path="/applicants" element={<Applicants />} />
            <Route path="/leave" element={<LeaveManagement />} />
            <Route path="/attendance" element={<Attendance />} />
            <Route path="/performance" element={<Performance />} />
            <Route path="/requests" element={<EmployeeRequests />} />
            <Route path="/reports" element={<Reports />} />
            {/* <Route
              path="/training"
              element={<ModulePage title="Training & Seminars" />}
            /> */}
            {/* <Route
              path="/users"
              element={<ModulePage title="User Management" />}
            /> */}
            {/*<Route
              path="/tickets"
              element={<ModulePage title="HR Concerns/Tickets" />}
            />*/}
            {/*<Route
              path="/settings"
              element={<ModulePage title="System Settings" />}
            />*/}
            <Route path="/notifications" element={<Notifications />} />
          </>
        )}

        {/* Employee pages - placeholders for now */}
        {role === "Employee" && (
          <>
            <Route path="/my-profile" element={<MyProfile />} />
            <Route path="/my-attendance" element={<MyAttendance />} />
            <Route path="/leave-application" element={<LeaveApplication />} />
            <Route path="/my-leave-history" element={<MyLeaveHistory />} />
            <Route path="/my-performance" element={<MyPerformance />} />
            <Route path="/request-documents" element={<RequestDocuments />} />
            <Route path="/notifications" element={<Notifications />} />
          </>
        )}
      </Route>

      <Route
        path="*"
        element={<Navigate to={role ? "/" : "/login"} replace />}
      />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
