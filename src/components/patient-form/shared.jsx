export const inputClass =
  "focus-ring w-full rounded-md border border-border bg-surface px-3 py-2 text-sm text-ink placeholder:text-muted disabled:bg-paper disabled:text-muted";

export function Field({ label, required, error, children, className = "" }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-xs font-medium text-muted">
        {label}
        {required && <span className="text-status-urgent"> *</span>}
      </span>
      {children}
      {error && (
        <span role="alert" className="mt-1 block text-xs text-status-urgent">
          {error}
        </span>
      )}
    </label>
  );
}

export function EmptyRow({ colSpan, children }) {
  return (
    <tr>
      <td colSpan={colSpan} className="px-4 py-6 text-center text-sm text-muted">
        {children}
      </td>
    </tr>
  );
}

export function AddResetButtons({ onAdd, onReset, addLabel = "Add", testPrefix }) {
  return (
    <div className="flex gap-2">
      <button
        type="button"
        data-testid={`${testPrefix}-submit`}
        onClick={onAdd}
        className="focus-ring rounded-md bg-ink px-4 py-2 text-sm font-medium text-white hover:bg-ink/90"
      >
        {addLabel}
      </button>
      <button
        type="button"
        data-testid={`${testPrefix}-reset`}
        onClick={onReset}
        className="focus-ring rounded-md bg-status-urgent px-4 py-2 text-sm font-medium text-white hover:opacity-90"
      >
        Reset
      </button>
    </div>
  );
}
