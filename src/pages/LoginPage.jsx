import { useState } from "react";
import { LockKeyhole, UserRound } from "lucide-react";

const DEMO_USERNAME = "admin";
const DEMO_PASSWORD = "meridian123";

export default function LoginPage({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (username === DEMO_USERNAME && password === DEMO_PASSWORD) {
      setError("");
      onLogin();
      return;
    }

    setError("The username or password is incorrect.");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-paper px-4 py-10">
      <section className="w-full max-w-md rounded-xl border border-border bg-surface p-6 shadow-sm sm:p-8">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-teal-500 font-display text-lg font-semibold text-white">
            M
          </div>
          <h1 className="font-display text-2xl font-semibold text-ink">Welcome to Meridian</h1>
          <p className="mt-2 text-sm text-muted">Sign in to access care coordination.</p>
        </div>

        <div className="mb-6 rounded-lg border border-teal-100 bg-teal-50 px-4 py-3 text-sm text-teal-700">
          <p className="font-medium">Demo credentials</p>
          <p className="mt-1 font-mono text-xs">Username: admin &nbsp; Password: meridian123</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-ink">Username</span>
            <div className="relative">
              <UserRound aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                autoComplete="username"
                autoFocus
                className="focus-ring w-full rounded-md border border-border bg-surface py-2.5 pl-10 pr-3 text-sm text-ink placeholder:text-muted"
                onChange={(event) => setUsername(event.target.value)}
                placeholder="Enter your username"
                required
                value={username}
              />
            </div>
          </label>

          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-ink">Password</span>
            <div className="relative">
              <LockKeyhole aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                autoComplete="current-password"
                className="focus-ring w-full rounded-md border border-border bg-surface py-2.5 pl-10 pr-3 text-sm text-ink placeholder:text-muted"
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
                required
                type="password"
                value={password}
              />
            </div>
          </label>

          {error && <p className="text-sm text-status-urgent" role="alert">{error}</p>}

          <button className="focus-ring w-full rounded-md bg-teal-500 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal-600" type="submit">
            Sign in
          </button>
        </form>

        <p className="mt-7 text-center font-mono text-[11px] text-muted">Portfolio build — not for clinical use.</p>
      </section>
    </main>
  );
}
