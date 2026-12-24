# Public enquiry workflow

The website enquiry form validates required fields, separates response consent from marketing consent, rejects honeypot submissions and stores a lead in Firestore. A privacy-preserving HMAC of the request IP is used for a five-submissions-per-day rate limit; rate-limit records carry a 48-hour Firestore Timestamp expiry. Enable Firestore TTL on the expiresAt field in the rateLimits collection to delete them automatically. Configure RATE_LIMIT_SECRET before enabling the public form.

The form does not automatically send email yet. An administrator should review the lead and respond manually until a transactional email provider is selected and tested. Do not use this form to collect passport scans, bank statements, university passwords, OTPs or payment card data.
