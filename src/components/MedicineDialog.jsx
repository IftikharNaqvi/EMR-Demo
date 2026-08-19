import { useMemo, useState } from "react";
import { ChevronLeft, Search, Star, Trash2, X } from "lucide-react";

const catalog = [
  { id: "arinac", name: "Arinac Suspension", detail: "Ibuprofen 100 mg Pseudoephedrine HCl 15 mg" },
  { id: "zyrtec", name: "ZYRTEC TAB", detail: "Cetirizine dihydrochloride" },
  { id: "delves", name: "Delves 50mg", detail: "Diclofenac potassium" },
  { id: "fexofin", name: "Fexofin Tablets 120mg", detail: "Fexofenadine HCl USP 120mg" },
  { id: "destazine", name: "Destazine 5mg Tablet", detail: "Desloratadine 5 mg" },
  { id: "victrin", name: "Victrin Tablets", detail: "Loratadine 10mg" },
];
const inputClass = "focus-ring w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-sm text-ink placeholder:text-slate-400";
const blankForm = { dosage: "", duration: "", morning: false, afternoon: false, night: false, instruction: "", comments: "" };

export default function MedicineDialog({ onClose, onAdd, medicines, onRemove }) {
  const [selected, setSelected] = useState(null);
  const [configuring, setConfiguring] = useState(false);
  const [query, setQuery] = useState("");
  const [form, setForm] = useState(blankForm);
  const medicinesCatalog = useMemo(() => {
    const term = query.trim().toLowerCase();
    return !term ? catalog : catalog.filter((medicine) => (medicine.name + " " + medicine.detail).toLowerCase().includes(term));
  }, [query]);
  const dosesPerDay = Number(form.morning) + Number(form.afternoon) + Number(form.night);
  const quantity = form.dosage && form.duration && dosesPerDay ? Number(form.dosage) * Number(form.duration) * dosesPerDay : "";
  const valid = form.dosage && form.duration && dosesPerDay;

  function finish(addAnother) {
    if (!valid) return;
    onAdd({ id: selected.id + "-" + Date.now(), name: selected.name, dosage: form.dosage, duration: form.duration, quantity, instruction: form.instruction, comments: form.comments });
    if (!addAnother) return onClose();
    setSelected(null); setConfiguring(false); setForm(blankForm);
  }

  if (configuring) return (
    <DialogShell onClose={onClose} title="Configure Medicine" subtitle="Set dosage and instructions" back={() => setConfiguring(false)}>
      <div className="overflow-y-auto px-5 py-4 sm:px-12 sm:py-5">
        <div className="rounded-lg bg-teal-50 px-3 py-3 font-semibold text-ink">{selected.name}</div>
        <div className="mt-5 max-w-2xl">
          <label className="block text-sm font-medium text-ink">Dosage Qty <span className="text-status-urgent">*</span><input type="number" min="1" value={form.dosage} onChange={(event) => setForm((current) => ({ ...current, dosage: event.target.value }))} placeholder="e.g., 1, 5" className={inputClass + " mt-1.5"} /></label>
          <fieldset className="mt-5"><legend className="text-sm font-medium text-ink">Timing <span className="text-status-urgent">*</span></legend><div className="mt-2 flex flex-wrap gap-4 text-sm text-slate-600">{["morning", "afternoon", "night"].map((time) => <label key={time} className="flex items-center gap-2 capitalize"><input type="checkbox" checked={form[time]} onChange={(event) => setForm((current) => ({ ...current, [time]: event.target.checked }))} className="h-4 w-4 accent-teal-600" />{time}</label>)}</div></fieldset>
          <div className="mt-5 grid gap-4 sm:grid-cols-2"><label className="text-sm font-medium text-ink">Duration (days) <span className="text-status-urgent">*</span><input type="number" min="1" value={form.duration} onChange={(event) => setForm((current) => ({ ...current, duration: event.target.value }))} placeholder="e.g., 7, 14" className={inputClass + " mt-1.5"} /></label><label className="text-sm font-medium text-ink">Total Quantity <span className="text-xs font-normal text-muted">(auto-calculated)</span><input value={quantity} readOnly placeholder="Based on dosage, timing & duration" className={inputClass + " mt-1.5 bg-slate-100"} /></label></div>
          <label className="mt-5 block text-sm font-medium text-ink">Instructions <span className="font-normal text-muted">(optional)</span><select value={form.instruction} onChange={(event) => setForm((current) => ({ ...current, instruction: event.target.value }))} className={inputClass + " mt-1.5"}><option value="">Select instruction</option><option>After meals</option><option>Before meals</option><option>With water</option><option>At bedtime</option></select></label>
          <label className="mt-5 block text-sm font-medium text-ink">Comments <span className="font-normal text-muted">(optional)</span><textarea value={form.comments} onChange={(event) => setForm((current) => ({ ...current, comments: event.target.value }))} rows={3} placeholder="Add any additional notes or comments..." className={inputClass + " mt-1.5 resize-y"} /></label>
        </div>
      </div>
      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-slate-50 px-5 py-3 sm:px-6"><button onClick={onClose} className="focus-ring rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-ink hover:bg-paper">Cancel</button><div className="flex gap-2"><button onClick={() => finish(true)} className="focus-ring rounded-md border border-teal-500 px-4 py-2 text-sm font-medium text-teal-700 hover:bg-teal-50">Save &amp; Add Another</button><button onClick={() => finish(false)} disabled={!valid} className="focus-ring rounded-md bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-50">Add &amp; Done</button></div></footer>
    </DialogShell>
  );

  return <DialogShell onClose={onClose} title="Search Medicine" subtitle="Search and select medicines">
    <div className="border-b border-border px-5 sm:px-6"><div className="inline-flex border-b-2 border-teal-500 px-4 py-3 text-sm font-medium text-teal-700"><Search size={16} className="mr-2" />All Medicines</div></div>
    <div className="border-b border-border px-5 py-5 sm:px-6"><label className="relative block"><Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={19} /><input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search medicines..." className={inputClass + " pl-11"} /></label></div>
    <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5 sm:px-6">
      {medicines.length > 0 && <div className="mb-4 overflow-x-auto rounded-lg border border-teal-200"><div className="bg-teal-50 px-4 py-2 text-sm font-semibold text-teal-900">Added to Prescription ({medicines.length})</div><table className="w-full min-w-[600px] text-left text-sm"><thead className="border-y border-slate-200 bg-slate-50 text-xs text-muted"><tr><th className="px-3 py-2 font-medium">Medicine</th><th className="px-3 py-2 font-medium">Dosage</th><th className="px-3 py-2 font-medium">Duration</th><th className="px-3 py-2 font-medium">Qty</th><th className="px-3 py-2 font-medium">Actions</th></tr></thead><tbody>{medicines.map((medicine) => <tr key={medicine.id} className="border-b border-slate-100 last:border-0"><td className="px-3 py-2.5 font-medium text-ink">{medicine.name}</td><td className="px-3 py-2.5">{medicine.dosage}</td><td className="px-3 py-2.5">{medicine.duration} days</td><td className="px-3 py-2.5">{medicine.quantity}</td><td className="px-3 py-2.5"><button onClick={() => onRemove(medicine.id)} aria-label={"Delete " + medicine.name} className="focus-ring rounded p-1 text-status-urgent hover:bg-rose-50"><Trash2 size={15} /></button></td></tr>)}</tbody></table></div>}
      <div className="grid gap-3 sm:grid-cols-2">{medicinesCatalog.map((medicine) => <button key={medicine.id} onClick={() => setSelected(medicine)} className={"focus-ring relative rounded-lg border p-4 text-left transition " + (selected?.id === medicine.id ? "border-teal-500 bg-teal-50" : "border-slate-200 bg-white hover:border-teal-300")}><Star size={20} className="absolute right-4 top-4 fill-amber-400 text-amber-400" /><p className="pr-8 font-semibold text-ink">{medicine.name}</p><p className="mt-2 text-sm text-slate-600">{medicine.detail}</p></button>)}</div>
    </div>
    <footer className="flex items-center justify-between gap-3 border-t border-border bg-slate-50 px-5 py-4 sm:px-6"><span className="text-sm text-muted">{selected ? "1 medicine selected" : "Select a medicine"}</span><div className="flex gap-2"><button onClick={onClose} className="focus-ring rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-ink hover:bg-paper">Cancel</button><button onClick={() => selected && setConfiguring(true)} disabled={!selected} className="focus-ring rounded-md bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-50">Add to Prescription</button></div></footer>
  </DialogShell>;
}

function DialogShell({ title, subtitle, onClose, back, children }) {
  return <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-3 sm:p-6" onMouseDown={onClose}><section role="dialog" aria-modal="true" aria-labelledby="medicine-dialog-title" className="flex max-h-full w-full max-w-5xl flex-col overflow-hidden rounded-xl bg-white shadow-2xl" onMouseDown={(event) => event.stopPropagation()}><header className="flex items-start justify-between border-b border-border px-5 py-4 sm:px-6"><div className="flex gap-3">{back && <button onClick={back} className="focus-ring mt-0.5 rounded p-1 text-slate-400 hover:bg-paper"><ChevronLeft size={20} /></button>}<div><h1 id="medicine-dialog-title" className="font-display text-lg font-semibold text-ink">{title}</h1><p className="text-xs text-muted">{subtitle}</p></div></div><button onClick={onClose} aria-label="Close" className="focus-ring rounded p-1 text-slate-400 hover:bg-paper"><X size={20} /></button></header>{children}</section></div>;
}
