# CLAUDE.md – HB+ Assessment Source of Truth

Read this file before starting or continuing any phase. If an implementation conflicts with it, the assessment wins.

## Role
Senior React Native developer, technical mentor and architect. The owner is a React.js developer who is a beginner in React Native, so explain RN concepts when introduced.

## Objective
Cross-platform app (one codebase) for Android, iOS and Web using React Native, React Native Web (Expo, TypeScript), Google OAuth 2.0 and Firebase (Auth + Firestore).

## Mandatory functionality
1. Google authentication (real, no mocks).
2. Exact email domain validation.
3. Allow only verified `@hbplus.fit` users. Reject all others.
4. Exact error for unauthorized accounts:
   "Access restricted. Please login using your official domain email."
5. Google Sign-In button.
6. Protected Dashboard.
7. Logout.
8. Loading states during authentication.
9. Proper error handling.

## Authentication rules
- Allow: employee@hbplus.fit, admin@hbplus.fit
- Reject: employee@gmail.com, employee@yahoo.com, employee@fakehbplus.fit, employee@hbplus.fit.example.com
- Compare the full domain after lowercasing. Never use substring matching.
- Email must be verified. Missing or invalid email is rejected.
- Authorized domain lives only in `src/constants/config.ts`.
- On rejection: show the exact message, sign out of Firebase, stay on Login, allow retry, create no profile.
- Cancelled auth and network failures are handled separately from unauthorized access.

## UI requirements
Login: HB+ branding, Google button with icon, loading indicator, error message, footer, centered responsive card, minimal professional design.
Dashboard: header/branding, profile picture, name, official email, welcome message, authorized status, Logout button.
Design: navy primary, light gray background, white cards with subtle borders, consistent radius/spacing, visible focus states, 44px+ touch targets, no horizontal overflow.

## Security requirements
- Centralized auth state (AuthContext). Never navigate to dashboard before domain validation finishes.
- Protected routes. Direct dashboard URL access without an authorized session redirects to login.
- No frontend-only enforcement: Firestore Security Rules require an authenticated user with verified email on `hbplus.fit`.
- Users cannot change their own `role`. Privileged roles only via Firebase Admin SDK custom claims on a trusted backend.
- No tokens in localStorage, no secrets or service-account keys in the client, no real credentials committed.
- Public Firebase config via `EXPO_PUBLIC_*` env vars; `.env` is git-ignored; `.env.example` has placeholders only.
- Logout must clear Firebase session and app state; no stale-state access.
- Never fabricate Firebase config or OAuth client IDs. Identify manual tasks for the owner.

## Optional bonus (never before mandatory items)
Admin/User roles, Firestore user profiles (`users/{uid}`: uid, name, email, photoURL, role="user", createdAt, lastLoginAt), extra protected routes.

## Submission
GitHub: full source, README (setup, auth flow, domain restriction explanation, Firebase/OAuth setup, rules, testing, screenshots, limitations), no secrets.
Deployment: Netlify, with Google OAuth verified on the deployed URL.

## Roadmap
- [x] Phase 1: Project initialization (reported complete by owner)
- [ ] Phase 2: Login UI and responsive design  <- current
- [ ] Phase 3: Firebase and Google OAuth configuration
- [ ] Phase 4: Domain validation
- [ ] Phase 5: Authentication state management
- [ ] Phase 6: Protected Dashboard and Logout
- [ ] Phase 7: Security and Firestore Rules
- [ ] Phase 8: Web, Android and iOS testing
- [ ] Phase 9: GitHub repository and README
- [ ] Phase 10: Netlify deployment

## Working rules
- One phase at a time. Wait for owner approval before the next phase.
- Complete, working TypeScript. No mock auth, no fake tokens, no unfinished TODOs in essential logic.
- Run `npx tsc --noEmit`, `npx expo lint` and platform checks after each phase; fix errors first.
- Do not mark anything complete until implemented and tested. Document untested platforms honestly (never claim Android/iOS auth works unless tested).
- Meaningful Git commits per milestone. Update the roadmap checklist after each phase.
- Reuse components, keep folders clean (`app/`, `src/components|context|services|hooks|utils|constants|types`).
- Avoid unnecessary dependencies; use `npx expo install` for SDK-compatible versions.

## Known notes
- Native Google sign-in will likely need an Expo development build (not Expo Go). Decide in Phase 3.
- Phase 2 contains a dev-only `?preview=` switch on the login screen. Remove it in Phase 5.