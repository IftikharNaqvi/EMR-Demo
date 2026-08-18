import { useState } from "react";
import { providers, phoneLabels, relationTypes } from "../data/patients";

const TABS = [
  { id: "basic", label: "Basic Information" },
  { id: "phones", label: "Telephone Numbers" },
  { id: "relation", label: "Relation" },
  { id: "identity", label: "Identity" },
];

function makePhoneId() {
  return `ph-${Math.random().toString(36).slice(2, 9)}`;
}

export default function PatientFormScreen({ mode, initialData, onSave, onClose }) {
  const [form, setForm] = useState(initialData);
  const [activeTab, setActiveTab] = useState("basic");
  const [errors, setErrors] = useState({});

  const isEdit = mode === "edit";

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function updateRelation(field, value) {
    setForm((prev) => ({ ...prev, relation: { ...prev.relation, [field]: value } }));
  }

  function updateIdentity(field, value) {
    setForm((prev) => ({ ...prev, identity: { ...prev.identity, [field]: value } }));
  }

  function addPhone() {
    const phone = {
      id: makePhoneId(),
      number: "",
      label: "Mobile",
      isDefault: form.phones.length === 0,
    };
    setForm((prev) => ({ ...prev, phones: [...prev.phones, phone] }));
  }

  function removePhone(id) {
    setForm((prev) => {
      const remaining = prev.phones.filter((p) => p.id !== id);
      const removedWasDefault = prev.phones.find((p) => p.id === id)?.isDefault;
      if (removedWasDefault && remaining.length > 0 && !remaining.some((p) => p.isDefault)) {
        remaining[0] = { ...remaining[0], isDefault: true };
      }
      return { ...prev, phones: remaining };
    });
  }

  function updatePhone(id, field, value) {
    setForm((prev) => ({
      ...prev,
      phones: prev.phones.map((p) => (p.id === id ? { ...p, [field]: value } : p)),
    }));
  }

  function makeDefaultPhone(id) {
    setForm((prev) => ({
      ...prev,
      phones: prev.phones.map((p) => ({ ...p, isDefault: p.id === id })),
    }));
  }

  function validate() {
    const next = {};
    if (!form.name.trim()) next.name = "Full name is required.";
    if (!form.age) next.age = "Age is required.";
    if (!form.sex) next.sex = "Sex is required.";
    if (form.phones.length === 0) {
      next.phones = "Add at least one telephone number.";
    } else if (form.phones.some((p) => !p.number.trim())) {
      next.phones = "Every telephone number field must be filled in, or removed.";
    }
    return next;
  }

  const tabHasError = {
    basic: Boolean(errors.name || errors.age || errors.sex),
    phones: Boolean(errors.phones),
    relation: false,
    identity: false,
  };

  function handleSave() {
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      if (validationErrors.name || validationErrors.age || validationErrors.sex) {
        setActiveTab("basic");
      } else if (validationErrors.phones) {
        setActiveTab("phones");
      }
      return;
    }
    onSave(form);
  }

  return (
    // Modified 2026-08-17 11:20 PKT: registration now opens in a modal dialog with a backdrop.
    <div
      data-testid="patient-form-screen"
      className="fixed inset-0 z-20 flex items-end justify-center bg-ink/30 sm:items-center sm:p-4"
      onClick={onClose}
    >
      {/* Modified 2026-08-17 11:20 PKT: keep form interactions inside the accessible dialog. */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="patient-form-title"
        onClick={(event) => event.stopPropagation()}
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-lg border border-border bg-paper shadow-xl sm:rounded-lg"
      >
        <header className="flex items-center justify-between border-b border-border bg-surface px-4 py-4 sm:px-8">
          <div>
            <h1 id="patient-form-title" className="font-display text-lg font-semibold text-ink">
              {isEdit ? "Edit patient" : "Register new patient"}
            </h1>
            {isEdit && (
              <p className="font-mono text-xs text-muted">{initialData.mrn}</p>
            )}
          </div>
          <div className="flex items-center gap-2">
          <button
            data-testid="patient-form-cancel"
            onClick={onClose}
            className="focus-ring rounded-md px-3 py-2 text-sm font-medium text-muted hover:bg-paper"
          >
            Cancel
          </button>
          <button
            data-testid="patient-form-save"
            onClick={handleSave}
            className="focus-ring rounded-md bg-teal-500 px-4 py-2 text-sm font-medium text-white hover:bg-teal-600"
          >
            Save patient
          </button>
          </div>
        </header>

      <div className="border-b border-border bg-surface px-4 sm:px-8">
        <nav className="flex gap-1 overflow-x-auto">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              data-testid={`tab-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={`focus-ring relative whitespace-nowrap border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? "border-teal-500 text-teal-700"
                  : "border-transparent text-muted hover:text-ink"
              }`}
            >
              {tab.label}
              {tabHasError[tab.id] && (
                <span
                  data-testid={`tab-error-${tab.id}`}
                  aria-hidden="true"
                  className="absolute right-1 top-2 h-1.5 w-1.5 rounded-full bg-status-urgent"
                />
              )}
            </button>
          ))}
        </nav>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-8 sm:py-8">
        <div className="mx-auto max-w-2xl">
          {activeTab === "basic" && (
            <BasicTab form={form} errors={errors} updateField={updateField} />
          )}
          {activeTab === "phones" && (
            <PhonesTab
              form={form}
              errors={errors}
              addPhone={addPhone}
              removePhone={removePhone}
              updatePhone={updatePhone}
              makeDefaultPhone={makeDefaultPhone}
            />
          )}
          {activeTab === "relation" && (
            <RelationTab form={form} updateRelation={updateRelation} />
          )}
          {activeTab === "identity" && (
            <IdentityTab form={form} updateIdentity={updateIdentity} />
          )}
        </div>
      </div>
      </div>
    </div>
  );
}

function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-muted">{label}</span>
      {children}
      {error && (
        <span role="alert" className="mt-1 block text-xs text-status-urgent">
          {error}
        </span>
      )}
    </label>
  );
}

const inputClass =
  "focus-ring w-full rounded-md border border-border bg-surface px-3 py-2 text-sm text-ink placeholder:text-muted";

function BasicTab({ form, errors, updateField }) {
  return (
    <div className="space-y-4">
      <Field label="Full name" error={errors.name}>
        <input
          data-testid="field-name"
          type="text"
          value={form.name}
          onChange={(e) => updateField("name", e.target.value)}
          placeholder="e.g. Amina Raza"
          className={inputClass}
        />
      </Field>

      <div className="grid grid-cols-2 gap-3">
        <Field label="Age" error={errors.age}>
          <input
            data-testid="field-age"
            type="number"
            min="0"
            value={form.age}
            onChange={(e) => updateField("age", e.target.value)}
            className={inputClass}
          />
        </Field>
        <Field label="Sex" error={errors.sex}>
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
      </div>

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

      <Field label="Notes">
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

function PhonesTab({ form, errors, addPhone, removePhone, updatePhone, makeDefaultPhone }) {
  return (
    <div>
      {errors.phones && (
        <p role="alert" className="mb-4 rounded-md bg-status-urgentBg px-3 py-2 text-xs text-status-urgent">
          {errors.phones}
        </p>
      )}
      <div className="space-y-3">
        {form.phones.map((phone) => (
          <div
            key={phone.id}
            data-testid="phone-row"
            className="flex items-center gap-2 rounded-md border border-border bg-surface p-3"
          >
            <input
              data-testid="phone-number"
              type="tel"
              value={phone.number}
              onChange={(e) => updatePhone(phone.id, "number", e.target.value)}
              placeholder="+92 3XX XXXXXXX"
              className={`${inputClass} flex-1`}
            />
            <select
              data-testid="phone-label"
              value={phone.label}
              onChange={(e) => updatePhone(phone.id, "label", e.target.value)}
              className={`${inputClass} w-28 shrink-0`}
            >
              {phoneLabels.map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>
            <button
              type="button"
              data-testid="phone-set-default"
              onClick={() => makeDefaultPhone(phone.id)}
              className={`focus-ring shrink-0 rounded-md px-2.5 py-2 text-xs font-medium transition-colors ${
                phone.isDefault
                  ? "bg-teal-50 text-teal-700"
                  : "text-muted hover:bg-paper hover:text-ink"
              }`}
            >
              {phone.isDefault ? "Preferred" : "Make preferred"}
            </button>
            <button
              type="button"
              data-testid="phone-remove"
              onClick={() => removePhone(phone.id)}
              aria-label="Remove phone number"
              className="focus-ring shrink-0 rounded-md px-2 py-2 text-xs font-medium text-muted hover:bg-status-urgentBg hover:text-status-urgent"
            >
              Remove
            </button>
          </div>
        ))}
        {form.phones.length === 0 && (
          <p className="rounded-md border border-dashed border-border px-3 py-6 text-center text-sm text-muted">
            No telephone numbers added yet.
          </p>
        )}
      </div>
      <button
        type="button"
        data-testid="phone-add"
        onClick={addPhone}
        className="focus-ring mt-3 rounded-md border border-border px-3 py-2 text-sm font-medium text-teal-700 hover:bg-teal-50"
      >
        + Add telephone number
      </button>
    </div>
  );
}

function RelationTab({ form, updateRelation }) {
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted">
        Optional — the person who usually accompanies this patient to visits.
      </p>
      <Field label="Full name">
        <input
          data-testid="field-relation-name"
          type="text"
          value={form.relation.name}
          onChange={(e) => updateRelation("name", e.target.value)}
          placeholder="e.g. Kamran Raza"
          className={inputClass}
        />
      </Field>
      <Field label="Relationship to patient">
        <select
          data-testid="field-relation-type"
          value={form.relation.relationType}
          onChange={(e) => updateRelation("relationType", e.target.value)}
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
      <Field label="Contact number">
        <input
          data-testid="field-relation-phone"
          type="tel"
          value={form.relation.phone}
          onChange={(e) => updateRelation("phone", e.target.value)}
          placeholder="+92 3XX XXXXXXX"
          className={inputClass}
        />
      </Field>
    </div>
  );
}

function IdentityTab({ form, updateIdentity }) {
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted">
        Government identity numbers, used for record matching. Optional.
      </p>
      <Field label="CNIC number">
        <input
          data-testid="field-cnic"
          type="text"
          value={form.identity.cnic}
          onChange={(e) => updateIdentity("cnic", e.target.value)}
          placeholder="42101-1234567-1"
          maxLength={15}
          className={`${inputClass} font-mono`}
        />
      </Field>
      <Field label="SSN number">
        <input
          data-testid="field-ssn"
          type="text"
          value={form.identity.ssn}
          onChange={(e) => updateIdentity("ssn", e.target.value)}
          placeholder="123-45-6789"
          maxLength={11}
          className={`${inputClass} font-mono`}
        />
      </Field>
    </div>
  );
}
