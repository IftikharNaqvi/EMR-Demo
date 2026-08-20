import { useMemo, useState } from "react";
import { Activity, Droplet, FileText, HeartPulse, Plus, Ruler, Save, Thermometer, Trash2, Weight, X } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { usePatients } from "../context/PatientsContext";
import MedicineDialog from "../components/MedicineDialog";
import DiagnosisDialog from "../components/DiagnosisDialog";

const inputClass = "focus-ring w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-ink placeholder:text-slate-400";

export default function PrescriptionPage() {
  const { patientId } = useParams();
  const { patients } = usePatients();
  const navigate = useNavigate();
  const patient = useMemo(() => patients.find((item) => item.id === patientId), [patientId, patients]);
  const [medicines, setMedicines] = useState([]);
  const [diagnoses, setDiagnoses] = useState([]);
  const [chiefComplaint, setChiefComplaint] = useState("");
  const [findings, setFindings] = useState("");
  const [vitals, setVitals] = useState({ pulse: "", weight: "", height: "", temperature: "", rbs: "", fbs: "", systolic: "", diastolic: "" });
  const [saved, setSaved] = useState(false);
  const [showMedicineDialog, setShowMedicineDialog] = useState(false);
  const [showDiagnosisDialog, setShowDiagnosisDialog] = useState(false);

  if (!patient) return <p className="text-muted">Patient not found.</p>;

  const initials = patient.name.split(" ").map((part) => part[0]).slice(0, 2).join("");
  const sex = patient.sex === "M" ? "Male" : patient.sex === "F" ? "Female" : patient.sex;
  const bmi = vitals.weight && vitals.height
    ? (Number(vitals.weight) / ((Number(vitals.height) * 0.0254) ** 2)).toFixed(1)
    : "";
  const savePrescription = () => {
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="flex flex-wrap items-center justify-between gap-3 bg-ink px-5 py-4 text-white sm:px-8">
        <div><p className="text-xs font-medium uppercase tracking-[0.16em] text-teal-300">Clinical workspace</p><h1 className="font-display text-2xl font-semibold">New prescription</h1></div>
        <div className="flex items-center gap-2">
          {/* <button onClick={() => navigate("/")} className="focus-ring flex items-center gap-2 rounded-md border border-white/40 px-4 py-2 text-sm font-medium text-white hover:bg-white/10"><Plus size={17} /> New Prescription</button> */}
          <button data-testid="save-prescription" onClick={savePrescription} className="focus-ring flex items-center gap-2 rounded-md bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700"><Save size={17} /> Save</button>
          <button onClick={() => navigate("/")} aria-label="Close prescription" className="focus-ring rounded-md p-2 text-slate-300 hover:bg-white/10 hover:text-white"><X size={20} /></button>
        </div>
      </header>

      <section className="border-b border-border bg-gradient-to-r from-teal-50 to-sky-50 px-5 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-teal-500 font-display text-sm font-semibold text-white">{initials}</div>
          <div>
            <div className="flex items-center gap-2"><h2 className="font-display text-lg font-semibold text-ink">{patient.name}</h2><span className="flex items-center gap-1 rounded-full border border-teal-100 bg-white px-2 py-0.5 text-xs text-teal-700"><FileText size={12} /> {patient.caseCount + 1}</span></div>
            <p className="mt-0.5 text-xs text-muted"><span className="font-mono font-semibold text-teal-700">{patient.mrn}</span><span className="mx-2">·</span>{patient.age} years<span className="mx-2">·</span>{sex}<span className="mx-2">·</span>Last: {patient.lastVisit || "No visits"}</p>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl space-y-5 p-4 sm:p-6">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2"><h2 className="flex items-center gap-1.5 font-display text-base font-semibold text-ink"><Activity size={16} className="text-teal-500" /> Vitals &amp; Context</h2><p className="text-xs text-muted">Record current measurements</p></div>
          <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            <VitalField icon={<HeartPulse size={14} />} iconClass="text-rose-500 bg-rose-50" label="Pulse (bpm)" placeholder="Enter pulse" value={vitals.pulse} onChange={(value) => setVitals((current) => ({ ...current, pulse: value }))} />
            <VitalField icon={<Weight size={14} />} iconClass="text-blue-500 bg-blue-50" label="Weight (kg)" placeholder="Enter weight" value={vitals.weight} onChange={(value) => setVitals((current) => ({ ...current, weight: value }))} />
            <VitalField icon={<Ruler size={14} />} iconClass="text-emerald-500 bg-emerald-50" label="Height (in)" placeholder="Enter height" value={vitals.height} onChange={(value) => setVitals((current) => ({ ...current, height: value }))} />
            <VitalField icon={<Activity size={14} />} iconClass="text-teal-500 bg-teal-50" label="BMI (Auto)" placeholder="Enter weight & height" value={bmi} readOnly />
            <VitalField icon={<Thermometer size={14} />} iconClass="text-orange-500 bg-orange-50" label="Temp (F)" placeholder="Enter temperature" value={vitals.temperature} onChange={(value) => setVitals((current) => ({ ...current, temperature: value }))} />
            <VitalField icon={<Droplet size={14} />} iconClass="text-pink-500 bg-pink-50" label="RBS (mg/dL)" placeholder="Random blood sugar" value={vitals.rbs} onChange={(value) => setVitals((current) => ({ ...current, rbs: value }))} />
            <VitalField icon={<Droplet size={14} />} iconClass="text-violet-500 bg-violet-50" label="FBS (mg/dL)" placeholder="Fasting blood sugar" value={vitals.fbs} onChange={(value) => setVitals((current) => ({ ...current, fbs: value }))} />
            <VitalField icon={<Activity size={14} />} iconClass="text-indigo-500 bg-indigo-50" label="BP Sys (mmHg)" placeholder="Systolic pressure" value={vitals.systolic} onChange={(value) => setVitals((current) => ({ ...current, systolic: value }))} />
            <VitalField icon={<Activity size={14} />} iconClass="text-indigo-500 bg-indigo-50" label="BP Dia (mmHg)" placeholder="Diastolic pressure" value={vitals.diastolic} onChange={(value) => setVitals((current) => ({ ...current, diastolic: value }))} />
          </div>
        </section>
        <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_380px]">
          <div className="space-y-4">
            {/* Medication Section */}
            <PrescriptionSection title="Medication" addLabel="Add medicine" onAdd={() => setShowMedicineDialog(true)}>
              {medicines.length === 0 ? <EmptyState>No medicines added</EmptyState> : <table className="w-full text-left text-sm"><thead className="border-b border-slate-200 text-xs text-muted"><tr><th className="py-2 font-medium">Medicine</th><th className="py-2 font-medium">Dosage</th><th className="py-2 font-medium">Duration</th><th className="py-2 font-medium">Qty</th><th className="py-2 font-medium">Actions</th></tr></thead><tbody>{medicines.map((medicine) => <tr key={medicine.id} className="border-b border-slate-100 last:border-0"><td className="py-3 font-medium text-ink">{medicine.name}</td><td className="py-3">{medicine.dosage}</td><td className="py-3">{medicine.duration} days</td><td className="py-3">{medicine.quantity}</td><td className="py-3"><button onClick={() => setMedicines((items) => items.filter((item) => item.id !== medicine.id))} aria-label={"Delete " + medicine.name} className="focus-ring rounded p-1 text-status-urgent hover:bg-rose-50"><Trash2 size={15} /></button></td></tr>)}</tbody></table>}
            </PrescriptionSection>

            {/* Diagnosis Section */}
            <PrescriptionSection title="Diagnosis" addLabel="Add diagnosis" onAdd={() => setShowDiagnosisDialog(true)}>
              {diagnoses.length === 0 ? <EmptyState>No diagnoses added</EmptyState> : <table className="w-full text-left text-sm"><thead className="border-b border-slate-200 text-xs text-muted"><tr><th className="py-2 font-medium">Diagnosis</th><th className="py-2 font-medium">Code</th><th className="py-2 font-medium">Comments</th><th className="py-2 font-medium">Actions</th></tr></thead><tbody>{diagnoses.map((diagnosis) => <tr key={diagnosis.id} className="border-b border-slate-100 last:border-0"><td className="py-3 font-medium text-ink">{diagnosis.name}</td><td className="py-3 font-mono">{diagnosis.code}</td><td className="py-3">{diagnosis.comment || "—"}</td><td className="py-3"><button onClick={() => setDiagnoses((items) => items.filter((item) => item.id !== diagnosis.id))} aria-label={"Delete " + diagnosis.name} className="focus-ring rounded p-1 text-status-urgent hover:bg-rose-50"><Trash2 size={15} /></button></td></tr>)}</tbody></table>}
            </PrescriptionSection>
          </div>

          <aside className="space-y-5">
            {/* Clinical Assessment Section */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="font-display text-base font-semibold text-ink">Clinical Assessment</h2>
              <label className="mt-4 block text-sm font-medium text-ink">Chief Complaint <span className="text-status-urgent">*</span><textarea data-testid="prescription-chief-complaint" value={chiefComplaint} onChange={(event) => setChiefComplaint(event.target.value)} rows={4} placeholder="Enter patient's chief complaint..." className={inputClass + " mt-1.5 resize-y"} /></label>
              <label className="mt-4 block text-sm font-medium text-ink">Findings<textarea data-testid="prescription-findings" value={findings} onChange={(event) => setFindings(event.target.value)} rows={4} placeholder="Enter clinical findings and observations..." className={inputClass + " mt-1.5 resize-y"} /></label>
            </section>

          </aside>
        </div>
      </main>
      {saved && <div role="status" className="fixed bottom-4 left-1/2 z-30 -translate-x-1/2 rounded-md bg-ink px-4 py-2 text-sm text-white shadow-lg">Prescription saved.</div>}
      {showMedicineDialog && <MedicineDialog onClose={() => setShowMedicineDialog(false)} medicines={medicines} onAdd={(medicine) => setMedicines((items) => [...items, medicine])} onRemove={(id) => setMedicines((items) => items.filter((medicine) => medicine.id !== id))} />}
      {showDiagnosisDialog && <DiagnosisDialog onClose={() => setShowDiagnosisDialog(false)} diagnoses={diagnoses} onAdd={(diagnosis) => setDiagnoses((items) => [...items, diagnosis])} onRemove={(id) => setDiagnoses((items) => items.filter((diagnosis) => diagnosis.id !== id))} />}
    </div>
  );
}

function PrescriptionSection({ title, addLabel, onAdd, children }) {
  return <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"><div className="flex items-center justify-between gap-3 border-b border-slate-100 bg-slate-50 px-5 py-4"><div><p className="text-xs font-medium uppercase tracking-wider text-teal-600">Treatment plan</p><h2 className="mt-0.5 font-display text-lg font-semibold text-ink">{title}</h2></div><button onClick={onAdd} className="focus-ring flex items-center gap-1 rounded-lg bg-teal-600 px-3 py-2 text-xs font-semibold text-white hover:bg-teal-700"><Plus size={14} /> {addLabel}</button></div><div className="p-4">{children}</div></section>;
}

function EmptyState({ children }) {
  return <p className="py-6 text-center text-sm text-muted">{children}</p>;
}

function VitalField({ icon, iconClass, label, placeholder, value, onChange, readOnly = false }) {
  return <label className="rounded-md border border-slate-200 bg-slate-50 p-2"><span className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-ink"><span className={"flex h-4 w-4 items-center justify-center rounded " + iconClass}>{icon}</span>{label}</span><input aria-label={label} type="number" step="any" value={value} onChange={(event) => onChange?.(event.target.value)} placeholder={placeholder} readOnly={readOnly} className={inputClass + (readOnly ? " cursor-default bg-slate-100" : "")} /></label>;
}
