import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import DashboardPage from "./pages/DashboardPage";
import PatientsPage from "./pages/PatientsPage";
import AppointmentsPage from "./pages/AppointmentsPage";
import PrescriptionPage from "./pages/PrescriptionPage";
import { AppointmentsProvider } from "./context/AppointmentsContext";
import { PatientsProvider } from "./context/PatientsContext";
import { useState } from "react";
import LoginPage from "./pages/LoginPage";

const AUTH_STORAGE_KEY = "meridian-demo-authenticated";

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => sessionStorage.getItem(AUTH_STORAGE_KEY) === "true"
  );

  function handleLogin() {
    sessionStorage.setItem(AUTH_STORAGE_KEY, "true");
    setIsAuthenticated(true);
  }

  function handleLogout() {
    sessionStorage.removeItem(AUTH_STORAGE_KEY);
    setIsAuthenticated(false);
  }

  if (!isAuthenticated) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <PatientsProvider>
      <AppointmentsProvider>
        <Routes>
          <Route element={<Layout onLogout={handleLogout} />}>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/patients" element={<PatientsPage />} />
            <Route path="/appointments" element={<AppointmentsPage />} />
            <Route path="/prescriptions/new/:patientId" element={<PrescriptionPage />} />
          </Route>
        </Routes>
      </AppointmentsProvider>
    </PatientsProvider>
  );
}
