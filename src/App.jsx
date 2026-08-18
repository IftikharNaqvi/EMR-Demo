import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import PatientsPage from "./pages/PatientsPage";
import AppointmentsPage from "./pages/AppointmentsPage";
import { AppointmentsProvider } from "./context/AppointmentsContext";
import { PatientsProvider } from "./context/PatientsContext";

export default function App() {
  return (
    <PatientsProvider>
      <AppointmentsProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<PatientsPage />} />
            <Route path="/appointments" element={<AppointmentsPage />} />
          </Route>
        </Routes>
      </AppointmentsProvider>
    </PatientsProvider>
  );
}
