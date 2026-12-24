# Firebase setup

The application includes Firebase client/admin SDK wiring, email/password sign-in, secure HttpOnly session cookies, allowlisted administrator role claims, Firestore rules and private Storage rules. These services become operational only after you configure your Firebase project and Vercel environment.

## 1. Create the Firebase project

1. Create a Firebase project and register a Web App.
2. Enable **Authentication → Email/Password**.
3. Create a **Cloud Firestore** database in production mode.
4. Enable **Firebase Storage** and confirm the default bucket is created.
5. Add your Vercel preview and final production domains to Firebase Authentication's authorised domains.

## 2. Configure Vercel environment variables

Set the following in **Vercel → Project → Settings → Environment Variables**. Use encrypted server-side values for the service account and do not paste private keys into chat or commit them to Git.

- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
- `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- `NEXT_PUBLIC_FIREBASE_APP_ID`
- `FIREBASE_PROJECT_ID`
- `FIREBASE_CLIENT_EMAIL`
- `FIREBASE_PRIVATE_KEY` (preserve newlines; if entered as escaped text, the app converts `\\n` to line breaks)
- `ADMIN_EMAILS` (comma-separated exact administrator email addresses)

The same Firebase project must be used by the public web configuration and the Admin SDK service account.

## 3. Deploy the security rules

The repository includes `firebase.json`, `firestore.rules` and `storage.rules`. From the repository root, authenticate the Firebase CLI and select your project:

```bash
firebase login
firebase use --add
firebase deploy --only firestore:rules,storage
```

Review the rules in the Firebase console after deployment. The Storage rules permit only the signed-in applicant's own files (or administrators), restrict uploads to PDF/JPG/PNG and enforce the 15 MB limit. Firestore writes are restricted by default; privileged writes are performed by the server.

## 4. Configure expiry and administrator security

- Enable a Firestore TTL policy for the `rateLimits.expiresAt` field.
- Enable multi-factor authentication for administrator accounts in Firebase Authentication / Identity Platform before using real applicant records.
- Keep the administrator allowlist limited to accounts you control.
- Add your final production domain to Firebase Authentication's authorised domains when it is confirmed.

## 5. First administrator sign-in

1. Add your exact administrator email to `ADMIN_EMAILS` in Vercel.
2. Redeploy the Preview environment.
3. Create the account at `/sign-in` and verify the email address.
4. Sign in again. The server assigns the administrator role from the allowlist and refreshes the ID token before establishing the secure session.
5. Confirm that `/admin` opens and that an ordinary applicant account cannot access it.

## 6. Test before real use

Use a test Firebase project or the Firebase Emulator Suite first. Test email verification, sign-in, role assignment, session expiry/logout, applicant-only file upload/download/deletion, cross-account access denial, and Firestore/Storage rules. Confirm Firestore TTL is active.

Firebase authentication and the protected workspace are implemented in code, but they are not live until these account-side steps pass. Paystack, Resend and other integrations have separate setup and test requirements documented in the launch checklist.
