# Build status

## Implemented in code
- Public homepage, enquiry form and knowledge journal with starter guides.
- Firebase client/admin SDK integration, verified email/password sign-in, server-side HttpOnly session cookies and allowlisted administrator role claims.
- Protected admin workspace, lead inbox, case list, service catalogue and applicant workspace.
- Private applicant document uploads (PDF/JPG/PNG, 15 MB), owner metadata, short-lived signed downloads and deletion.
- Admin article CMS with draft/publish/archive workflow and official HTTPS source + verification-date gate.
- Social content studio with editable drafts, copy-with-link, approval and manual published status.
- Rolling 21-post evergreen queue, locked/idempotent queue top-up and daily Vercel Cron endpoint.
- Public enquiry intake with consent separation, honeypot, HMAC IP rate limiting and optional Resend transactional email.
- Paystack NGN checkout, raw-body HMAC webhook verification, independent transaction verification and idempotent payment/case activation.

## Security and build validation
- Next.js 16.5.3, Firebase 13.5.1, Firebase Admin 14.7.0 and Node 24 LTS.
- Firebase Admin's jwks-rsa dependency is pinned to 3.2.0 to avoid a CommonJS/ESM runtime loading failure; this override was tested in the production build.
- ESLint and Next.js production build pass in an isolated build environment.
- npm audit reports zero vulnerabilities.
- CRON_SECRET and RATE_LIMIT_SECRET are configured as encrypted Vercel environment variables for Preview, Production and Development.
- Vercel Cron schedule is declared in vercel.json.

## Still requires account-side configuration or implementation
- Firebase project web config and service-account credentials, Auth Email/Password, Firestore, Storage and deployment of Firestore/Storage rules.
- Firestore TTL policy on rateLimits.expiresAt.
- ADMIN_EMAILS allowlist and administrator MFA enrollment before launch.
- Paystack merchant credentials, webhook setup, test/live verification, refunds and reconciliation UI.
- Resend API key and verified sender domain for transactional email.
- Full case task/checklist milestones, adviser updates and admin document-review UI.
- Live official-source research/verification engine for current scholarships, tuition and deadlines. The current scheduled queue is evergreen educational content only.
- Social platform OAuth/API publishing and analytics. Current publishing is copy-and-paste/manual.
- Calendar booking, appointment reminders and full scheduled email workflows.
- Privacy policy, terms, cancellation/refund policy, data retention, export/deletion and jurisdictional legal review.
- Final brand decision, production domain and production deployment validation.

A successful preview build is not proof that Firebase, Paystack, Resend or Cron are operational. Provider integrations must be configured and tested with test accounts before accepting real applicants or payments.
