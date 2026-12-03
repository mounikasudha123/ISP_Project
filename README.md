# PrepPath

PrepPath is a responsive placement-preparation workspace built with React, Vite, TypeScript, Tailwind CSS, React Router, Firebase, React Hook Form, Recharts, and Lucide.

## What works in this MVP

- Responsive landing page and protected student workspace.
- Firebase email/password authentication, Google sign-in, and password reset when Firebase is configured.
- A clearly separated demo mode with browser-local persistence when Firebase is not configured (and an optional demo entry point when it is).
- Eight subject paths and 32 ordered learning topics, with prerequisites, external learning links, private topic notes, and completion tracking.
- Coding problem search and filters; manually track Not started, Attempted, and Solved.
- Seven short quizzes with one-question navigation, a timer, scoring, answer explanations, and persistent attempt history.
- Daily task tracking, points, activity streaks, badges, study goals, analytics, and light/dark theme preference.
- Firestore rules restricting each signed-in student to their own profile and progress document.

Progress, solved submissions, and quiz scores are student-entered/demo records. This MVP does not verify work on external coding platforms and does not use a trusted backend to authorize reward points. Points and streaks are motivational indicators, not tamper-proof rankings.

## Requirements

- Node.js 20.19+ or 22.12+
- npm
- For cloud authentication and sync: a Firebase project with Email/Password enabled; enable Google sign-in if you want that option.

## Run locally

```powershell
npm install
npm run dev
```

Without Firebase settings, open the app and choose **Continue as a demo student**. Demo progress is saved in this browser's local storage; clearing site data removes it.

## Configure Firebase

1. Create a Firebase project and register a Web app.
2. Copy `.env.example` to `.env.local` and fill in the Firebase Web app configuration values. These are client configuration values; do not put service-account keys or other server secrets in a Vite environment file.
3. Enable Email/Password authentication. Enable Google authentication if desired.
4. Deploy the Firestore rules before using cloud sync:

   ```powershell
   npx firebase-tools login
   npx firebase-tools use YOUR_FIREBASE_PROJECT_ID
   npx firebase-tools deploy --only firestore:rules
   ```

5. Restart the Vite server after changing environment variables.

Each signed-in user's workspace is stored in `userData/{uid}`. The current content catalog is bundled as editable seed data in `src/data/seed.ts`; no Firestore seed is needed to run the MVP. Update this file to adjust the bundled demo catalog.

## Build and deploy

```powershell
npm run build
npx firebase-tools deploy --only hosting,firestore:rules
```

Firebase Hosting serves the Vite `dist` output and rewrites app routes to `index.html`.

The GitHub Pages workflow also builds and deploys the app on every push to `main`. Once the workflow succeeds, the live site is available at <https://mounikasudha123.github.io/ISP_Project/>.

## Data and security notes

- Firebase Auth owns passwords; PrepPath never writes passwords to Firestore or local storage.
- Firestore rules allow a signed-in user to access only their own `userData/{uid}` record and reject role fields.
- The bundled catalog, sample quizzes, problem links, and badge definitions are demonstration content.
- There is no administrator panel, editable cloud content system, skill assessment, social leaderboard, notifications, or trusted server-side reward/anti-cheat logic in this MVP. Do not use client-maintained points as an authoritative ranking.
- No placement results, user testimonials, or live platform statistics are claimed.

## Project structure

```text
src/
  components/   App navigation and layout
  context/      Authentication and persisted learning state
  data/         Editable bundled sample catalog
  lib/          Firebase configuration
  App.tsx       Application routes
  pages.tsx     Landing page and product screens
  styles.css    Design system and responsive styling
firestore.rules
firebase.json
```
