# Automation map

This is the lifecycle summary. The detailed triggers, preconditions, retries, audit events and recovery paths are specified in [automation-specification.md](./automation-specification.md).

## Applicant lifecycle
1. Enquiry capture, validation, consent record, duplicate detection and acknowledgement.
2. Lead triage, missing-information follow-up and adviser response SLA.
3. Consultation booking, calendar event, reminders, cancellation/no-show handling and consultation notes.
4. Service selection, transparent scope/exclusions, versioned terms acceptance and quote approval where needed.
5. Paystack checkout initialisation on the server using the canonical service price.
6. Server-side webhook signature validation, transaction verification, amount/currency/reference matching and idempotent payment ledger update.
7. Case creation only after confirmed payment or an explicitly configured no-payment service.
8. Applicant onboarding, private document checklist, task assignment and progress milestones.
9. Official-source research with source URL, applicable intake and last-verified date.
10. Deadline reminders, overdue escalation, applicant updates and internal follow-up tasks.
11. Case completion, service summary, feedback and retention/deletion workflow.

## Admin control centre
Manage enquiries, cases, services, prices, terms, templates, checklists, country/institution knowledge, deadlines, appointments, staff roles, communications, payment reconciliation, refunds, disputes, reports, audit logs, failed jobs and data requests without editing code.

## Automation controls
Every workflow must expose enabled/paused status, last run, next run where scheduled, run history, retries, failure reason, alerting and manual recovery. Support a global pause for outbound email, payment activation and scheduled jobs.

## Human review gates
Academic eligibility, admission likelihood, scholarship likelihood, visa/immigration questions, conflicting official information, unusual applicant circumstances, complaints, refunds, payment mismatches, suspected fraud and privacy incidents require human review.

## Security and safeguards
- Applicants see only their own cases, files and applicant-visible messages.
- Staff access is role- and assignment-scoped; admin actions are audited.
- Paystack secrets remain server-side; browser callbacks never prove payment.
- No card credentials, passwords or one-time codes are collected.
- No fabricated eligibility scores, admission predictions or scholarship/visa guarantees.
- No unverified deadlines or stale country guidance presented as current.
- Every automation has idempotency, bounded retries, error logging and manual recovery.
- Consent for marketing and optional WhatsApp messages is explicit and revocable.

## Current implementation status
The workflow specifications are documented; Firebase, Paystack, email, scheduled jobs and the applicant/admin portals are not yet connected. Do not collect real applicant documents or accept live payments until the launch checklist passes.
