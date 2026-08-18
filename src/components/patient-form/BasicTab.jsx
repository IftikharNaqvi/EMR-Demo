import { providers } from "../../data/patients";
import { Field, inputClass } from "./shared";

export default function BasicTab({ form, errors, updateField }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Field label="Full name" required error={errors.name} className="sm:col-span-2">
        <input
          data-testid="field-name"
          type="text"
          value={form.name}
          onChange={(e) => updateField("name", e.target.value)}
          placeholder="e.g. Amina Raza"
          className={inputClass}
        />
      </Field>

      <Field label="Age" required error={errors.age}>
        <input
          data-testid="field-age"
          type="number"
          min="0"
          value={form.age}
          onChange={(e) => updateField("age", e.target.value)}
          className={inputClass}
        />
      </Field>

      <Field label="Sex" required error={errors.sex}>
        <select
          data-testid="field-sex"
          value={form.sex}
          onChange={(e) => updateField("sex", e.target.value)}
          className={inputClass}
        >
          <option value="">Select…</option>
          <option value="F">Female</option>
          <option value="M">Male</option>
          <option value="Other">Other</option>
        </select>
      </Field>

      <Field label="Assigned provider">
        <select
          data-testid="field-provider"
          value={form.provider}
          onChange={(e) => updateField("provider", e.target.value)}
          className={inputClass}
        >
          <option value="">Unassigned</option>
          {providers.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Status">
        <select
          data-testid="field-status"
          value={form.status}
          onChange={(e) => updateField("status", e.target.value)}
          className={inputClass}
        >
          <option value="stable">Stable</option>
          <option value="pending">Pending</option>
          <option value="urgent">Needs review</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </Field>

      <Field label="Notes" className="sm:col-span-2">
        <textarea
          data-testid="field-notes"
          value={form.notes}
          onChange={(e) => updateField("notes", e.target.value)}
          rows={3}
          placeholder="Clinical notes visible to care team…"
          className={inputClass}
        />
      </Field>
    </div>
  );
}
