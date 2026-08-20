import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import DashboardPage from "./pages/DashboardPage";
import PatientsPage from "./pages/PatientsPage";
import AppointmentsPage from "./pages/AppointmentsPage";
import PrescriptionPage from "./pages/PrescriptionPage";
import { AppointmentsProvider } from "./context/AppointmentsContext";
import { PatientsProvider } from "./context/PatientsContext";

export default function App() {
  return (
    <PatientsProvider>
      <AppointmentsProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<PatientsPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/appointments" element={<AppointmentsPage />} />
            <Route path="/prescriptions/new/:patientId" element={<PrescriptionPage />} />
          </Route>
        </Routes>
      </AppointmentsProvider>
    </PatientsProvider>
  );
}
