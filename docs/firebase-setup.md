# Firebase setup

Firebase client/admin SDK wiring, email/password sign-in, secure HttpOnly session cookies, admin role claims, Firestore rules and private Storage rules are present in the repository. They become operational only after configuring Firebase and Vercel.

1. Create a Firebase project and register a Web App.
2. Enable Email/Password authentication, create Firestore in production mode and enable Storage.
3. Set the NEXT_PUBLIC_FIREBASE_* web configuration values in Vercel.
4. Create a Firebase service account and set FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL and FIREBASE_PRIVATE_KEY as server-only variables. Never commit credentials.
5. Create your account at /sign-in, add its exact email to ADMIN_EMAILS, redeploy, sign out and sign in again.
6. Enable MFA for administrators and publish firestore.rules and storage.rules. Test rules in the Firebase Emulator Suite before handling real applicant data.

Current integration status: authentication/session code and protected admin/applicant shells are implemented but await Firebase configuration and security tests. Applicant case/document workflows, verified live scholarship research, social network publishing, Paystack, email and calendar integrations are not yet connected.
