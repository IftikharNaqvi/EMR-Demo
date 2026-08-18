# Meridian — Care Coordination Demo

A small clinical-workflow app built to demonstrate frontend development and
QA/test-automation skills together: patient records, appointment booking,
and status tracking, modeled loosely on real EMR UI patterns from three
generations of production healthcare software (Angular/Bootstrap → Angular
Material → React).

This is an **original, from-scratch demo app** — not derived from or
containing any employer codebase — built specifically as a portfolio and
test-automation practice project.

## Stack

- React 19 + Vite
- React Router for navigation
- Tailwind CSS for styling
- Local mock data + React Context for state (no backend — deterministic
  and easy to test against)

## Structure

```
src/
  data/          mock patients + appointments
  context/       AppointmentsContext — booking logic, conflict detection
  components/    Layout, Sidebar, StatusPill (shared UI)
  pages/         PatientsPage, AppointmentsPage
```

## What there is to test

This app was deliberately built with a few real logic paths worth covering
in a Playwright suite, not just static UI:

- **Patient search** — filters by name or MRN, including the empty-state
  message.
- **Patient row actions** — View opens a read-only detail panel (phones,
  relation, identity); Edit opens the same full-screen form pre-filled;
  Create case increments a per-patient case count.
- **Patient registration form (Add)** — full-screen, four tabs:
  - *Basic Information* — name/age/sex required; a red dot appears on any
    tab with a validation error, and Save jumps to the first invalid tab.
  - *Telephone Numbers* — add/remove numbers, and a **"make preferred"**
    toggle that enforces exactly one default number at a time. At least
    one number is required.
  - *Relation* — optional companion details.
  - *Identity* — optional CNIC / SSN fields.
- **A newly added patient immediately appears** in the Appointments
  booking dropdown — good cross-page regression coverage.
- **Appointment booking form** — required-field validation, and a
  **double-booking conflict check**: booking the same provider at the same
  date/time twice should surface an error, not silently succeed.
- **Cancel appointment** — status changes to "Cancelled" and the cancel
  action disappears.
- **Navigation** — active nav state between Patients and Appointments.

Interactive elements carry stable `data-testid` attributes for exactly
this reason — locators shouldn't depend on CSS classes or text content
that's likely to change.

## Running it

```bash
npm install
npm run dev
```

## Suggested next step

Add a `tests/` directory with a Playwright + TypeScript suite (Page Object
Model) covering the flows above, plus a GitHub Actions workflow to run
them on push. That combination — a real app you built, plus a real test
suite you wrote for it — is the point of this project.
