# Nille

**Nille** ("The Ocean in Your Pocket") is a cross-platform mobile app for ornamental-fish
hobbyists. Identify species, manage personal aquariums, log water tests, schedule
feeding/maintenance reminders, and browse a curated encyclopedia rooted in Indonesia's
tropical biodiversity.

> v2 is a ground-up rewrite. The legacy JS/Redux/SDK 48 codebase has been retired; this
> tree targets Expo SDK 54, React Native 0.76, strict TypeScript, and an offline-first
> data layer.

## Tech stack

| Concern              | Choice                                            |
| -------------------- | ------------------------------------------------- |
| Framework            | Expo SDK 54 + React Native 0.76 (New Arch)        |
| Language             | TypeScript (strict, `noUncheckedIndexedAccess`)   |
| Navigation           | Expo Router v4 (file-based, typed routes)         |
| Server/async state   | TanStack Query v5                                 |
| Client state         | Zustand v5                                        |
| KV storage           | react-native-mmkv                                 |
| Relational storage   | Expo SQLite + Drizzle ORM                         |
| Backend              | Firebase (Auth, Firestore, Storage)               |
| Styling              | NativeWind v4 (Tailwind v3.4)                     |
| Animation            | Reanimated 3 + Moti                               |
| Lists                | @shopify/flash-list                               |
| Notifications        | expo-notifications                                |
| Lint / format        | ESLint (expo + ts) / Prettier + tailwind plugin   |

## Architecture

Feature-driven, strict separation of concerns:

```
nille-app/
├── app/                          # Expo Router routes (UI only)
│   ├── _layout.tsx               # Providers, font loading, splash
│   ├── (tabs)/                   # Bottom-tab group
│   └── +not-found.tsx
├── src/
│   ├── components/ui/            # Decoupled presentational primitives
│   ├── features/                 # Feature modules (database, tanks, dashboard, auth)
│   │   └── <feature>/
│   │       ├── components/
│   │       ├── hooks/
│   │       ├── data/             # Seed data, repositories
│   │       └── api/              # TanStack Query hooks + Firebase calls
│   ├── hooks/                    # Cross-feature reusable React hooks
│   ├── helpers/                  # Domain-specific formatters (pH, temp, dates)
│   ├── utils/                    # Pure utilities (no React, no domain)
│   ├── lib/                      # Third-party adapters
│   │   ├── firebase/             # App / Auth / Firestore / Storage initializers
│   │   ├── query/                # TanStack Query provider + client
│   │   └── storage/              # MMKV stores + key registry
│   ├── stores/                   # Zustand stores (UI / session / preferences)
│   ├── theme/                    # Color, typography, spacing tokens
│   └── types/                    # Canonical domain types
├── assets/                       # Fonts, images, icons
├── global.css                    # Tailwind entry consumed by NativeWind
├── tailwind.config.js            # Tropical-biodiversity palette
└── app.json                      # Expo config (scheme: nille://)
```

## Setup

Requires **Node 20+**.

```bash
git clone https://github.com/T0MYAMMM/nille-app.git
cd nille-app
npm install
cp .env.example .env             # fill with your Firebase web-app config
npx expo start
```

Useful scripts:

```bash
npm run typecheck   # tsc --noEmit
npm run lint        # ESLint over .ts/.tsx
npm run format      # Prettier write
npm run db:generate # Drizzle migration generation (Phase 2)
```

## Migration roadmap

- [x] **Phase 1** — Foundation: SDK 54, strict TS, Expo Router, NativeWind v4, theme tokens
- [ ] **Phase 2** — Data layer: Drizzle schema, MMKV adapter, repository pattern, Firebase wiring
- [ ] **Phase 3** — Fish Database: seed import, search/filter, detail, compatibility
- [ ] **Phase 4** — My Tanks: CRUD, water logs, residents, feeding reminders
- [ ] **Phase 5** — Dashboard + Auth: glance home, Firebase Auth, profile
- [ ] **Phase 6** — Polish: micro-interactions, a11y, splash/icon, EAS profiles
