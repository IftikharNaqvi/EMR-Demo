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
  data/                 mock patients + appointments
  context/               PatientsContext, AppointmentsContext — state + logic
  components/
    Layout.jsx            sidebar + shell
    StatusPill.jsx         status badge
    patient-form/          the patient registration/edit dialog, split by tab:
      PatientFormDialog.jsx  tab shell, validation, save
      BasicTab.jsx
      PhonesTab.jsx           add/edit/delete + kebab menu, set-preferred
      RelationsTab.jsx        add/edit/delete, inline icon actions
      IdentitiesTab.jsx       add/edit/delete, inline icon actions
      shared.jsx              Field, AddResetButtons, EmptyRow
  pages/                 PatientsPage, AppointmentsPage
```

## What there is to test

This app was deliberately built with a few real logic paths worth covering
in a Playwright suite, not just static UI:

- **Patient search** — filters by name or MRN, including the empty-state
  message.
- **Patient row actions** — View opens a read-only detail panel; Edit opens
  the same dialog pre-filled; Create case increments a per-patient case
  count (shown next to the patient's name once > 0).
- **Patient registration dialog (Add / Edit)** — opens as a modal dialog
  (not a page navigation), four tabs:
  - *Basic Information* — name/age/sex required; a red dot appears on any
    tab with a validation error, and Save jumps to the first invalid tab.
  - *Telephone Numbers* — each entry has Country, Contact Number, Usage,
    Effective From/To, Preferred, and Details. Add/Edit/Delete plus a
    **Set Preferred** action live in a per-row kebab (⋮) menu that enforces
    exactly one preferred number at a time. At least one number is
    required to save. The menu is rendered as a fixed-position portal, not
    absolutely positioned inside the scroll area — worth knowing before you
    write a locator for it, since it renders at the end of `<body>`, not
    nested under the row.
  - *Relation* — a repeatable list (relation type, name, email, contact
    number) with inline edit/delete icon buttons per row.
  - *Identity* — a repeatable list of identity records (type + value, e.g.
    CNIC / SSN / Passport) with the same inline edit/delete pattern.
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
