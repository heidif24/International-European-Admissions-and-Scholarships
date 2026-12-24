# Paystack integration

The first implementation adds server-side checkout initialisation and a signed webhook endpoint. It is deliberately NGN-only until merchant account capabilities and settlement are confirmed.

## Service catalogue contract
An administrator-created Firestore services/{serviceId} record must include name, active=true, currency=NGN, priceMinor (integer kobo) and createsCase (boolean). Only active NGN services with a valid amount can be checked out. Client-submitted prices are never trusted.

## Flow
1. Signed-in applicant requests checkout for a service ID.
2. Server reads canonical service and initialises Paystack with amount in kobo.
3. Server stores a pending payment record and returns hosted checkout URL.
4. Paystack calls /api/payments/paystack-webhook.
5. Server verifies HMAC SHA-512 over the exact raw request body using x-paystack-signature.
6. Server independently calls Paystack transaction verification and matches reference, status, amount and currency.
7. Only then does it mark payment successful and create a case when service is configured to create one. Processing is idempotent.

## Required variables
PAYSTACK_SECRET_KEY (server-only), APP_URL, PAYSTACK_CURRENCY=NGN. Configure webhook URL as https://YOUR_DOMAIN/api/payments/paystack-webhook. Never put secret keys in browser code or commit them.

## Before live payments
- Confirm merchant KYC, supported settlement currency, bank settlement and international-card capabilities in Paystack dashboard.
- Test success, failure, abandoned checkout, invalid signature, mismatched amount/currency, duplicate webhook, provider timeout, refund and dispute.
- Create and test service catalogue records and published terms/refund policy.
- Add reconciliation and refund controls to the admin dashboard.
- Never use a redirect, screenshot or client callback as payment proof.
