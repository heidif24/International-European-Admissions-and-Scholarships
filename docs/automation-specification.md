# Automation specification

Version: 1.0
Status: design baseline; workflows are not yet implemented.

## 1. Operating model

The platform is a case-management system for an independent education consultancy. Automations may organise information, create tasks, send approved communications and surface exceptions. They must not make admissions, scholarship, visa, immigration, legal, academic-equivalence or financial-eligibility decisions.

Every automation must have: a unique key; trigger; preconditions; actions; retry policy; idempotency key; audit event; failure alert; owner; editable enable/disable setting; and a manual recovery path. All times are stored in UTC and displayed in the applicant's selected time zone. All deadlines carry an official source URL, source owner and last-verified date.

## 2. Lead and enquiry workflow

Trigger: public enquiry submitted.
1. Validate required fields, email format, consent state and anti-spam checks.
2. Create a lead with immutable createdAt, source, campaign, consent text/version and consent timestamp.
3. Detect likely duplicate by normalized email and phone; never silently merge records.
4. Send an acknowledgement only if the applicant opted into the relevant communication.
5. Create an admin task with configurable response SLA.
6. Notify the admin dashboard; optionally send an internal email.
7. Route incomplete, suspicious or high-risk enquiries to manual review.
8. On contact, record contact attempt, channel, timestamp, owner and outcome.
Failure: preserve the enquiry, show an error reference, alert admin and provide a safe retry; do not silently discard.

## 3. Qualification and consultation workflow

Collect only information needed to scope the service: intended study level, subject, destinations, intake, academic history summary, language-test status, budget range and support requested. Mark self-reported data as unverified.
- Generate a structured intake summary, not an eligibility score.
- If details are missing, create a follow-up task and send an approved request.
- Offer only adviser-configured appointment slots.
- On booking: create calendar event, send confirmation and configurable reminders (for example 24 hours and 1 hour).
- On cancellation/no-show: update status and create a follow-up task.
- Adviser records consultation notes with restricted access and an applicant-visible summary where appropriate.

## 4. Service catalogue, proposal and consent

Each service is an admin-managed product with title, description, scope, exclusions, fixed or quote-based price, currency, tax treatment (if applicable), estimated turnaround range, required inputs, refund/cancellation terms and version.
- Admin can publish, unpublish, archive and reorder services.
- Applicant sees current terms before payment.
- Record the exact service and terms version accepted, timestamp and user identity.
- Quote-based work requires adviser approval before invoice creation.
- Never represent service fees as university, visa, embassy or scholarship fees.
- Do not imply that payment buys an admission, scholarship or visa outcome.

## 5. Paystack payment workflow

Initial intended account currency: NGN, configurable only after merchant-account capability is confirmed.
1. Server loads the active service price from Firestore; client-submitted price is ignored.
2. Server creates a pending order and unique payment reference, tied to applicant, service and terms version.
3. Server initializes Paystack transaction using secret key stored only in server-side secret storage.
4. Store reference, expected amount in minor units, currency, order ID and initialization timestamp.
5. Redirect applicant to hosted Paystack checkout.
6. Treat browser return as informational only; show pending until server verification.
7. Verify webhook signature against raw request body using the active signing secret. Support Paystack's currently documented signature format and any required migration compatibility; never trust an unsigned payload.
8. Deduplicate events by provider event identity/reference and process idempotently.
9. Verify transaction with Paystack server-to-server; require successful status, exact amount, exact currency, matching reference and expected customer/order metadata.
10. Only then mark payment paid, append immutable ledger entry, issue receipt and activate the purchased service/case.
11. Failed, abandoned, pending, reversed, refunded, disputed and mismatched transactions have distinct states.
12. If webhook delivery fails, retry safely; provide admin reconciliation against Paystack transaction verification.
13. Never store card numbers, CVV, PIN, OTP or bank credentials.
14. Refund requests are reviewed by an authorised admin, with reason, amount, approval record and provider result. No automatic refunds without a separately approved policy.
15. Chargebacks/disputes create urgent admin tasks and preserve evidence.
16. Payment state transitions and adjustments are audit logged; staff cannot manually mark a payment paid without verification evidence.

## 6. Case creation and lifecycle

On confirmed payment, create or attach a case according to service policy. Generate a human-readable case number and internal immutable ID. Assign owner using configurable rules; if no rule applies, place in unassigned queue and alert admin.
Suggested states: enquiry; awaiting consultation; proposal sent; awaiting payment; onboarding; information required; research in progress; shortlist review; document preparation; ready for applicant review; applicant action required; submitted by applicant; awaiting institution; decision received; follow-up; completed; cancelled; on hold.
- State changes require valid transitions and are audit logged.
- Each case has a service scope, owner, applicant, destination(s), study level, subject, intake, universities/programmes, milestones, tasks, documents, communications, payments and notes.
- Applicant-facing status must not imply that the consultancy submitted or controls an application unless the record explicitly confirms the action and authority.

## 7. Document workflow

- Generate checklist from versioned templates selected by adviser/admin.
- Every checklist item includes purpose, accepted formats, whether required/optional, who supplies it, due date, official source, source checked date and instructions.
- Upload to private storage using short-lived access; validate file type, size and malware scanning before availability to staff.
- Store metadata and storage object path separately; never expose public object URLs.
- Applicant sees only their own case files; adviser sees assigned cases; administrator access is logged.
- Record uploadedAt, uploader, file version, review status, reviewer, review date and feedback.
- Review states: received; unreadable; incomplete; needs correction; accepted for consultancy review; superseded.
- Do not alter official documents or fabricate content. Any editing assistance must preserve applicant responsibility and original-file history.
- Notify applicant when a file is missing, unreadable or needs correction.
- Deletion and retention follow approved policy and legal holds.

## 8. Research and official-source workflow

Maintain a knowledge base of country, institution, programme and intake requirements. Each record stores: issuing body, official title, official URL, country, institution/programme, applicable intake, requirement text/summary, source checked date, next review date, author, reviewer, status and superseded version.
- Admin can mark content draft, reviewed, published, expired or withdrawn.
- Reminders are created before next review date.
- Expired or stale information is flagged and must not be shown as current without warning.
- Conflicting or ambiguous information is escalated to a human.
- Clearly label official requirements versus consultancy explanation.
- Link applicants to the institution/authority's own application and payment portals.

## 9. Tasks, deadlines and reminders

Tasks support owner, case, title, description, dueAt, priority, status, visibility, reminder schedule, recurrence, dependencies and completion evidence.
- Configurable reminders before due date and after overdue.
- Applicant reminders are sent only for applicant-visible tasks.
- Internal tasks can alert the assigned adviser and admin.
- Quiet hours and user communication preferences are respected.
- Prevent duplicate reminders with idempotency keys.
- Rescheduling requires reason and audit event.
- Time-sensitive official deadlines require source URL and last-verified timestamp.
- No automatic deadline inference from vague dates; timezone and exact cutoff are explicit.

## 10. Communication centre

Support email first; add WhatsApp Business only after provider approval and explicit opt-in. Maintain templates with version, language, purpose, variables, approval status and preview.
- Event-driven messages: enquiry receipt, consultation confirmation, payment receipt, onboarding, missing information, document feedback, upcoming deadline, overdue task, status update, completion and feedback request.
- Preview and test-send before publication.
- Separate transactional messages from marketing.
- Respect unsubscribe/consent preferences for marketing.
- Record provider message ID, delivery state, retries and failure reason.
- Admin can pause a template or all outbound messages globally.
- No sensitive document content in email subject/body; use authenticated portal links.

## 11. Admin dashboard and self-service controls

Admin must be able to manage without code:
- Brand settings, contact details, legal pages and public content.
- Service catalogue, fees, currencies, terms and availability.
- Lead pipeline, case assignment, status and priority.
- Applicant accounts and access recovery procedures.
- Checklist templates, task templates, milestone templates and country/institution knowledge.
- Email templates, reminders, response SLAs and automation toggles.
- Calendar availability and appointment rules.
- Payment reconciliation, invoices, receipts, refund requests and disputes.
- Staff roles, permissions and case assignment.
- Reports, exports, retention and data-subject requests.
- Audit log, failed jobs, webhook events and retry queue.
- Feature flags, maintenance mode and emergency communication pause.

Dangerous actions (delete applicant, export sensitive files, change payment status, refund, alter access roles, bulk message) require confirmation, reason and audit trail; selected actions require re-authentication or second approval.

## 12. Reporting

Dashboard metrics: enquiries by source; enquiry-to-consultation; consultation-to-paid conversion; revenue by service and period; refunds/disputes; active cases by stage; workload by adviser; upcoming/overdue tasks; average response time; case ageing; email delivery failures; automation failure rate; source freshness.
Reports must state date range, currency and whether values are gross, fees, refunds or net. Export access is role-restricted and logged.

## 13. Exception and recovery handling

A central automation run log records job key, entity, trigger, started/finished time, outcome, attempt count, error class, next retry and correlation ID.
- Retry transient network/provider errors with bounded exponential backoff and jitter.
- Do not retry permanent validation/permission failures blindly.
- Dead-letter failed jobs after configured attempts and alert admin.
- Provide manual retry, cancel and resolve actions with audit logging.
- Use idempotency for payments, case creation, emails and reminders.
- Daily health check surfaces stuck pending payments, overdue jobs, failed emails, stale sources and unassigned cases.

## 14. Security, privacy and governance

- Firebase Authentication with verified email; MFA for admin/staff.
- Firestore rules deny by default and scope applicant access to their own records.
- Admin privileges assigned through trusted server-side claims, never client-editable profile fields.
- Storage rules mirror case access; private buckets/objects only.
- Validate all input server-side; rate-limit public forms and authentication endpoints.
- Protect against CSRF, XSS, injection, insecure direct object references and mass assignment.
- Keep secrets in server environment/secret manager; rotate and never commit them.
- Minimise data collection; separate optional marketing consent from service processing.
- Publish privacy notice, terms, refund policy, retention schedule and complaint channel.
- Provide processes for access, correction, export and deletion requests.
- Maintain breach/incident response checklist and access audit trail.
- Obtain qualified Nigerian and Dutch/EU privacy/consumer/legal review before launch.

## 15. Automation acceptance criteria

A workflow is not complete until its happy path, duplicate event, invalid input, provider timeout, permission denial, retry, manual recovery, audit event and notification outcome are tested. Admin must be able to see its status and pause it without editing code. A workflow that cannot be safely paused, audited or recovered is not production-ready.
