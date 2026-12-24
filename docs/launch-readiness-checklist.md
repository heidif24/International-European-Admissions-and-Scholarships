# Launch-readiness checklist

No live applicant documents or payments until all critical items pass.

## Product and operations
- [ ] Final brand, legal business identity, contact channels and domain approved.
- [ ] Published service catalogue, pricing, exclusions, turnaround estimates and versioned terms.
- [ ] Independent-consultancy disclaimer on website, checkout, proposal and applicant portal.
- [ ] Complaint, cancellation, refund and escalation policies reviewed.
- [ ] Human adviser coverage and response SLA defined.
- [ ] Official-source review process and country content owner assigned.

## Firebase and security
- [ ] Separate development, staging and production Firebase projects.
- [ ] Authentication, verified email and admin MFA.
- [ ] Firestore rules deny by default and tested for cross-applicant access.
- [ ] Storage rules and private file delivery tested.
- [ ] Server-side role claims and authorization verified.
- [ ] Rate limits, abuse prevention, validation and security headers.
- [ ] Secret manager/environment variables configured; no secrets in Git.
- [ ] Backups, restore drill, audit logs and incident response tested.
- [ ] Retention, deletion, export and correction procedures tested.

## Payments
- [ ] Paystack merchant account approved for the business.
- [ ] Currency and payment channels confirmed in account.
- [ ] Test-mode initialize, checkout, webhook signature and server verification pass.
- [ ] Amount, currency, reference and order matching enforced.
- [ ] Duplicate webhook and callback cannot duplicate activation or receipts.
- [ ] Failed, pending, reversed, refund, dispute and mismatch paths tested.
- [ ] Reconciliation and manual recovery available.
- [ ] Live webhook configured separately and low-value live test completed.

## Automations and communications
- [ ] Every workflow has trigger, preconditions, idempotency, retry, audit and manual recovery.
- [ ] All emails previewed and test-sent.
- [ ] Marketing consent and unsubscribe tested.
- [ ] Quiet hours, timezone and deadline logic tested.
- [ ] Failed email/webhook/job alerting tested.
- [ ] Emergency pause controls tested.

## Applicant experience
- [ ] Enquiry, onboarding, portal, checklist, upload and progress flows tested on mobile.
- [ ] Applicant cannot see another applicant's records or internal notes.
- [ ] Applicant can correct profile information and request data export/deletion.
- [ ] Accessibility and keyboard navigation reviewed.
- [ ] Terms and disclaimers visible before payment.

## Legal and launch
- [ ] Nigerian business, tax, consumer and data obligations reviewed by qualified professionals.
- [ ] Dutch/EU privacy and cross-border processing obligations reviewed where applicable.
- [ ] Immigration-advice boundary reviewed; no unlicensed regulated advice.
- [ ] Data processing agreements and vendor settings reviewed.
- [ ] Production monitoring, incident contacts and rollback plan ready.
