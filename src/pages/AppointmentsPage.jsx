import { useMemo, useState } from "react";
import { useAppointments } from "../context/AppointmentsContext";
import { usePatients } from "../context/PatientsContext";
import { providers } from "../data/patients";
import StatusPill from "../components/StatusPill";

const EMPTY_FORM = {
  patientId: "",
  provider: providers[0],
  date: "",
  time: "",
  reason: "",
};

export default function AppointmentsPage() {
  const { appointments, bookAppointment, cancelAppointment } =
    useAppointments();
  const { patients } = usePatients();
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const sorted = useMemo(
    () =>
      [...appointments].sort((a, b) =>
        `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`)
      ),
    [appointments]
  );

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setError(null);
    setSuccess(null);
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!form.patientId || !form.date || !form.time || !form.reason.trim()) {
      setError("All fields are required.");
      return;
    }

    const result = bookAppointment(form);
    if (!result.ok) {
      setError(
        `${form.provider} already has an appointment at ${form.time} on ${form.date}. Choose a different time.`
      );
      return;
    }

    setSuccess(`Appointment booked for ${form.time} on ${form.date}.`);
    setForm(EMPTY_FORM);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <div>
        <h1 className="font-display text-2xl font-semibold text-ink">
          Appointments
        </h1>
        <p className="mt-1 text-sm text-muted">
          {sorted.length} scheduled, sorted by date
        </p>

        <ul className="mt-6 space-y-2">
          {sorted.map((a) => {
            const patient = patients.find((p) => p.id === a.patientId);
            return (
              <li
                key={a.id}
                data-testid="appointment-row"
                className="flex items-center justify-between gap-4 rounded-lg border border-border bg-surface px-4 py-3"
              >
                <div className="flex items-center gap-4">
                  <div className="w-16 shrink-0 text-center">
                    <p className="font-mono text-sm font-medium text-ink">
                      {a.time}
                    </p>
                    <p className="text-[11px] text-muted">{a.date}</p>
                  </div>
                  <div className="h-8 w-px bg-border" />
                  <div>
                    <p className="text-sm font-medium text-ink">
                      {patient?.name ?? "Unknown patient"}
                    </p>
                    <p className="text-xs text-muted">
                      {a.reason} · {a.provider}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <StatusPill status={a.status} />
                  {a.status !== "cancelled" && (
                    <button
                      data-testid="cancel-appointment"
                      onClick={() => cancelAppointment(a.id)}
                      className="focus-ring rounded-md px-2 py-1 text-xs font-medium text-muted hover:bg-paper hover:text-status-urgent"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="h-fit rounded-lg border border-border bg-surface p-5">
        <h2 className="font-display text-base font-semibold text-ink">
          New appointment
        </h2>
        <form
          data-testid="appointment-form"
          onSubmit={handleSubmit}
          className="mt-4 space-y-4"
        >
          <Field label="Patient">
            <select
              data-testid="field-patient"
              value={form.patientId}
              onChange={(e) => update("patientId", e.target.value)}
              className="focus-ring w-full rounded-md border border-border bg-paper px-3 py-2 text-sm text-ink"
            >
              <option value="">Select a patient…</option>
              {patients.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.mrn})
                </option>
              ))}
            </select>
          </Field>

          <Field label="Provider">
            <select
              data-testid="field-provider"
              value={form.provider}
              onChange={(e) => update("provider", e.target.value)}
              className="focus-ring w-full rounded-md border border-border bg-paper px-3 py-2 text-sm text-ink"
            >
              {providers.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </Field>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Date">
              <input
                data-testid="field-date"
                type="date"
                value={form.date}
                onChange={(e) => update("date", e.target.value)}
                className="focus-ring w-full rounded-md border border-border bg-paper px-3 py-2 text-sm text-ink"
              />
            </Field>
            <Field label="Time">
              <input
                data-testid="field-time"
                type="time"
                value={form.time}
                onChange={(e) => update("time", e.target.value)}
                className="focus-ring w-full rounded-md border border-border bg-paper px-3 py-2 text-sm text-ink"
              />
            </Field>
          </div>

          <Field label="Reason for visit">
            <input
              data-testid="field-reason"
              type="text"
              value={form.reason}
              onChange={(e) => update("reason", e.target.value)}
              placeholder="e.g. Follow-up, lab review…"
              className="focus-ring w-full rounded-md border border-border bg-paper px-3 py-2 text-sm text-ink placeholder:text-muted"
            />
          </Field>

          {error && (
            <p
              data-testid="form-error"
              role="alert"
              className="rounded-md bg-status-urgentBg px-3 py-2 text-xs text-status-urgent"
            >
              {error}
            </p>
          )}
          {success && (
            <p
              data-testid="form-success"
              role="status"
              className="rounded-md bg-status-confirmedBg px-3 py-2 text-xs text-status-confirmed"
            >
              {success}
            </p>
          )}

          <button
            data-testid="submit-appointment"
            type="submit"
            className="focus-ring w-full rounded-md bg-teal-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-teal-600"
          >
            Book appointment
          </button>
        </form>
      </div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-muted">
        {label}
      </span>
      {children}
    </label>
  );
}
