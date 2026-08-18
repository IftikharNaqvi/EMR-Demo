import { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { identityTypes } from "../../data/patients";
import { Field, inputClass, EmptyRow, AddResetButtons } from "./shared";

const BLANK_DRAFT = { type: "", value: "" };

const PLACEHOLDERS = {
  CNIC: "42101-1234567-1",
  SSN: "123-45-6789",
  Passport: "AB1234567",
  Other: "",
};

export default function IdentitiesTab({ identities, onAddOrUpdate, onRemove }) {
  const [draft, setDraft] = useState(BLANK_DRAFT);
  const [editingId, setEditingId] = useState(null);
  const [errors, setErrors] = useState({});

  function update(field, value) {
    setDraft((prev) => ({ ...prev, [field]: value }));
  }

  function reset() {
    setDraft(BLANK_DRAFT);
    setEditingId(null);
    setErrors({});
  }

  function handleAdd() {
    const nextErrors = {};
    if (!draft.type) nextErrors.type = "Identity type is required.";
    if (!draft.value.trim()) nextErrors.value = "Identity value is required.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onAddOrUpdate(draft, editingId);
    reset();
  }

  function startEdit(identity) {
    setDraft({ ...identity });
    setEditingId(identity.id);
    setErrors({});
  }

  return (
    <div>
      <p className="mb-4 text-sm text-muted">
        Government identity numbers, used for record matching.
      </p>

      <div className="grid gap-4 sm:grid-cols-[220px_1fr]">
        <Field label="Identity Type" required error={errors.type}>
          <select
            data-testid="identity-type"
            value={draft.type}
            onChange={(e) => update("type", e.target.value)}
            className={inputClass}
          >
            <option value="">Select…</option>
            {identityTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Identity" required error={errors.value}>
          <input
            data-testid="identity-value"
            type="text"
            value={draft.value}
            onChange={(e) => update("value", e.target.value)}
            placeholder={PLACEHOLDERS[draft.type] ?? "Identity number"}
            className={`${inputClass} font-mono`}
          />
        </Field>
      </div>

      <div className="mt-4">
        <AddResetButtons
          onAdd={handleAdd}
          onReset={reset}
          addLabel={editingId ? "Update" : "Add"}
          testPrefix="identity"
        />
      </div>

      <div className="mt-5 overflow-hidden rounded-md border border-border">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-border bg-paper text-xs uppercase tracking-wide text-muted">
              <th className="w-20 px-3 py-2" />
              <th className="px-4 py-2 font-medium">Identity Type</th>
              <th className="px-4 py-2 font-medium">Identity</th>
            </tr>
          </thead>
          <tbody>
            {identities.map((idy) => (
              <tr key={idy.id} data-testid="identity-row" className="border-b border-border last:border-0">
                <td className="px-3 py-2.5">
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      data-testid="identity-edit"
                      aria-label="Edit identity"
                      onClick={() => startEdit(idy)}
                      className="focus-ring flex h-7 w-7 items-center justify-center rounded-md bg-teal-500 text-white hover:bg-teal-600"
                    >
                      <Pencil size={13} />
                    </button>
                    <button
                      type="button"
                      data-testid="identity-delete"
                      aria-label="Delete identity"
                      onClick={() => onRemove(idy.id)}
                      className="focus-ring flex h-7 w-7 items-center justify-center rounded-md bg-status-urgent text-white hover:opacity-90"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </td>
                <td className="px-4 py-2.5 text-ink">{idy.type}</td>
                <td className="px-4 py-2.5 font-mono text-ink">{idy.value}</td>
              </tr>
            ))}
            {identities.length === 0 && <EmptyRow colSpan={3}>No identity records added yet.</EmptyRow>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
