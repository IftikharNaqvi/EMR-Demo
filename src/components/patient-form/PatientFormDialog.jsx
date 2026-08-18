import { useState } from "react";
import { X } from "lucide-react";
import BasicTab from "./BasicTab";
import PhonesTab from "./PhonesTab";
import RelationsTab from "./RelationsTab";
import IdentitiesTab from "./IdentitiesTab";

const TABS = [
  { id: "basic", label: "Basic Information" },
  { id: "phones", label: "Telephone Numbers" },
  { id: "relations", label: "Relation" },
  { id: "identities", label: "Identity" },
];

function makeEntryId(prefix) {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`;
}

export default function PatientFormDialog({ mode, initialData, onSave, onClose }) {
  const [form, setForm] = useState(initialData);
  const [activeTab, setActiveTab] = useState("basic");
  const [errors, setErrors] = useState({});

  const isEdit = mode === "edit";

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  // --- Phones ---------------------------------------------------------
  function upsertPhone(draft, editingId) {
    setForm((prev) => {
      const id = editingId ?? makeEntryId("ph");
      const entry = { ...draft, id };
      let phones = editingId
        ? prev.phones.map((p) => (p.id === editingId ? entry : p))
        : [...prev.phones, entry];
      if (entry.isPreferred) {
        phones = phones.map((p) => (p.id === id ? p : { ...p, isPreferred: false }));
      }
      return { ...prev, phones };
    });
  }

  function removePhone(id) {
    setForm((prev) => {
      const removed = prev.phones.find((p) => p.id === id);
      let phones = prev.phones.filter((p) => p.id !== id);
      if (removed?.isPreferred && phones.length > 0 && !phones.some((p) => p.isPreferred)) {
        phones = phones.map((p, i) => (i === 0 ? { ...p, isPreferred: true } : p));
      }
      return { ...prev, phones };
    });
  }

  function setPreferredPhone(id) {
    setForm((prev) => ({
      ...prev,
      phones: prev.phones.map((p) => ({ ...p, isPreferred: p.id === id })),
    }));
  }

  // --- Relations -------------------------------------------------------
  function upsertRelation(draft, editingId) {
    setForm((prev) => ({
      ...prev,
      relations: editingId
        ? prev.relations.map((r) => (r.id === editingId ? { ...draft, id: editingId } : r))
        : [...prev.relations, { ...draft, id: makeEntryId("rel") }],
    }));
  }
  function removeRelation(id) {
    setForm((prev) => ({ ...prev, relations: prev.relations.filter((r) => r.id !== id) }));
  }

  // --- Identities --------------------------------------------------------
  function upsertIdentity(draft, editingId) {
    setForm((prev) => ({
      ...prev,
      identities: editingId
        ? prev.identities.map((i) => (i.id === editingId ? { ...draft, id: editingId } : i))
        : [...prev.identities, { ...draft, id: makeEntryId("id") }],
    }));
  }
  function removeIdentity(id) {
    setForm((prev) => ({ ...prev, identities: prev.identities.filter((i) => i.id !== id) }));
  }

  function validate() {
    const next = {};
    if (!form.name.trim()) next.name = "Full name is required.";
    if (!form.age) next.age = "Age is required.";
    if (!form.sex) next.sex = "Sex is required.";
    if (form.phones.length === 0) next.phones = "Add at least one telephone number.";
    return next;
  }

  const tabHasError = {
    basic: Boolean(errors.name || errors.age || errors.sex),
    phones: Boolean(errors.phones),
    relations: false,
    identities: false,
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
    <div
      data-testid="patient-form-dialog-backdrop"
      className="fixed inset-0 z-20 flex items-center justify-center bg-ink/40 p-3 sm:p-6"
    >
      <div
        data-testid="patient-form-dialog"
        className="flex max-h-full w-full max-w-4xl flex-col rounded-lg border border-border bg-surface shadow-2xl"
      >
        <header className="flex items-center justify-between border-b border-border px-5 py-4 sm:px-6">
          <div>
            <h1 className="font-display text-lg font-semibold text-ink">
              {isEdit ? "Edit patient" : "Register new patient"}
            </h1>
            {isEdit && <p className="font-mono text-xs text-muted">{initialData.mrn}</p>}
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
            <button
              data-testid="patient-form-close"
              onClick={onClose}
              aria-label="Close"
              className="focus-ring ml-1 hidden h-8 w-8 items-center justify-center rounded-md text-muted hover:bg-paper hover:text-ink sm:flex"
            >
              <X size={16} />
            </button>
          </div>
        </header>

        <nav className="flex gap-1 overflow-x-auto border-b border-border px-5 sm:px-6">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              data-testid={`tab-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={`focus-ring relative whitespace-nowrap border-b-2 px-3 py-3 text-sm font-medium transition-colors ${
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
                  className="absolute right-0.5 top-2.5 h-1.5 w-1.5 rounded-full bg-status-urgent"
                />
              )}
            </button>
          ))}
        </nav>

        <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-6">
          {activeTab === "basic" && (
            <BasicTab form={form} errors={errors} updateField={updateField} />
          )}
          {activeTab === "phones" && (
            <>
              {errors.phones && (
                <p
                  role="alert"
                  data-testid="phones-tab-error"
                  className="mb-4 rounded-md bg-status-urgentBg px-3 py-2 text-xs text-status-urgent"
                >
                  {errors.phones}
                </p>
              )}
              <PhonesTab
                phones={form.phones}
                onAddOrUpdate={upsertPhone}
                onRemove={removePhone}
                onSetPreferred={setPreferredPhone}
              />
            </>
          )}
          {activeTab === "relations" && (
            <RelationsTab
              relations={form.relations}
              onAddOrUpdate={upsertRelation}
              onRemove={removeRelation}
            />
          )}
          {activeTab === "identities" && (
            <IdentitiesTab
              identities={form.identities}
              onAddOrUpdate={upsertIdentity}
              onRemove={removeIdentity}
            />
          )}
        </div>
      </div>
    </div>
  );
}
