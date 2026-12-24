# Paystack integration plan

Status: selected provider; integration not yet implemented.

## Account and currency
- Start with NGN pricing for the initial Nigeria-focused service catalogue, subject to the merchant account's approved capabilities.
- Keep currency explicit on every service, order, transaction and report.
- Do not assume a particular international card, foreign currency, settlement currency or cross-border feature is enabled. Confirm these in the live Paystack merchant dashboard and account terms before publishing prices.
- Use minor units (kobo for NGN) as integers. Never use floating-point arithmetic for money.

## Secure payment sequence
1. Applicant selects a service and accepts the current scope/terms.
2. Server reads the canonical service price and creates a pending order.
3. Server generates a unique reference and initializes the transaction with Paystack.
4. Secret key remains server-side. Browser receives only the checkout URL/access code and public configuration if required.
5. Applicant completes hosted checkout.
6. Browser callback displays pending/processing and asks server to verify; it does not activate service.
7. Paystack webhook endpoint validates signature on the raw request body using the currently configured signing secret.
8. Server verifies transaction status through Paystack's verify endpoint and checks reference, expected amount, expected currency and order mapping.
9. An idempotent transaction handler marks the order paid once, writes ledger entry, creates/activates case and issues receipt.
10. Duplicate webhook/callback events return safely without duplicate receipts, case creation or service activation.

## State model
created -> initialized -> pending -> success
Other terminal/intermediate states: abandoned, failed, reversed, refunded, partially_refunded, disputed, verification_required, amount_mismatch, currency_mismatch.
Never overwrite history; append state transitions and provider payload references.

## Required controls
- Webhook signature verification before parsing/trusting event content.
- Provider API verification; webhook alone is not enough for entitlement.
- Idempotency by reference/event ID.
- Amount and currency equality checks.
- Rate limiting and request size limits.
- Redacted logs; never log secret keys or payment credentials.
- Reconciliation queue for missing webhook, mismatches and delayed payment.
- Refunds require authorised human action and provider confirmation.
- Chargeback/dispute workflow and evidence retention.
- Test/live keys and webhook endpoints kept separate.
- Admin UI exposes payment status and reconciliation tools but cannot fake provider success.

## Environment variables (names only; values must be added privately)
PAYSTACK_SECRET_KEY
PAYSTACK_PUBLIC_KEY (only if browser integration requires it)
PAYSTACK_WEBHOOK_SECRET
PAYSTACK_BASE_URL (fixed to the official API host; do not accept user-supplied URLs)
APP_BASE_URL

## Operational setup checklist
- Complete merchant onboarding and account verification.
- Confirm permitted business category and service description.
- Confirm supported currency, card/bank channels, international-card acceptance and settlement currency from the merchant dashboard/support.
- Configure test keys and test webhook signing secret.
- Configure HTTPS webhook endpoint for test mode.
- Test success, failure, abandoned, delayed/pending, duplicate event, invalid signature, wrong amount, wrong currency, unknown reference, refund and reversal.
- Configure live keys and a separate live webhook only after test sign-off.
- Conduct low-value live verification before public launch.

## Official references
- Transaction API: https://paystack.com/docs/api/transaction/
- Webhooks: https://paystack.com/docs/payments/webhooks/
- Verify payments: https://paystack.com/docs/payments/verify-payments/
- Accept payments: https://paystack.com/docs/payments/accept-payments/
