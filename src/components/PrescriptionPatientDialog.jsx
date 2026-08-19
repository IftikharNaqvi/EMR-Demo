import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { usePatients } from "../context/PatientsContext";

export default function PrescriptionPatientDialog({ onClose, onSelect }) {
  const { patients } = usePatients();
  const [query, setQuery] = useState("");

  const matches = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return patients;
    return patients.filter((patient) =>
      patient.name.toLowerCase().includes(term) || patient.mrn.toLowerCase().includes(term)
    );
  }, [patients, query]);

  return (
    <div
      data-testid="prescription-dialog-backdrop"
      className="fixed inset-0 z-40 flex items-center justify-center bg-ink/45 p-3 sm:p-5"
      onMouseDown={onClose}
    >
      <section
        data-testid="prescription-patient-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="prescription-dialog-title"
        className="flex max-h-full w-full max-w-7xl flex-col overflow-hidden rounded-xl bg-surface shadow-2xl"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <header className="flex items-start justify-between border-b border-border px-5 py-5 sm:px-8 sm:py-6">
          <div>
            <h1 id="prescription-dialog-title" className="font-display text-2xl font-semibold text-ink">Select Patient for Prescription</h1>
            <p className="mt-1 text-base text-muted">Search for a patient to create a new prescription</p>
          </div>
          <button data-testid="prescription-dialog-close" onClick={onClose} aria-label="Close" className="focus-ring rounded-md p-1 text-slate-400 hover:bg-paper hover:text-ink">
            <X size={24} />
          </button>
        </header>

        <div className="border-b border-border px-5 py-6 sm:px-8 sm:py-7">
          <label className="relative block" htmlFor="prescription-patient-search">
            <input
              id="prescription-patient-search"
              data-testid="prescription-patient-search"
              autoFocus
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by patient name or MRN"
              className="focus-ring w-full rounded-xl border border-slate-300 bg-white py-4 pl-4 pr-14 text-xl text-ink placeholder:text-slate-400"
            />
            <Search className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-slate-400" size={22} strokeWidth={2} />
          </label>
          <p className="mt-3 text-base text-slate-500">Showing all patients. Start typing to narrow the list.</p>
        </div>

        <div className="min-h-0 overflow-auto px-5 py-7 sm:px-8">
          {matches.length === 0 ? (
            <p data-testid="prescription-no-results" className="py-8 text-center text-sm text-muted">No patients match “{query.trim()}”.</p>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="min-w-[940px] w-full text-left">
                <thead className="border-b border-slate-200 bg-slate-50 text-sm font-semibold text-slate-600">
                  <tr>
                    <th className="px-5 py-5">Actions</th>
                    <th className="px-4 py-5">Case #</th>
                    <th className="px-4 py-5">Case Date</th>
                    <th className="px-4 py-5">Patient Name</th>
                    <th className="px-4 py-5">MRN</th>
                    <th className="px-4 py-5">Age</th>
                    <th className="px-4 py-5">Sex</th>
                    <th className="px-4 py-5">Phone</th>
                    <th className="px-4 py-5">CNIC</th>
                  </tr>
                </thead>
                <tbody>
                  {matches.map((patient) => {
                    const preferredPhone = patient.phones?.find((phone) => phone.isPreferred) || patient.phones?.[0];
                    const cnic = patient.identities?.find((identity) => identity.type === "CNIC");
                    return (
                      <tr key={patient.id} data-testid="prescription-patient-row" className="border-b border-slate-100 last:border-0 hover:bg-teal-50/30">
                        <td className="px-5 py-4">
                          <button data-testid="new-prescription" onClick={() => onSelect(patient)} className="focus-ring w-36 rounded-xl bg-teal-500 px-3 py-2.5 text-sm font-semibold leading-tight text-white hover:bg-teal-600">New<br />Prescription</button>
                        </td>
                        <td className="px-4 py-4 text-sm text-ink">{patient.caseCount || "-"}</td>
                        <td className="px-4 py-4 text-sm text-ink">{patient.lastVisit || "-"}</td>
                        <td className="px-4 py-4 text-base font-semibold text-ink">{patient.name}</td>
                        <td className="px-4 py-4 font-mono text-sm text-ink">{patient.mrn}</td>
                        <td className="px-4 py-4 text-base text-ink">{patient.age ? `${patient.age}y` : "-"}</td>
                        <td className="px-4 py-4 text-base text-ink">{patient.sex === "M" ? "Male" : patient.sex === "F" ? "Female" : patient.sex || "-"}</td>
                        <td className="px-4 py-4 text-sm text-ink">{preferredPhone ? `${preferredPhone.callingCode} ${preferredPhone.number}` : "-"}</td>
                        <td className="px-4 py-4 font-mono text-sm text-ink">{cnic?.value || "-"}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
