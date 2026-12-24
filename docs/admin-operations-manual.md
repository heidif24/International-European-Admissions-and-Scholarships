# Admin operations manual

Status: target operating manual; dashboard controls will be implemented in phases.

## Daily control centre
At sign-in, review:
1. New enquiries awaiting response.
2. Payments pending verification or reconciliation.
3. Cases awaiting applicant documents or adviser action.
4. Deadlines in the next 7, 14 and 30 days.
5. Overdue tasks and inactive applicants.
6. Failed automations, undelivered email and webhook errors.
7. Complaints, refund requests, disputes and privacy requests.

## Manage services
Create a service with a clear deliverable, exclusions, price, currency, required information, expected turnaround range and versioned terms. Preview the applicant-facing page, test the checkout in test mode, then publish. When changing a price, preserve historical order prices and accepted terms.

## Manage leads and cases
Use the pipeline to assign an owner, set priority, add notes, request missing information, schedule a consultation and convert an enquiry to a case after the appropriate service/payment gate. Every status change records who changed it, when and why. Use internal notes for sensitive operational comments; never expose them to applicants by default.

## Manage templates and information
Only publish checklist templates and country/university information after review. Store official source URLs and last-checked dates. Assign review dates. Mark stale material as expired; do not silently keep presenting it as current. Use a reviewer for high-impact updates.

## Manage communication
Edit approved templates, preview variable substitution, test-send to an internal address and publish. Pause a faulty template immediately. Do not include passport scans, financial evidence or sensitive personal details in email. Keep marketing consent separate from transactional notices.

## Manage payments
Use the payments screen to reconcile a reference with Paystack. A payment becomes paid only after server-side verification of provider status, amount, currency and reference. Refund requests require a reason and approval; store the provider refund ID and final state. Investigate disputes promptly and preserve relevant records. Do not accept screenshots or applicant claims as proof of payment.

## Manage people and access
Create named staff accounts; assign the minimum role needed. Review access periodically and remove access immediately when a staff member leaves. Never share admin credentials. Enable MFA. Applicant support should never ask for university portal passwords or one-time passcodes.

## Manage automations
Every automation has an enable/disable switch, recent run history, last successful run, next scheduled run, failure count and retry/recovery controls. Pause a workflow if it sends incorrect messages or changes data unexpectedly. Fix the cause, test with a controlled record, then resume. Global emergency controls pause outbound email, payment activation or all scheduled jobs independently.

## Complaints, refunds and data requests
Record the request, identity verification, owner, response deadline, actions taken and closure. Escalate threats, suspected fraud, privacy incidents, legal demands and payment disputes. Never promise a refund until policy and provider outcome are confirmed.

## Weekly review
- Review conversion and revenue by service.
- Review case ageing and adviser workload.
- Check overdue applicant actions and response SLAs.
- Review payment reconciliation and refunds.
- Review automation failures and failed email.
- Review knowledge-base items due for revalidation.
- Review staff access and unusual audit events.

## Monthly review
- Export management reports with restricted access.
- Review pricing and service scope.
- Review data retention and deletion schedule.
- Review complaints, refunds, chargebacks and privacy requests.
- Test backup/restore and incident response.
- Review whether any workflow should be simplified, paused or improved.
