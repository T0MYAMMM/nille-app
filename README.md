# Nille

Nille ("The Ocean in Your Pocket") is a cross-platform mobile application for
ornamental fish hobbyists. It helps users identify ornamental fish species,
keep track of their personal aquariums, manage feeding and maintenance
reminders, and explore a curated fish encyclopedia. Authentication, user
profiles, image uploads, and persistent data are powered by Firebase.

## Architecture / Tech Stack

- **Runtime:** React Native 0.71 via Expo SDK 48
- **Language:** JavaScript (ES Modules)
- **Navigation:** React Navigation (native stack, bottom tabs, drawer, top tabs)
- **State management:** Redux + Redux Thunk
- **Styling:** NativeWind (Tailwind CSS for React Native) and React Native StyleSheet
- **Backend services:** Firebase Auth, Cloud Firestore, Realtime Database, Cloud Storage
- **Other:** Axios, Moment, Expo Image Picker, React Native Paper, Heroicons

## Project Structure

```
nille-app/
├── App.js                       # Root component: fonts, Redux provider, navigation
├── app.json                     # Expo app configuration
├── babel.config.js
├── eas.json                     # EAS Build profiles
├── package.json
├── tailwind.config.js
├── .env.example                 # Template for Firebase environment variables
├── assets/                      # Fonts, images, icons (bundled with the app)
└── src/
    ├── components/              # Reusable UI components (cards, buttons, drawer, etc.)
    ├── constants/               # Static enums and constants
    ├── data/                    # Seed and sample JSON / JS data
    ├── lib/
    │   └── firebase.js          # Firebase client initialization (env-driven)
    ├── navigation/              # Stack, tab, and drawer navigators
    ├── screens/                 # Screen-level components (one per route)
    ├── store/                   # Redux store and feature reducers
    │   └── auth/                # Auth actions and reducer
    ├── theme/                   # Color palette and theme tokens
    └── utils/                   # Helpers (e.g. window dimensions)
```

## Local Setup & Installation

### Prerequisites
- Node.js 18 or newer
- npm (bundled with Node)
- Expo CLI (invoked via `npx`; no global install required)
- A Firebase project with Authentication, Firestore, Realtime Database, and
  Cloud Storage enabled
- For device builds: Android Studio (Android) and/or Xcode (iOS)

### Steps
1. Clone the repository and install dependencies:
   ```bash
   git clone https://github.com/T0MYAMMM/nille-app.git
   cd nille-app
   npm install
   ```
2. Create a local environment file from the template and fill in the values
   from your Firebase project's web app configuration:
   ```bash
   cp .env.example .env
   ```
   Required variables:
   - `EXPO_PUBLIC_FIREBASE_API_KEY`
   - `EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN`
   - `EXPO_PUBLIC_FIREBASE_PROJECT_ID`
   - `EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET`
   - `EXPO_PUBLIC_FIREBASE_DATABASE_URL`
3. Start the Metro bundler:
   ```bash
   npx expo start
   ```

## Usage

From the Metro bundler prompt:

- Press `a` to launch the app in an Android emulator or connected device.
- Press `i` to launch the app in an iOS simulator (macOS only).
- Press `w` to open the web build.
- Scan the QR code with the Expo Go app on a physical device for the fastest
  iteration loop.

Useful scripts:

```bash
npm run start     # Start Expo dev server
npm run android   # Build and run on Android
npm run ios       # Build and run on iOS
npm run web       # Run in the browser
```

The app boots into the authentication flow (`GetStarted` → `SignIn` / `SignUp`)
and, once authenticated, into the main drawer with bottom tabs for Home,
Aquarium, Search, ChatBot, and Premium.

## Future Improvements

- Migrate the codebase to TypeScript and add strict type checking.
- Replace the legacy `redux` API with Redux Toolkit slices and RTK Query.
- Consolidate the duplicated fish data sources in `src/data/` into a single
  canonical dataset sourced from Firestore.
- Introduce automated testing (Jest + React Native Testing Library) and a CI
  pipeline (lint, type-check, test, EAS Build).
- Add an ESLint + Prettier configuration with a shared rule set.
- Implement the planned ChatBot, Fish Scanner, and Premium subscription
  features behind feature flags.
- Rotate the Firebase API key that was previously committed to this repository
  and rewrite history with `git filter-repo` to purge it.
- Externalize remaining hardcoded strings to support internationalization.
