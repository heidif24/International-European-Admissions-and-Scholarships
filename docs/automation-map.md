# Automation map

## Operating principle
Automate repeatable administration; keep judgement, advice and applicant-specific decisions with a human adviser. Every automated message must be accurate, traceable and easy to correct.

## Applicant lifecycle
1. Lead capture: create a lead from the enquiry form; validate contact details; record consent, source and timestamp.
2. Acknowledgement: send confirmation, response expectations and service-boundary notice.
3. Triage: organise by study level, destination, intake, budget and requested support. Flag missing information for human review; do not automatically decide eligibility.
4. Consultation: offer adviser-approved slots; send confirmation and reminders.
5. Service proposal: show scope, fee, exclusions and terms; require acceptance before payment.
6. Payment: activate work only after a signed, server-verified payment webhook. Never trust a browser redirect as proof.
7. Case creation: create a case ID, assign an adviser, create tasks and send onboarding instructions.
8. Document checklist: generate from an adviser-maintained destination/programme template; include official source and last-checked date.
9. Progress: applicant and adviser update task states; log who changed what and when.
10. Deadlines: send configurable reminders; overdue tasks create internal follow-up work.
11. Milestones: record university, programme, intake, official application link, submission date and applicant-provided reference.
12. Closure: provide case summary, next steps, feedback request and retention/deletion schedule.

## Internal alerts
New enquiry; payment received or failed; missing/unreadable document; approaching/overdue deadline; inactive applicant; stale official source; complaint/refund request; suspected fraud; privacy request.

## Roles
Applicant: own profile, case and files. Adviser: assigned cases and approved templates. Administrator: team, billing, access controls and audit records. System accounts: narrow permissions only.

## Audit events
Lead created; consent recorded/withdrawn; terms accepted; payment state changed; file uploaded/downloaded/deleted; case assigned; checklist edited; deadline changed; email sent; adviser note created; access changed; data export/deletion requested.

## Planned integrations
Firebase Authentication + Firestore for identity and case data; Firebase Storage for private files; transactional email provider to be selected; Nigeria-friendly payment gateway to be selected after currency and settlement review; calendar integration after adviser availability is defined; WhatsApp business integration only with explicit opt-in.

## Safeguards
No fabricated eligibility scores, admission likelihoods or scholarship probabilities. No automated visa predictions. No unverified deadlines. No activation from client-side payment success. No automatic case rejection. Every automated message identifies the consultancy and provides a route to a human adviser.
