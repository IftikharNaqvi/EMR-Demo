# Meridian Manual Test Plan

## Purpose and scope

This plan defines manual validation for the Meridian electronic medical record (EMR) application before a release. It covers the primary user workflows below and their interactions; it excludes performance benchmarking, penetration testing, data migration, and third-party service certification.

| Area | Manual coverage |
| --- | --- |
| Patient records | Create, find, view, edit, and save demographic and clinical details; verify required fields, input validation, persistence, and protection against unintended changes. |
| Appointment scheduling | Create, view, reschedule, and cancel appointments; verify date/time validation, patient/provider selection, status changes, conflicts, and schedule visibility. |
| Case intake | Start and complete an intake; verify required questions, conditional fields, accurate capture of presenting information, save behavior, and review of the resulting case. |
| BMI calculation | Enter valid height and weight values; verify calculated BMI, units, rounding/display, updates after edits, and clear handling of missing, zero, negative, or non-numeric values. |

## Environments and test data

Test the release candidate in the staging environment using the production-like configuration and supported current versions of Chrome, Edge, and Firefox at desktop resolution. Perform a focused responsive pass at a common tablet/mobile viewport if the product supports it. Use dedicated synthetic patient, provider, appointment, and intake data only; never real patient information. Reset or uniquely label test records so results are repeatable and traceable.

## Test types and approach

Execute risk-based, scenario-driven manual testing. Cover happy paths, validation/error paths, boundary values, edits/cancellations, navigation/refresh behavior, and cross-feature data consistency (for example, a scheduled appointment remains associated with the correct patient). Conduct smoke testing after deployment, functional and regression testing for changed features, exploratory testing around form behavior and workflow handoffs, usability/accessibility spot checks (keyboard navigation, visible focus, labels, and understandable messages), and cross-browser checks. Record each case with preconditions, steps, expected and actual results, evidence, tester, build, and defect link.

## Key risks and mitigations

| Risk | Mitigation |
| --- | --- |
| Incorrect or exposed patient information | Use synthetic data; verify validation, accurate record matching, save behavior, and role/session behavior where available. |
| Scheduling errors or conflicts | Test time boundaries, overlapping appointments, reschedule/cancel flows, and patient/provider associations. |
| Incomplete or misleading intake data | Test required and conditional fields, abandonment/re-entry, and review of saved case details. |
| Clinically misleading BMI | Independently calculate representative BMI values, test units and rounding, and verify invalid input is rejected or clearly explained. |
| Regression from shared forms or data changes | Run smoke and targeted regression suites after fixes; retest all linked workflows. |

## Entry criteria

- A deployable release candidate is available in staging with known changes documented.
- Test accounts, synthetic data, supported browsers, and required permissions are available.
- Requirements or acceptance criteria and expected BMI formula/units are agreed.
- Blocking environment defects are resolved or explicitly accepted, and test cases are prepared.

## Exit criteria

- All planned in-scope cases have executed, with results recorded and required evidence attached.
- No open Severity 1 or Severity 2 defects remain; lower-severity defects are triaged, documented, and accepted by the release owner.
- Critical workflows (patient record save/retrieval, appointment creation and update, case intake completion, and BMI calculation) pass in the primary supported browser.
- Regression and retesting for resolved defects are complete, residual risks are communicated, and the test lead provides a release recommendation.
