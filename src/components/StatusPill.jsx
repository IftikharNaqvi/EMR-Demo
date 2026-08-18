const STYLES = {
  stable: "bg-status-confirmedBg text-status-confirmed",
  confirmed: "bg-status-confirmedBg text-status-confirmed",
  pending: "bg-status-pendingBg text-status-pending",
  urgent: "bg-status-urgentBg text-status-urgent",
  cancelled: "bg-status-cancelledBg text-status-cancelled",
};

const LABELS = {
  stable: "Stable",
  confirmed: "Confirmed",
  pending: "Pending",
  urgent: "Needs review",
  cancelled: "Cancelled",
};

export default function StatusPill({ status }) {
  const style = STYLES[status] ?? STYLES.pending;
  const label = LABELS[status] ?? status;
  return (
    <span
      data-testid="status-pill"
      data-status={status}
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${style}`}
    >
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 rounded-full bg-current"
      />
      {label}
    </span>
  );
}
