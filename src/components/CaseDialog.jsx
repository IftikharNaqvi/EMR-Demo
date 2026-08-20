import { useState } from "react";
import { Activity, CalendarClock, Pencil, Save, Stethoscope, X } from "lucide-react";
import { providers } from "../data/patients";

const initialCase = {
  chiefComplaint: "",
  doctor: "",
  temperature: "98.6",
  pulse: "72",
  weight: "70.5",
  height: "68",
  randomBloodSugar: "",
  fastingBloodSugar: "",
  systolic: "",
  diastolic: "",
};

export default function CaseDialog({ patient, onClose, onSave, onEditPatient }) {
  const [form, setForm] = useState({
    ...initialCase,
    doctor: patient.provider || "",
  });
  const [error, setError] = useState("");

  const bmi = form.weight && form.height
    ? (Number(form.weight) / ((Number(form.height) * 0.0254) ** 2)).toFixed(1)
    : "Auto";

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function submit(event) {
    event.preventDefault();
    if (!form.chiefComplaint.trim()) {
      setError("Chief complaint is required.");
      return;
    }
    onSave(form);
  }

  const inputClass = "focus-ring w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-sm text-ink placeholder:text-slate-400";
  const labelClass = "mb-1.5 block text-xs font-medium text-slate-700";

  return (
    <div
      data-testid="case-dialog-backdrop"
      className="fixed inset-0 z-30 flex items-center justify-center bg-ink/45 p-3 sm:p-6"
      onMouseDown={onClose}
    >
      <section
        data-testid="case-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-dialog-title"
        className="flex max-h-full w-full max-w-3xl flex-col overflow-hidden rounded-xl bg-surface shadow-2xl"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <header className="flex items-center justify-between bg-ink px-5 py-4 text-white sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-white/10 text-teal-300">
              <Activity size={19} strokeWidth={2.25} />
            </div>
            <div>
              <h1 id="case-dialog-title" className="font-display text-lg font-semibold text-white">New Patient Case</h1>
              <p className="text-xs text-teal-300">Pre-visit data capture</p>
            </div>
          </div>
          <button data-testid="case-dialog-close" onClick={onClose} aria-label="Close" className="focus-ring rounded-md p-1 text-slate-300 hover:bg-white/10 hover:text-white">
            <X size={20} />
          </button>
        </header>

        <div className="flex items-center justify-between gap-3 border-b border-border bg-teal-50/80 px-5 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-teal-500 font-display text-sm font-semibold text-white">
              {patient.name.split(" ").map((part) => part[0]).slice(0, 2).join("")}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h2 className="truncate text-sm font-semibold text-ink">{patient.name}</h2>
                {patient.caseCount > 0 && <span className="rounded-full border border-teal-100 bg-white px-1.5 py-0.5 text-[10px] font-medium text-teal-700">{patient.caseCount + 1}</span>}
              </div>
              <div className="mt-0.5 flex flex-wrap items-center gap-x-2 text-[10px] text-muted">
                <span className="font-mono font-medium text-teal-700">{patient.mrn}</span>
                <span className="flex items-center gap-1"><Stethoscope size={10} /> {patient.sex === "M" ? "Male" : patient.sex === "F" ? "Female" : patient.sex}</span>
                <span className="flex items-center gap-1"><CalendarClock size={10} /> Last: {patient.lastVisit || "No visits"}</span>
              </div>
            </div>
          </div>
          <button type="button" onClick={onEditPatient} className="focus-ring flex shrink-0 items-center gap-1 rounded border border-slate-300 bg-white px-2 py-1 text-xs font-medium text-ink hover:bg-paper">
            <Pencil size={12} /> Edit
          </button>
        </div>

        <form onSubmit={submit} className="flex min-h-0 flex-1 flex-col">
          <div className="overflow-y-auto px-5 py-5 sm:px-6">
            <section aria-labelledby="case-details-heading">
              <div className="mb-3">
                <h2 id="case-details-heading" className="font-display text-base font-semibold text-ink">Clinical Details</h2>
                <p className="text-xs text-muted">Capture the reason for visit and responsible clinician.</p>
              </div>
              <label className={labelClass} htmlFor="chief-complaint">Chief Complaint <span className="text-status-urgent">*</span></label>
              <textarea id="chief-complaint" data-testid="case-chief-complaint" value={form.chiefComplaint} onChange={(e) => { update("chiefComplaint", e.target.value); setError(""); }} placeholder="Enter patient's chief complaint..." rows={3} className={`${inputClass} resize-y`} />
              {error && <p role="alert" className="mt-1 text-xs text-status-urgent">{error}</p>}

              <div className="mt-5">
                <label className={labelClass} htmlFor="case-doctor">Assign to Doctor</label>
                <select id="case-doctor" data-testid="case-doctor" value={form.doctor} onChange={(e) => update("doctor", e.target.value)} className={inputClass}>
                  <option value="">Select a doctor</option>
                  {providers.map((provider) => <option key={provider} value={provider}>{provider}</option>)}
                </select>
              </div>
            </section>

            <section aria-labelledby="measurements-heading" className="mt-6 border-t border-slate-200 pt-5">
              <div className="mb-3">
                <h2 id="measurements-heading" className="font-display text-base font-semibold text-ink">Vitals &amp; Measurements</h2>
                <p className="text-xs text-muted">Record current observations and body measurements.</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <section className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                  <h3 className="mb-3 text-xs font-semibold uppercase tracking-wide text-teal-700">Core Vitals</h3>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <Field label="Body Temperature (°F)" value={form.temperature} onChange={(value) => update("temperature", value)} />
                    <Field label="Pulse (bpm)" value={form.pulse} onChange={(value) => update("pulse", value)} />
                  </div>
                </section>
                <section className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                  <h3 className="mb-3 text-xs font-semibold uppercase tracking-wide text-teal-700">Body Measurements</h3>
                  <div className="grid gap-3 sm:grid-cols-3">
                    <Field label="Weight (kg)" value={form.weight} onChange={(value) => update("weight", value)} />
                    <Field label="Height (in)" value={form.height} onChange={(value) => update("height", value)} />
                    <div>
                      <label className={labelClass}>BMI</label>
                      <output className="flex h-[42px] items-center rounded-md border border-slate-300 bg-paper px-3 text-sm font-medium text-slate-400">{bmi}</output>
                    </div>
                  </div>
                </section>
              </div>
            </section>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <section className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <h3 className="mb-3 text-xs font-semibold uppercase tracking-wide text-teal-700">Blood Glucose</h3>
                <div className="space-y-3">
              <Field label="Random Blood Sugar (mg/dL)" value={form.randomBloodSugar} placeholder="e.g., 120" onChange={(value) => update("randomBloodSugar", value)} />
              <Field label="Fasting Blood Sugar (mg/dL)" value={form.fastingBloodSugar} placeholder="e.g., 95" onChange={(value) => update("fastingBloodSugar", value)} />
                </div>
              </section>
              <section className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <h3 className="mb-3 text-xs font-semibold uppercase tracking-wide text-teal-700">Blood Pressure</h3>
                <div className="space-y-3">
              <Field label="BP Systolic (mmHg)" value={form.systolic} placeholder="e.g., 120" onChange={(value) => update("systolic", value)} />
              <Field label="BP Diastolic (mmHg)" value={form.diastolic} placeholder="e.g., 80" onChange={(value) => update("diastolic", value)} />
                </div>
              </section>
            </div>
          </div>

          <footer className="flex items-center justify-between border-t border-border bg-paper/70 px-5 py-3 sm:px-6">
            <button type="button" data-testid="case-dialog-cancel" onClick={onClose} className="focus-ring rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-ink hover:bg-paper">Cancel</button>
            <button type="submit" data-testid="case-dialog-save" className="focus-ring flex items-center gap-2 rounded-md bg-teal-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-600"><Save size={16} /> Save Case</button>
          </footer>
        </form>
      </section>
    </div>
  );
}

function Field({ label, value, placeholder, onChange }) {
  return (
    <label>
      <span className="mb-1.5 block text-xs font-medium text-slate-700">{label}</span>
      <input type="number" step="any" value={value} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} className="focus-ring w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-sm text-ink placeholder:text-slate-400" />
    </label>
  );
}
