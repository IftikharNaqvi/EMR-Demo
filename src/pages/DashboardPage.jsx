import { Activity, ArrowRight, CalendarDays, ClipboardList, Clock3, Stethoscope, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { useAppointments } from "../context/AppointmentsContext";
import { usePatients } from "../context/PatientsContext";
import StatusPill from "../components/StatusPill";

function formatDate(date) {
  return new Intl.DateTimeFormat("en", { month: "short", day: "numeric" }).format(new Date(`${date}T00:00:00`));
}

export default function DashboardPage() {
  const { patients } = usePatients();
  const { appointments } = useAppointments();
  const activeAppointments = appointments.filter((appointment) => appointment.status !== "cancelled");
  const upcomingAppointments = [...activeAppointments]
    .sort((left, right) => `${left.date}${left.time}`.localeCompare(`${right.date}${right.time}`))
    .slice(0, 4);
  const patientsNeedingReview = patients.filter((patient) => patient.status === "urgent" || patient.caseCount > 0).slice(0, 4);
  const totalCases = patients.reduce((sum, patient) => sum + patient.caseCount, 0);
  const patientById = new Map(patients.map((patient) => [patient.id, patient]));

  const metrics = [
    { label: "Patient records", value: patients.length, detail: "Active care roster", icon: Users, iconClass: "bg-teal-50 text-teal-600" },
    { label: "Open cases", value: totalCases, detail: "Require follow-up", icon: ClipboardList, iconClass: "bg-amber-50 text-status-pending" },
    { label: "Scheduled visits", value: activeAppointments.length, detail: "Upcoming appointments", icon: CalendarDays, iconClass: "bg-sky-50 text-sky-600" },
    { label: "Needs review", value: patients.filter((patient) => patient.status === "urgent").length, detail: "Priority patients", icon: Activity, iconClass: "bg-rose-50 text-status-urgent" },
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-600">Care overview</p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-ink">Dashboard</h1>
          <p className="mt-1 text-sm text-muted">A focused view of current clinical coordination.</p>
        </div>
        <Link to="/appointments" className="focus-ring inline-flex items-center justify-center gap-2 rounded-md bg-teal-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-teal-600">
          <CalendarDays size={16} /> Manage appointments
        </Link>
      </div>

      <section aria-label="Practice overview" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map(({ label, value, detail, icon: Icon, iconClass }) => (
          <article key={label} className="rounded-xl border border-border bg-surface p-4 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-muted">{label}</p>
                <p className="mt-2 font-display text-3xl font-semibold text-ink">{value}</p>
                <p className="mt-1 text-xs text-muted">{detail}</p>
              </div>
              <span className={`flex h-10 w-10 items-center justify-center rounded-lg ${iconClass}`}><Icon size={19} /></span>
            </div>
          </article>
        ))}
      </section>

      <div className="grid gap-6 xl:grid-cols-[1.25fr_0.75fr]">
        <section className="overflow-hidden rounded-xl border border-border bg-surface shadow-sm">
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <div>
              <h2 className="font-display text-lg font-semibold text-ink">Upcoming schedule</h2>
              <p className="mt-0.5 text-xs text-muted">Next appointments across the practice</p>
            </div>
            <Link to="/appointments" className="focus-ring inline-flex items-center gap-1 text-sm font-medium text-teal-600 hover:text-teal-700">View all <ArrowRight size={15} /></Link>
          </div>
          {upcomingAppointments.length ? (
            <ul className="divide-y divide-border">
              {upcomingAppointments.map((appointment) => {
                const patient = patientById.get(appointment.patientId);
                return <li key={appointment.id} className="flex items-center gap-3 px-5 py-3.5">
                  <div className="w-14 shrink-0 rounded-md bg-paper px-2 py-1.5 text-center">
                    <p className="font-mono text-sm font-semibold text-ink">{appointment.time}</p>
                    <p className="text-[10px] text-muted">{formatDate(appointment.date)}</p>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-ink">{patient?.name ?? "Unknown patient"}</p>
                    <p className="truncate text-xs text-muted">{appointment.reason} · {appointment.provider}</p>
                  </div>
                  <StatusPill status={appointment.status} />
                </li>;
              })}
            </ul>
          ) : <EmptyState text="No upcoming appointments." />}
        </section>

        <section className="overflow-hidden rounded-xl border border-border bg-surface shadow-sm">
          <div className="border-b border-border px-5 py-4">
            <h2 className="font-display text-lg font-semibold text-ink">Care queue</h2>
            <p className="mt-0.5 text-xs text-muted">Patients with active cases or priority status</p>
          </div>
          {patientsNeedingReview.length ? (
            <ul className="divide-y divide-border">
              {patientsNeedingReview.map((patient) => (
                <li key={patient.id} className="flex items-center gap-3 px-5 py-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-teal-100 font-display text-xs font-semibold text-teal-700">{patient.name.split(" ").map((part) => part[0]).slice(0, 2).join("")}</div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-ink">{patient.name}</p>
                    <p className="text-xs text-muted">{patient.mrn} · {patient.caseCount} active case{patient.caseCount === 1 ? "" : "s"}</p>
                  </div>
                  <StatusPill status={patient.status} />
                </li>
              ))}
            </ul>
          ) : <EmptyState text="No patients currently need review." />}
        </section>
      </div>

      <section className="rounded-xl border border-border bg-surface p-5 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-lg font-semibold text-ink">Clinical activity</h2>
            <p className="mt-1 text-sm text-muted">{totalCases} cases are tracked across {patients.length} patient records.</p>
          </div>
          <Link to="/" className="focus-ring inline-flex items-center gap-2 self-start rounded-md border border-border px-3 py-2 text-sm font-medium text-ink hover:bg-paper sm:self-auto"><Stethoscope size={16} className="text-teal-600" /> Open patient records</Link>
        </div>
      </section>
    </div>
  );
}

function EmptyState({ text }) {
  return <div className="flex min-h-48 flex-col items-center justify-center gap-2 px-5 text-center"><Clock3 size={25} className="text-slate-300" /><p className="text-sm text-muted">{text}</p></div>;
}
