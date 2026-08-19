import { useMemo, useState } from "react";
import { ChevronLeft, Search, Trash2, X } from "lucide-react";

const catalog = [
  { code: "J305", name: "Allergic rhinitis due to food" },
  { code: "J301", name: "Allergic rhinitis due to pollen" },
  { code: "J309", name: "Allergic rhinitis, unspecified" },
  { code: "J3089", name: "Other allergic rhinitis" },
  { code: "J339", name: "Nasal polyp, unspecified" },
  { code: "J0390", name: "Acute tonsillitis, unspecified" },
  { code: "J3501", name: "Chronic tonsillitis" },
];
const inputClass = "focus-ring w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-sm text-ink placeholder:text-slate-400";

export default function DiagnosisDialog({ onClose, onAdd, diagnoses, onRemove }) {
  const [selected, setSelected] = useState(null);
  const [details, setDetails] = useState(false);
  const [query, setQuery] = useState("");
  const [comment, setComment] = useState("");
  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    return !term ? catalog : catalog.filter((diagnosis) => (diagnosis.code + " " + diagnosis.name).toLowerCase().includes(term));
  }, [query]);

  function addDiagnosis(addAnother) {
    if (!selected) return;
    onAdd({ id: selected.code + "-" + Date.now(), ...selected, comment });
    if (!addAnother) return onClose();
    setSelected(null); setDetails(false); setComment("");
  }

  return <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-3 sm:p-6" onMouseDown={onClose}>
    <section role="dialog" aria-modal="true" aria-labelledby="diagnosis-dialog-title" className="flex max-h-full w-full max-w-5xl flex-col overflow-hidden rounded-xl bg-white shadow-2xl" onMouseDown={(event) => event.stopPropagation()}>
      <header className="flex items-start justify-between border-b border-border px-5 py-4 sm:px-6"><div className="flex gap-3">{details && <button onClick={() => setDetails(false)} className="focus-ring mt-0.5 rounded p-1 text-slate-400 hover:bg-paper"><ChevronLeft size={20} /></button>}<div><h1 id="diagnosis-dialog-title" className="font-display text-lg font-semibold text-ink">{details ? "Diagnosis Details" : "Search Diagnosis"}</h1><p className="text-xs text-muted">{details ? "Add a comment for the selected diagnosis" : "Search and select a diagnosis"}</p></div></div><button onClick={onClose} aria-label="Close" className="focus-ring rounded p-1 text-slate-400 hover:bg-paper"><X size={20} /></button></header>
      {details ? <><div className="overflow-y-auto px-5 py-5 sm:px-12"><div className="rounded-lg bg-teal-50 px-4 py-3"><p className="font-semibold text-ink">{selected.name}</p><p className="mt-1 font-mono text-xs text-teal-700">{selected.code}</p></div><label className="mt-5 block max-w-2xl text-sm font-medium text-ink">Comments <span className="font-normal text-muted">(optional)</span><textarea autoFocus value={comment} onChange={(event) => setComment(event.target.value)} rows={4} placeholder="Add diagnosis comments..." className={inputClass + " mt-1.5 resize-y"} /></label></div><footer className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-slate-50 px-5 py-3 sm:px-6"><button onClick={onClose} className="focus-ring rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-ink hover:bg-paper">Cancel</button><div className="flex gap-2"><button onClick={() => addDiagnosis(true)} className="focus-ring rounded-md border border-teal-500 px-4 py-2 text-sm font-medium text-teal-700 hover:bg-teal-50">Add Another</button><button onClick={() => addDiagnosis(false)} className="focus-ring rounded-md bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700">Add &amp; Done</button></div></footer></> : <><div className="border-b border-border px-5 py-5 sm:px-6"><label className="relative block"><Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={19} /><input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search diagnoses..." className={inputClass + " pl-11"} /></label></div><div className="min-h-0 flex-1 overflow-y-auto px-5 py-5 sm:px-6">{diagnoses.length > 0 && <DiagnosisGrid diagnoses={diagnoses} onRemove={onRemove} />}<table className="w-full text-left text-sm"><thead className="border-b border-slate-200 bg-slate-50 text-xs text-muted"><tr><th className="px-3 py-3 font-medium">Action</th><th className="px-3 py-3 font-medium">Diagnosis Code</th><th className="px-3 py-3 font-medium">Diagnosis Name</th></tr></thead><tbody>{results.map((diagnosis) => <tr key={diagnosis.code} className="border-b border-slate-100 last:border-0 hover:bg-teal-50/40"><td className="px-3 py-2"><button onClick={() => { setSelected(diagnosis); setDetails(true); }} className="focus-ring rounded bg-teal-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-teal-700">Select</button></td><td className="px-3 py-2 font-mono">{diagnosis.code}</td><td className="px-3 py-2 font-medium text-ink">{diagnosis.name}</td></tr>)}</tbody></table></div><footer className="flex justify-end border-t border-border bg-slate-50 px-5 py-3 sm:px-6"><button onClick={onClose} className="focus-ring rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-ink hover:bg-paper">Done</button></footer></>}
    </section>
  </div>;
}

function DiagnosisGrid({ diagnoses, onRemove }) {
  return <div className="mb-4 overflow-x-auto rounded-lg border border-teal-200"><div className="bg-teal-50 px-4 py-2 text-sm font-semibold text-teal-900">Added to Prescription ({diagnoses.length})</div><table className="w-full min-w-[600px] text-left text-sm"><thead className="border-y border-slate-200 bg-slate-50 text-xs text-muted"><tr><th className="px-3 py-2 font-medium">Diagnosis</th><th className="px-3 py-2 font-medium">Code</th><th className="px-3 py-2 font-medium">Comments</th><th className="px-3 py-2 font-medium">Actions</th></tr></thead><tbody>{diagnoses.map((diagnosis) => <tr key={diagnosis.id} className="border-b border-slate-100 last:border-0"><td className="px-3 py-2.5 font-medium text-ink">{diagnosis.name}</td><td className="px-3 py-2.5 font-mono">{diagnosis.code}</td><td className="px-3 py-2.5">{diagnosis.comment || "—"}</td><td className="px-3 py-2.5"><button onClick={() => onRemove(diagnosis.id)} aria-label={"Delete " + diagnosis.name} className="focus-ring rounded p-1 text-status-urgent hover:bg-rose-50"><Trash2 size={15} /></button></td></tr>)}</tbody></table></div>;
}
