# HB+ Employee Portal: Google Authentication

Cross-platform React Native (Expo) app with Google sign-in restricted to authorized accounts. Built for the HB+ IT Internship technical assessment.

**Live URL:** https://hbplus-auth-bmxj.netlify.app/

## 1. Problem statement

Only employees with an official `@hbplus.fit` Google account (and one authorized admin account) may use the app. Firebase's Google provider accepts any Google account, so the restriction is enforced explicitly in the app, in a trusted backend, and in Firestore Security Rules.

## 2. Features

- Real Google sign-in (Firebase Authentication)
- Exact email-domain validation plus mandatory verified email
- Exact error for other accounts: "Access restricted. Please login using your official domain email."
- Rejected users are signed out and stay on the login page
- One protected dashboard (direct URL access redirects to login)
- Employee portal UI: Overview, My Profile, Attendance, My Tasks, Leave Management, Settings
- Loading skeleton, empty states, responsive layout (sidebar on desktop, tabs on narrow screens)
- Firestore user profile with Security Rules
- Logout

> Attendance, Tasks, Leave and part of Recent Activity are **clearly labelled demo data**, not real employee records. Name, email, photo, verification status and account dates come from Firebase.

## 3. Tech stack

React Native, Expo (Expo Router), TypeScript, React Native Web, React Context, Firebase Authentication, Cloud Firestore, Cloud Functions (admin role only), Jest (jest-expo), Netlify.

## 4. Architecture

```
UI (src/app, src/components)
   -> useAuth() -> AuthContext (single source of auth state)
        -> authService / googleProvider (Google + Firebase sign-in)
        -> domainValidator (exact domain + verified email)
        -> roleService -> Cloud Function assignRole (custom claims)   [admin feature]
        -> userService (Firestore profile)
Firestore Security Rules = server-side enforcement
```

## 5. Folder structure

```
src/
  app/          routes: _layout, index, login, dashboard, +not-found
  components/   shared UI + portal/ (dashboard sections)
  context/      AuthContext
  services/     firebase, authService, googleProvider(.native), userService, roleService
  hooks/        useAuth, useAccountInfo
  utils/        domainValidator, errorHandler, roles (+ tests)
  constants/    config, theme
  types/        auth
functions/      Cloud Function (assignRole)
firestore.rules
.env.example
```

## 6. Prerequisites

Node.js (current LTS), npm, a Firebase project, a Google account for testing. The Cloud Function requires the Firebase Blaze plan.

## 7. Installation

```bash
git clone <repo-url>
cd hbplus-auth
npm install
cp .env.example .env
```

## 8. Environment variables

Fill `.env` with your Firebase web config (public client config, not secrets):

```
EXPO_PUBLIC_FIREBASE_API_KEY=
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=
EXPO_PUBLIC_FIREBASE_PROJECT_ID=
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
EXPO_PUBLIC_FIREBASE_APP_ID=
EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID=
```

The admin email is **not** an app variable. It is set server-side in `functions/.env` (`ADMIN_EMAIL=`, see `functions/.env.example`). Never commit `.env` files.

## 9. Firebase setup

1. Create a project at console.firebase.google.com and register a Web app.
2. Authentication > Sign-in method > enable **Google**.
3. Create a Firestore database (production mode).
4. Authentication > Settings > Authorized domains: add `localhost` and your Netlify domain.
5. Deploy rules and function: `firebase deploy --only functions,firestore:rules`.

## 10. Google OAuth setup

In Google Cloud Console configure the OAuth consent screen (External). While in **Testing** status only listed Test users can sign in. Copy the Web client ID from Firebase (Google provider > Web SDK configuration) into `EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID`.

## 11. Authentication flow

1. App starts `initializing` while Firebase restores any session.
2. No session -> Login screen. "Continue with Google" opens the Google popup.
3. Firebase fires `onAuthStateChanged`. **All validation happens only there**, so popup login, refresh and session restore share one path.
4. The email must be present, well formed and verified.
5. Authorized -> role resolved -> profile created or updated in Firestore -> Dashboard.
6. Rejected -> error shown, Firebase sign-out, stay on Login, retry allowed.
7. Logout signs out and clears state; the route guard (`Stack.Protected`) blocks the dashboard.

## 12. Roles and domain restriction

- **Employee:** verified email whose domain is exactly `hbplus.fit`. `src/utils/domainValidator.ts` lowercases the email, requires exactly one `@`, and compares the whole domain with `===`. No substring matching, so `fakehbplus.fit` and `hbplus.fit.example.com` are rejected. 25 unit tests cover this.
- **Admin:** one authorized Gmail address, configured only in the backend. The `assignRole` Cloud Function reads the Google-verified email from the ID token and sets a custom claim (`admin` or `employee`) with the Admin SDK. The client never decides its own role.
- Admin and employees use the **same dashboard**.

## 13. Security implementation

- Verified email required; exact-domain check in the client, the function and the Firestore rules
- Roles are custom claims set only by the Admin SDK; the profile `role` must equal the token claim
- Protected routes; no protected data rendered without an authorized user
- Firestore: owner-only `users/{uid}`, server timestamps only, no deletes, default deny
- No passwords stored; no service-account keys or admin email in the client bundle
- Firebase session persistence handled by the Firebase SDK; this app stores no Google tokens in localStorage

## 14. Firestore rules

See [`firestore.rules`](./firestore.rules).

## 15. Run (web)

```bash
npx expo start -c   # press w
npm test
```

## 16. Production build

```bash
npx expo export --platform web   # output in dist/
```

## 17. Netlify deployment

Build command `npx expo export --platform web`, publish directory `dist`, add the `EXPO_PUBLIC_*` variables in Netlify, add a single-page-app redirect (`/*` -> `/index.html`, 200), then add the Netlify domain to Firebase Authorized domains.

## 18. Testing

Fill in each row with what you actually observed.

| Scenario | Result |
|---|---|
| Domain validator unit tests (25) | `<Passed / Failed>` |
| Unauthorized Gmail rejected with exact message | `<result>` |
| Other domain rejected | `<result>` |
| Admin Gmail reaches dashboard with Admin role | `<result>` |
| Verified `@hbplus.fit` account, Employee role | **Not tested** (no company account) |
| Popup cancelled, offline, double-click | `<result>` |
| Logout, direct `/dashboard` access, refresh restore | `<result>` |
| Firestore rules: unauthenticated and non-member denied; role self-promotion denied | `<result>` |
| Production build (`expo export`) | `<result>` |

## 19. Screenshots

| | |
|---|---|
| ![Login](docs/screenshots/login.png) | ![Rejected](docs/screenshots/login-error.png) |
| ![Overview](docs/screenshots/dashboard-overview.png) | ![Profile](docs/screenshots/dashboard-profile.png) |
| ![Mobile](docs/screenshots/mobile.png) | |

## 20. Known limitations

- No real `@hbplus.fit` account was available, so the employee success path was not verified end to end.
- Web only. Android/iOS code (`googleProvider.native.ts`) exists but is unconfigured and untested.
- The OAuth consent screen is in **Testing** mode, so only listed test users can sign in on the live site.
- Firebase briefly creates an Auth record for a rejected user before sign-out. No Firestore profile is created.
- A role claim can persist until the ID token refreshes (up to about an hour).
- Attendance, Tasks, Leave and part of Recent Activity are demo data with no backend.
