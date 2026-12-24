# Launch readiness checklist

## Public website
- [x] Responsive layout and typography system across public, applicant and admin surfaces.
- [x] Browser layout scan at 1440, 1024, 768, 390 and 320 px across homepage, contact, sign-in, insights and article pages: 25 checks, no horizontal document overflow or browser console errors.
- [ ] Authenticated admin/applicant visual and workflow smoke test after Firebase is configured.
- [x] Homepage and public insights journal.
- [x] Public enquiry form with required response consent.
- [x] Enquiry spam honeypot and per-IP daily rate limiting.
- [ ] Publish privacy notice, terms of service and cookie/analytics notice.
- [ ] Confirm final brand name, domain, contact details and support process.

## Firebase
- [x] Firebase client and Admin SDK wiring.
- [x] Email/password sign-in and email verification.
- [x] Server-side session cookies and allowlisted admin role claims.
- [x] Firestore and Storage rules authored.
- [ ] Configure Firebase web app and service account in Vercel.
- [ ] Enable Email/Password sign-in and enroll admin MFA.
- [ ] Deploy rules and test with Firebase Emulator Suite.
- [ ] Enable TTL for rateLimits.expiresAt.
- [ ] Test owner-only file access, admin access, revocation and signed URL expiry.

## Admin and applicant workflows
- [x] Admin dashboard, lead inbox, service catalogue and case list.
- [x] Applicant portal and service checkout UI.
- [x] Private document upload, download and delete endpoints.
- [x] Article CMS with source and verification-date publishing gate.
- [ ] Full case checklist/task assignment, adviser updates and applicant milestone tracking.
- [ ] Admin review of applicant files, privacy requests and complaints.

## Social and content
- [x] Admin social content studio and copy-with-website-link.
- [x] Daily three-slot schedule and 21-post rolling queue.
- [x] Daily cron queue top-up endpoint and Vercel schedule.
- [x] Draft editing, approval and manual published status.
- [ ] Configure and test CRON_SECRET after redeploy.
- [ ] Build official-source research inbox and live opportunity verification.
- [ ] Connect social platform publishing APIs and analytics if desired.
- [ ] Verify every time-sensitive claim and show source/review dates publicly.

## Payments
- [x] Paystack server-side initialisation.
- [x] Raw-body webhook signature validation and independent transaction verification.
- [x] Amount/currency/reference matching and idempotent activation.
- [ ] Configure Paystack test keys and webhook URL.
- [ ] Test success, failed, duplicate, invalid signature, mismatched amount and timeout cases.
- [ ] Confirm merchant settlement and international card capabilities.
- [ ] Implement refund/dispute and reconciliation controls before live launch.

## Email and calendar
- [x] Resend transactional email adapter and delivery logging.
- [ ] Configure Resend key and verified sending domain.
- [ ] Test applicant acknowledgement and admin notification.
- [ ] Calendar booking, availability, reminders and cancellation workflow.

## Security and operations
- [x] Secrets are server-only; no card details, passwords or OTPs are collected.
- [x] Admin APIs use role claims and session-cookie verification.
- [x] Audit records for content, leads and services.
- [x] Dependency audit: npm audit reports zero vulnerabilities after patched dependency updates.
- [ ] Automated unit/integration tests and full end-to-end browser tests (build and lint checks pass; provider workflows still need integration tests).
- [ ] Backup/restore drill, incident response, data export/deletion and retention schedule.
- [ ] Independent security review before live applicant data or payments.

Do not go live with real applicant documents or live payments until all unchecked launch-critical items have passed.
