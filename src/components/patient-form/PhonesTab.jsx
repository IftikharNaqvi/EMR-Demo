import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { MoreVertical } from "lucide-react";
import { countries, phoneLabels } from "../../data/patients";
import { Field, inputClass, EmptyRow, AddResetButtons } from "./shared";

function today() {
  return new Date().toISOString().slice(0, 10);
}

const BLANK_DRAFT = {
  country: countries[0].name,
  callingCode: countries[0].code,
  number: "",
  usage: phoneLabels[0],
  effectiveFrom: today(),
  effectiveTo: "",
  isPreferred: false,
  details: "",
};

function formatDate(iso) {
  if (!iso) return "";
  const [y, m, d] = iso.split("-");
  return `${m}/${d}/${y}`;
}

export default function PhonesTab({ phones, onAddOrUpdate, onRemove, onSetPreferred }) {
  const [draft, setDraft] = useState(BLANK_DRAFT);
  const [editingId, setEditingId] = useState(null);
  const [errors, setErrors] = useState({});
  const [openMenuFor, setOpenMenuFor] = useState(null);
  const [menuPos, setMenuPos] = useState(null);

  // Close the menu if the dialog (or anything inside it) scrolls, since a
  // menu positioned in fixed coordinates would otherwise drift away from
  // the button that opened it.
  useEffect(() => {
    if (!openMenuFor) return;
    const close = () => {
      setOpenMenuFor(null);
      setMenuPos(null);
    };
    window.addEventListener("scroll", close, true);
    window.addEventListener("resize", close);
    return () => {
      window.removeEventListener("scroll", close, true);
      window.removeEventListener("resize", close);
    };
  }, [openMenuFor]);

  function toggleMenu(e, id) {
    if (openMenuFor === id) {
      setOpenMenuFor(null);
      setMenuPos(null);
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    setMenuPos({ top: rect.bottom + 4, right: window.innerWidth - rect.right });
    setOpenMenuFor(id);
  }

  function closeMenu() {
    setOpenMenuFor(null);
    setMenuPos(null);
  }

  function update(field, value) {
    if (field === "country") {
      const match = countries.find((c) => c.name === value);
      setDraft((prev) => ({ ...prev, country: value, callingCode: match?.code ?? "" }));
    } else {
      setDraft((prev) => ({ ...prev, [field]: value }));
    }
  }

  function reset() {
    setDraft(BLANK_DRAFT);
    setEditingId(null);
    setErrors({});
  }

  function handleAdd() {
    const nextErrors = {};
    if (!draft.number.trim()) nextErrors.number = "Contact number is required.";
    if (!draft.usage) nextErrors.usage = "Usage is required.";
    if (!draft.effectiveFrom) nextErrors.effectiveFrom = "Effective from date is required.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onAddOrUpdate(draft, editingId);
    reset();
  }

  function startEdit(phone) {
    setDraft({ ...phone });
    setEditingId(phone.id);
    setErrors({});
    setOpenMenuFor(null);
  }

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-[1fr_1fr_auto]">
        <div className="grid gap-4 sm:col-span-2 sm:grid-cols-2">
          <Field label="Country">
            <select
              data-testid="phone-country"
              value={draft.country}
              onChange={(e) => update("country", e.target.value)}
              className={inputClass}
            >
              {countries.map((c) => (
                <option key={c.name} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Contact Number" required error={errors.number}>
            <div className="flex">
              <span className="flex items-center rounded-l-md border border-r-0 border-border bg-paper px-3 text-sm text-muted">
                {draft.callingCode}
              </span>
              <input
                data-testid="phone-number"
                type="tel"
                value={draft.number}
                onChange={(e) => update("number", e.target.value)}
                placeholder="3XX XXXXXXX"
                className={`${inputClass} rounded-l-none`}
              />
            </div>
          </Field>

          <Field label="Usage" required error={errors.usage}>
            <select
              data-testid="phone-usage"
              value={draft.usage}
              onChange={(e) => update("usage", e.target.value)}
              className={inputClass}
            >
              {phoneLabels.map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Effective From" required error={errors.effectiveFrom}>
            <input
              data-testid="phone-effective-from"
              type="date"
              value={draft.effectiveFrom}
              onChange={(e) => update("effectiveFrom", e.target.value)}
              className={inputClass}
            />
          </Field>

          <Field label="Effective To">
            <input
              data-testid="phone-effective-to"
              type="date"
              value={draft.effectiveTo}
              onChange={(e) => update("effectiveTo", e.target.value)}
              className={inputClass}
            />
          </Field>
          <label className="flex items-center gap-2 pt-6 text-sm text-ink">
            <input
              data-testid="phone-preferred"
              type="checkbox"
              checked={draft.isPreferred}
              onChange={(e) => update("isPreferred", e.target.checked)}
              className="h-4 w-4 rounded border-border accent-teal-500"
            />
            Preferred
          </label>
        </div>

        <Field label="Details" className="sm:row-span-1">
          <textarea
            data-testid="phone-details"
            value={draft.details}
            onChange={(e) => update("details", e.target.value)}
            rows={4}
            placeholder="Optional note about this number…"
            className={`${inputClass} h-full min-h-[104px] resize-none`}
          />
        </Field>
      </div>

      <div className="mt-4">
        <AddResetButtons
          onAdd={handleAdd}
          onReset={reset}
          addLabel={editingId ? "Update" : "Add"}
          testPrefix="phone"
        />
      </div>

      <div className="mt-5 overflow-visible rounded-md border border-border">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-border bg-paper text-xs uppercase tracking-wide text-muted">
              <th className="px-4 py-2 font-medium">Number</th>
              <th className="px-4 py-2 font-medium">Preferred</th>
              <th className="hidden px-4 py-2 font-medium sm:table-cell">Effective From</th>
              <th className="hidden px-4 py-2 font-medium sm:table-cell">Effective To</th>
              <th className="hidden px-4 py-2 font-medium md:table-cell">Details</th>
              <th className="w-10 px-2 py-2" />
            </tr>
          </thead>
          <tbody>
            {phones.map((p) => (
              <tr key={p.id} data-testid="phone-entry-row" className="relative border-b border-border last:border-0">
                <td className="px-4 py-3">
                  <p className="font-medium text-ink">{p.usage}</p>
                  <p className="text-xs text-muted">
                    {p.callingCode} {p.number}
                  </p>
                </td>
                <td className="px-4 py-3 text-muted">{p.isPreferred ? "Yes" : ""}</td>
                <td className="hidden px-4 py-3 text-muted sm:table-cell">
                  {formatDate(p.effectiveFrom)}
                </td>
                <td className="hidden px-4 py-3 text-muted sm:table-cell">
                  {formatDate(p.effectiveTo)}
                </td>
                <td className="hidden max-w-[160px] truncate px-4 py-3 text-muted md:table-cell">
                  {p.details}
                </td>
                <td className="px-2 py-3 text-right">
                  <button
                    type="button"
                    data-testid="phone-row-menu"
                    aria-label="Row actions"
                    onClick={(e) => toggleMenu(e, p.id)}
                    className="focus-ring rounded-md p-1.5 text-muted hover:bg-paper hover:text-ink"
                  >
                    <MoreVertical size={16} />
                  </button>
                  {openMenuFor === p.id &&
                    menuPos &&
                    createPortal(
                      <>
                        <div
                          className="fixed inset-0 z-40"
                          onClick={closeMenu}
                        />
                        <div
                          style={{ top: menuPos.top, right: menuPos.right }}
                          className="fixed z-50 w-44 rounded-md border border-border bg-surface py-1 text-left shadow-lg"
                        >
                          <MenuItem
                            testId="phone-row-edit"
                            onClick={() => {
                              startEdit(p);
                              closeMenu();
                            }}
                          >
                            Edit
                          </MenuItem>
                          <MenuItem
                            testId="phone-row-delete"
                            danger
                            onClick={() => {
                              onRemove(p.id);
                              closeMenu();
                            }}
                          >
                            Delete
                          </MenuItem>
                          {!p.isPreferred && (
                            <MenuItem
                              testId="phone-row-set-preferred"
                              onClick={() => {
                                onSetPreferred(p.id);
                                closeMenu();
                              }}
                            >
                              Set Preferred
                            </MenuItem>
                          )}
                        </div>
                      </>,
                      document.body
                    )}
                </td>
              </tr>
            ))}
            {phones.length === 0 && <EmptyRow colSpan={6}>No telephone numbers added yet.</EmptyRow>}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function MenuItem({ children, onClick, danger, testId }) {
  return (
    <button
      type="button"
      data-testid={testId}
      onClick={onClick}
      className={`block w-full px-3 py-2 text-left text-sm hover:bg-paper ${
        danger ? "text-status-urgent" : "text-ink"
      }`}
    >
      {children}
    </button>
  );
}
