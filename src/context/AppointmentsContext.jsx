import { createContext, useContext, useMemo, useState } from "react";
import { initialAppointments } from "../data/appointments";

const AppointmentsContext = createContext(null);

let nextId = 3000;

export function AppointmentsProvider({ children }) {
  const [appointments, setAppointments] = useState(initialAppointments);

  // Returns the conflicting appointment, or null if the slot is free.
  // A conflict is the same provider, same date, same time, on a
  // non-cancelled appointment.
  function findConflict({ provider, date, time }) {
    return (
      appointments.find(
        (a) =>
          a.provider === provider &&
          a.date === date &&
          a.time === time &&
          a.status !== "cancelled"
      ) || null
    );
  }

  // Books a new appointment. Returns { ok: true, appointment } on
  // success, or { ok: false, conflict } if the slot is taken.
  function bookAppointment(details) {
    const conflict = findConflict(details);
    if (conflict) {
      return { ok: false, conflict };
    }
    const appointment = {
      id: `a-${nextId++}`,
      status: "pending",
      ...details,
    };
    setAppointments((prev) => [...prev, appointment]);
    return { ok: true, appointment };
  }

  function cancelAppointment(id) {
    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: "cancelled" } : a))
    );
  }

  const value = useMemo(
    () => ({ appointments, bookAppointment, cancelAppointment, findConflict }),
    [appointments]
  );

  return (
    <AppointmentsContext.Provider value={value}>
      {children}
    </AppointmentsContext.Provider>
  );
}

export function useAppointments() {
  const ctx = useContext(AppointmentsContext);
  if (!ctx) {
    throw new Error("useAppointments must be used within AppointmentsProvider");
  }
  return ctx;
}
