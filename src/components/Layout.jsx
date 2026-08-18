import { NavLink, Outlet } from "react-router-dom";

const NAV_ITEMS = [
  { to: "/", label: "Patients", end: true },
  { to: "/appointments", label: "Appointments" },
];

export default function Layout() {
  return (
    <div className="flex min-h-screen bg-paper">
      <aside className="hidden w-60 flex-shrink-0 border-r border-border bg-surface sm:flex sm:flex-col">
        <div className="flex items-center gap-2 px-6 py-6">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-teal-500 font-display text-sm font-semibold text-white">
            M
          </div>
          <div>
            <p className="font-display text-sm font-semibold leading-tight text-ink">
              Meridian
            </p>
            <p className="text-[11px] leading-tight text-muted">
              Care coordination
            </p>
          </div>
        </div>

        <nav className="flex flex-col gap-1 px-3">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              data-testid={`nav-${item.label.toLowerCase()}`}
              className={({ isActive }) =>
                `focus-ring rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "border-l-2 border-teal-500 bg-teal-50 pl-[10px] text-teal-700"
                    : "border-l-2 border-transparent text-muted hover:bg-teal-50/60 hover:text-ink"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto px-6 py-6">
          <p className="font-mono text-[11px] leading-relaxed text-muted">
            v0.1.0-demo
            <br />
            Portfolio build — not for clinical use.
          </p>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-border bg-surface px-4 py-4 sm:px-8">
          <div className="flex items-center gap-2 sm:hidden">
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-teal-500 font-display text-xs font-semibold text-white">
              M
            </div>
            <p className="font-display text-sm font-semibold text-ink">
              Meridian
            </p>
          </div>
          <div className="hidden sm:block" />
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-100 font-mono text-xs font-medium text-teal-700">
              FH
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 py-6 sm:px-8 sm:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
