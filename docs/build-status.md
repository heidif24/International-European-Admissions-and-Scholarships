# Build status

## Implemented in code
- Public homepage, contact/enquiry form and knowledge journal with static starter guides.
- Firebase client/admin SDK integration, email/password authentication, email verification, server-side HttpOnly session cookies and admin email allowlist role claims.
- Protected admin workspace, lead inbox, case list, service catalogue management and applicant workspace.
- Private applicant file uploads (PDF/JPG/PNG, 15 MB limit), ownership metadata, short-lived signed downloads and delete flow.
- Admin article CMS with draft/publish/archive workflow and official HTTPS source + verification-date gate.
- Social content studio with editable drafts, copy-with-link, approval and manual published status.
- Rolling 21-post evergreen queue, idempotent queue top-up helper and daily Vercel Cron endpoint.
- Public enquiry intake with consent separation, honeypot, HMAC IP rate limiting and optional Resend transactional emails.
- Paystack NGN server-side checkout, raw-body HMAC webhook verification, independent transaction verification and idempotent payment/case activation.

## Configured in Vercel
- CRON_SECRET and RATE_LIMIT_SECRET are configured as encrypted environment variables for Preview, Production and Development.
- Vercel Cron schedule is declared in vercel.json.

## Still requires account-side configuration or implementation
- Firebase project web config, service account credentials, Auth Email/Password, Firestore, Storage and deployment of Firestore/Storage rules.
- Firestore TTL policy on rateLimits.expiresAt.
- ADMIN_EMAILS allowlist and administrator MFA enrollment before launch.
- Paystack merchant credentials, webhook setup, test/live verification, refunds and reconciliation UI.
- Resend API key and verified sender domain for transactional email.
- Applicant case task/checklist milestones, adviser updates and admin document review UI.
- Live official-source research/verification engine for current scholarships, tuition and deadlines. The current scheduled queue is evergreen educational content only.
- Social platform OAuth/API publishing and analytics. Current publishing is copy-and-paste/manual.
- Calendar booking, appointment reminders and full scheduled email workflows.
- Privacy policy, terms, cancellation/refund policy, data retention, export/deletion and jurisdictional legal review.
- Production domain, final brand decision and production deployment validation.

## Important
A successful preview build is not proof that Firebase, Paystack, Resend or Cron are operational. Provider integrations must be configured and tested with test accounts before accepting real applicants or payments.
