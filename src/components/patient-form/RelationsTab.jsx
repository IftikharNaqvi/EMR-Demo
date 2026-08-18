import { useState } from "react";
import { Mail, Phone, Pencil, Trash2 } from "lucide-react";
import { relationTypes } from "../../data/patients";
import { Field, inputClass, EmptyRow, AddResetButtons } from "./shared";

const BLANK_DRAFT = {
  relationType: "",
  name: "",
  email: "",
  phone: "",
};

export default function RelationsTab({ relations, onAddOrUpdate, onRemove }) {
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
    if (!draft.relationType) nextErrors.relationType = "Relation is required.";
    if (!draft.name.trim()) nextErrors.name = "Name is required.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onAddOrUpdate(draft, editingId);
    reset();
  }

  function startEdit(relation) {
    setDraft({ ...relation });
    setEditingId(relation.id);
    setErrors({});
  }

  return (
    <div>
      <p className="mb-4 text-sm text-muted">
        People who accompany or can be contacted on behalf of this patient.
      </p>

      <div className="grid gap-4 sm:grid-cols-4">
        <Field label="Relation" required error={errors.relationType}>
          <select
            data-testid="relation-type"
            value={draft.relationType}
            onChange={(e) => update("relationType", e.target.value)}
            className={inputClass}
          >
            <option value="">Select…</option>
            {relationTypes.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Name" required error={errors.name}>
          <input
            data-testid="relation-name"
            type="text"
            value={draft.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder="Full name"
            className={inputClass}
          />
        </Field>

        <Field label="Email">
          <div className="flex items-center">
            <input
              data-testid="relation-email"
              type="email"
              value={draft.email}
              onChange={(e) => update("email", e.target.value)}
              placeholder="name@example.com"
              className={`${inputClass} pr-9`}
            />
            <Mail size={15} className="pointer-events-none -ml-8 text-muted" />
          </div>
        </Field>

        <Field label="Contact Number">
          <div className="flex items-center">
            <input
              data-testid="relation-phone"
              type="tel"
              value={draft.phone}
              onChange={(e) => update("phone", e.target.value)}
              placeholder="+92 3XX XXXXXXX"
              className={`${inputClass} pr-9`}
            />
            <Phone size={15} className="pointer-events-none -ml-8 text-muted" />
          </div>
        </Field>
      </div>

      <div className="mt-4">
        <AddResetButtons
          onAdd={handleAdd}
          onReset={reset}
          addLabel={editingId ? "Update" : "Add"}
          testPrefix="relation"
        />
      </div>

      <div className="mt-5 overflow-hidden rounded-md border border-border">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-border bg-paper text-xs uppercase tracking-wide text-muted">
              <th className="w-20 px-3 py-2" />
              <th className="px-4 py-2 font-medium">Relation</th>
              <th className="px-4 py-2 font-medium">Name</th>
              <th className="hidden px-4 py-2 font-medium sm:table-cell">Email</th>
              <th className="hidden px-4 py-2 font-medium sm:table-cell">
                Contact Number
              </th>
            </tr>
          </thead>
          <tbody>
            {relations.map((r) => (
              <tr key={r.id} data-testid="relation-row" className="border-b border-border last:border-0">
                <td className="px-3 py-2.5">
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      data-testid="relation-edit"
                      aria-label="Edit relation"
                      onClick={() => startEdit(r)}
                      className="focus-ring flex h-7 w-7 items-center justify-center rounded-md bg-teal-500 text-white hover:bg-teal-600"
                    >
                      <Pencil size={13} />
                    </button>
                    <button
                      type="button"
                      data-testid="relation-delete"
                      aria-label="Delete relation"
                      onClick={() => onRemove(r.id)}
                      className="focus-ring flex h-7 w-7 items-center justify-center rounded-md bg-status-urgent text-white hover:opacity-90"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </td>
                <td className="px-4 py-2.5 text-ink">{r.relationType}</td>
                <td className="px-4 py-2.5 text-ink">{r.name}</td>
                <td className="hidden px-4 py-2.5 text-muted sm:table-cell">{r.email}</td>
                <td className="hidden px-4 py-2.5 text-muted sm:table-cell">{r.phone}</td>
              </tr>
            ))}
            {relations.length === 0 && <EmptyRow colSpan={5}>No relations added yet.</EmptyRow>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
