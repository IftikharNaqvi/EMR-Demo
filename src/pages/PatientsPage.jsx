import { useEffect, useMemo, useState } from "react";
import { usePatients, blankPatient } from "../context/PatientsContext";
import StatusPill from "../components/StatusPill";
import PatientFormDialog from "../components/patient-form/PatientFormDialog";
import CaseDialog from "../components/CaseDialog";

export default function PatientsPage() {
  const { patients, addPatient, updatePatient, createCase } = usePatients();
  const [query, setQuery] = useState("");
  const [viewing, setViewing] = useState(null);
  const [formState, setFormState] = useState(null); // { mode: 'create' | 'edit', data }
  const [casePatient, setCasePatient] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(t);
  }, [toast]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return patients;
    return patients.filter(
      (p) => p.name.toLowerCase().includes(q) || p.mrn.toLowerCase().includes(q)
    );
  }, [query, patients]);

  function openCreate() {
    setFormState({ mode: "create", data: blankPatient() });
  }

  function openEdit(patient) {
    setFormState({ mode: "edit", data: JSON.parse(JSON.stringify(patient)) });
  }

  function handleSave(data) {
    if (formState.mode === "create") {
      addPatient(data);
      setToast(`${data.name} added to patient records.`);
    } else {
      updatePatient(data.id, data);
      setToast(`${data.name}'s record was updated.`);
    }
    setFormState(null);
  }

  function handleCreateCase(patient) {
    setCasePatient(patient);
  }

  function handleSaveCase() {
    createCase(casePatient.id);
    const patientName = casePatient.name;
    setCasePatient(null);
    setToast(`Case created for ${patientName}.`);
  }

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold text-ink">Patients</h1>
          <p className="mt-1 text-sm text-muted">
            {patients.length} records · {filtered.length} shown
          </p>
        </div>
        <div className="flex gap-2">
          <input
            data-testid="patient-search"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name or MRN…"
            className="focus-ring w-full rounded-md border border-border bg-surface px-3 py-2 text-sm text-ink placeholder:text-muted sm:w-64"
          />
          <button
            data-testid="add-patient"
            onClick={openCreate}
            className="focus-ring shrink-0 rounded-md bg-teal-500 px-4 py-2 text-sm font-medium text-white hover:bg-teal-600"
          >
            + Add
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-lg border border-border bg-surface">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-border bg-paper text-xs uppercase tracking-wide text-muted">
              <th className="px-4 py-3 font-medium">Patient</th>
              <th className="hidden px-4 py-3 font-medium sm:table-cell">MRN</th>
              <th className="hidden px-4 py-3 font-medium md:table-cell">Provider</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr
                key={p.id}
                data-testid="patient-row"
                className="border-b border-border last:border-0 hover:bg-teal-50/30"
              >
                <td className="px-4 py-3">
                  <p className="font-medium text-ink">{p.name}</p>
                  <p className="text-xs text-muted">
                    {p.age} · {p.sex}
                    {p.caseCount > 0 && (
                      <span data-testid="case-count"> · {p.caseCount} case{p.caseCount > 1 ? "s" : ""}</span>
                    )}
                  </p>
                </td>
                <td className="hidden px-4 py-3 font-mono text-xs text-muted sm:table-cell">
                  {p.mrn}
                </td>
                <td className="hidden px-4 py-3 text-muted md:table-cell">{p.provider}</td>
                <td className="px-4 py-3">
                  <StatusPill status={p.status} />
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1 text-xs font-medium">
                    <button
                      data-testid="action-view"
                      onClick={() => setViewing(p)}
                      className="focus-ring rounded-md px-2 py-1 text-teal-700 hover:bg-teal-50"
                    >
                      View
                    </button>
                    <button
                      data-testid="action-edit"
                      onClick={() => openEdit(p)}
                      className="focus-ring rounded-md px-2 py-1 text-muted hover:bg-paper hover:text-ink"
                    >
                      Edit
                    </button>
                    <button
                      data-testid="action-create-case"
                      onClick={() => handleCreateCase(p)}
                      className="focus-ring rounded-md px-2 py-1 text-muted hover:bg-paper hover:text-ink"
                    >
                      Create case
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-muted">
                  No patients match "{query}".
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {viewing && (
        <div
          data-testid="patient-detail-panel"
          className="fixed inset-0 z-10 flex items-end justify-center bg-ink/30 sm:items-center"
          onClick={() => setViewing(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] w-full max-w-md overflow-y-auto rounded-t-lg border border-border bg-surface p-6 shadow-xl sm:rounded-lg"
          >
            <div className="mb-4 flex items-start justify-between">
              <div>
                <h2 className="font-display text-lg font-semibold text-ink">{viewing.name}</h2>
                <p className="font-mono text-xs text-muted">{viewing.mrn}</p>
              </div>
              <button
                data-testid="close-patient-detail"
                onClick={() => setViewing(null)}
                className="focus-ring rounded-md px-2 py-1 text-sm text-muted hover:bg-paper"
                aria-label="Close"
              >
                Close
              </button>
            </div>

            <dl className="space-y-3 text-sm">
              <Row label="Status">
                <StatusPill status={viewing.status} />
              </Row>
              <Row label="Age / Sex">{viewing.age} / {viewing.sex}</Row>
              <Row label="Provider">{viewing.provider || "Unassigned"}</Row>
              <Row label="Last visit">{viewing.lastVisit || "—"}</Row>
              <Row label="Notes">{viewing.notes || "—"}</Row>
            </dl>

            <SectionTitle>Telephone numbers</SectionTitle>
            {viewing.phones.length === 0 ? (
              <p className="text-sm text-muted">None on file.</p>
            ) : (
              <ul className="space-y-1 text-sm">
                {viewing.phones.map((ph) => (
                  <li key={ph.id} className="flex items-center justify-between">
                    <span className="text-ink">
                      {ph.callingCode} {ph.number}{" "}
                      <span className="text-xs text-muted">({ph.usage})</span>
                    </span>
                    {ph.isPreferred && (
                      <span className="rounded-full bg-teal-50 px-2 py-0.5 text-[11px] font-medium text-teal-700">
                        Preferred
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            )}

            <SectionTitle>Relations</SectionTitle>
            {viewing.relations.length === 0 ? (
              <p className="text-sm text-muted">None on file.</p>
            ) : (
              <ul className="space-y-1 text-sm">
                {viewing.relations.map((r) => (
                  <li key={r.id} className="text-ink">
                    {r.name} <span className="text-xs text-muted">({r.relationType})</span>
                    {r.phone && <span className="text-xs text-muted"> · {r.phone}</span>}
                  </li>
                ))}
              </ul>
            )}

            <SectionTitle>Identity</SectionTitle>
            {viewing.identities.length === 0 ? (
              <p className="text-sm text-muted">None on file.</p>
            ) : (
              <dl className="space-y-2 text-sm">
                {viewing.identities.map((idy) => (
                  <Row key={idy.id} label={idy.type}>
                    <span className="font-mono">{idy.value}</span>
                  </Row>
                ))}
              </dl>
            )}
          </div>
        </div>
      )}

      {formState && (
        <PatientFormDialog
          mode={formState.mode}
          initialData={formState.data}
          onSave={handleSave}
          onClose={() => setFormState(null)}
        />
      )}

      {casePatient && (
        <CaseDialog
          patient={casePatient}
          onClose={() => setCasePatient(null)}
          onSave={handleSaveCase}
          onEditPatient={() => {
            setCasePatient(null);
            openEdit(casePatient);
          }}
        />
      )}

      {toast && (
        <div
          data-testid="toast"
          role="status"
          className="fixed bottom-4 left-1/2 z-30 -translate-x-1/2 rounded-md bg-ink px-4 py-2 text-sm text-white shadow-lg"
        >
          {toast}
        </div>
      )}
    </div>
  );
}

function Row({ label, children }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-border pb-3 last:border-0">
      <dt className="text-muted">{label}</dt>
      <dd className="text-right text-ink">{children}</dd>
    </div>
  );
}

function SectionTitle({ children }) {
  return (
    <h3 className="mb-2 mt-5 text-xs font-semibold uppercase tracking-wide text-muted">
      {children}
    </h3>
  );
}
