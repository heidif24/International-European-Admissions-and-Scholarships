# Transactional email

Transactional acknowledgement and admin notification use Resend. Configure RESEND_API_KEY and EMAIL_FROM in Vercel; the sending domain must be verified with Resend. ADMIN_EMAILS supplies the first notification recipient. Email is sent only for enquiry-response and operational notifications, not marketing. Marketing consent remains a separate field and is not collected by the enquiry form.

Delivery attempts are logged in the communications collection. If Resend is not configured, enquiries are still saved and appear in the admin inbox; the email log records not_configured. Email failure does not discard the enquiry.
