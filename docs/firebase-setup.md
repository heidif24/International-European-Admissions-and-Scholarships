# Firebase setup

Firebase SDK wiring, email/password authentication, server-side session cookies, admin role assignment, Firestore security rules and private Storage rules are now present in the codebase. They become operational only after configuring your Firebase project and Vercel environment.

## Create Firebase resources
1. Create a Firebase project and register a Web App.
2. Enable Email/Password under Authentication.
3. Create Firestore in production mode and enable Storage.
4. Copy the Web App config into the NEXT_PUBLIC_FIREBASE_* variables in Vercel.
5. Create a service account. Set FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL and FIREBASE_PRIVATE_KEY as server-only environment variables. Never commit the key or service-account JSON.

## First administrator
1. Create your account at /sign-in.
2. Add that exact email to ADMIN_EMAILS in Vercel.
3. Redeploy, sign out and sign in again. The server assigns the admin custom claim to allowlisted email addresses, refreshes the token and then creates a secure HttpOnly session.
4. Remove offboarded addresses from ADMIN_EMAILS and revoke their sessions/claims in Firebase.

Use a personal controlled mailbox and enable MFA for all administrator accounts. Do not allow public or shared email addresses to bootstrap administrator access.

## Rules
Publish firestore.rules to Firestore and storage.rules to Storage. Test them with the Firebase Emulator Suite and Rules Playground before accepting real applicant information. Never use permissive test-mode rules.

## Current status
- Email/password sign-in and server session-cookie flow: implemented, pending Firebase configuration and tests.
- Admin allowlist and custom role claims: implemented, pending account-side setup.
- Admin workspace and social-content UI: code scaffold implemented.
- Applicant workspace: protected shell only; case and document workflows remain.
- Weekly social draft generation: implemented as an admin-only Firestore operation once Firebase is configured.
- Live scholarship research, social network publishing, Paystack, email and calendar integrations: not yet connected.
