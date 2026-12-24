# Data model and access-control baseline

Status: proposed schema; not yet deployed to Firebase.

## Collections
- users/{uid}: identity profile, role reference, status, locale, timezone; role claims set only by trusted server.
- leads/{leadId}: enquiry data, source, consent/version, timestamps, duplicate review state.
- applicants/{uid}: applicant-owned profile and preferences.
- cases/{caseId}: applicantUid, assignedStaffUid, serviceId/version, stage, destination, intake, study level, milestones and timestamps.
- cases/{caseId}/tasks/{taskId}: owner, due date, priority, status, visibility and reminder schedule.
- cases/{caseId}/documents/{documentId}: storage path, metadata, version, review state and audit fields.
- cases/{caseId}/notes/{noteId}: author, visibility, content and timestamps.
- services/{serviceId}: public description, scope, exclusions, currency, price minor units, version, active state.
- orders/{orderId}: applicant, case, service snapshot, accepted terms, expected amount/currency and payment state.
- payments/{paymentId}: provider, reference, provider transaction ID, verified amount/currency/status and event references.
- paymentEvents/{eventId}: deduplication key, signature validation result, receivedAt, processedAt, processing state.
- knowledge/{articleId}: country/institution/programme/intake requirement, official source, checkedAt, reviewDueAt, reviewer and publication state.
- templates/{templateId}: checklist, task, email and milestone template versions.
- automationRuns/{runId}: trigger, entity, status, attempts, error class, correlation ID and timestamps.
- auditLogs/{logId}: actor, action, target, timestamp, reason, request/correlation ID and safe metadata.
- consentRecords/{recordId}: subject, purpose, wording version, granted/withdrawn state and timestamp.
- appointments/{appointmentId}: applicant, adviser, start/end, timezone, provider event ID and status.
- refunds/{refundId}, disputes/{disputeId}: approval and provider state history.

## Access model
Applicant: read/update allowed profile fields; read own cases and applicant-visible tasks/notes; upload files only into own case; read own payment/order records; no access to internal notes, other applicants, staff data, audit logs or admin settings.
Adviser: read/write assigned cases and related documents/tasks/notes; no payment secrets or role administration; access to unassigned cases only through explicit permission.
Operations manager: manage leads, cases, services, templates, communications and reports within assigned business scope.
Administrator: manage configuration and staff permissions; privileged actions audited and require step-up authentication.
System worker: narrow server-only permissions per workflow; no broad client credentials.

## Rules
- Deny by default.
- Never trust a client-supplied UID, role, price, payment status, storage path or assigned staff ID.
- Use server-side authorization for privileged mutations.
- Applicant data access is scoped by authenticated UID and case relationship.
- Keep internal notes separate from applicant-visible messages.
- Validate all fields and state transitions.
- Restrict file size/type and use private object storage.
- Do not put secrets or unnecessary sensitive data in Firestore documents.
- Audit all privileged reads/exports and mutations.
- Test rules with positive and negative cases before launch.

## Privacy lifecycle
Define purpose and lawful basis with qualified counsel; collect minimal data; publish retention periods; support access/correction/export/deletion workflows; suspend deletion only where a documented legal hold applies; securely remove storage objects and derived copies; maintain deletion evidence without retaining unnecessary content.
