# StellarHub

StellarHub is a **Space & Science** discovery mobile application built with **React Native CLI** and **TypeScript** (strict mode) for **IN3210 Assignment 2**. Users can sign in, browse spaceflight news articles from the Spaceflight News API v4, inspect full article details, save favourites offline, attach personal notes and photos (via camera or gallery), and toggle persistent dark mode.

---

## Features

- **Authentication & Session Restore**: Sign-in and simulated registration backed by DummyJSON (`POST /auth/login` and `POST /users/add`), validated with Zod + React Hook Form. Auth tokens are stored exclusively in OS secure storage (`react-native-keychain`) and restored automatically on app launch.
- **Spaceflight News Feed**: Paginated discovery feed powered by Spaceflight News API v4 (`GET /v4/articles/`) with `FlatList` optimization, pull-to-refresh, and explicit loading, error (with retry), and empty states.
- **Article Details**: Loaded by numeric `articleId` (`GET /v4/articles/{id}/`) inside a `ScrollView` with full summary, external link opening via `Linking.openURL`, header favourite toggle, and offline fallback for saved favourites.
- **Offline Favourites**: Saved articles persist locally in MMKV (`react-native-mmkv`) with a live Favourites bottom-tab badge (capped at `99+`).
- **Personal Notes & Photos (Twist)**:
  - Attach, edit, or remove a personal note (up to 280 characters) on any favourited article.
  - Attach, replace, or remove a photo from the device camera or photo gallery (`react-native-image-picker`), copied into persistent app document storage (`@dr.pogodin/react-native-fs`) so photos survive restarts.
  - Runtime permissions (`react-native-permissions`) are checked and requested only when the user taps Camera or Gallery, with an explanatory alert and **Open Settings** action when permanently denied/blocked.
  - Unfavouriting an article cleans up its attached note and deletes any stored photo file from disk.
- **Persistent Dark Mode**: `ThemeProvider` initializes from the device color scheme (`useColorScheme()`) unless overridden by the header toggle, persisting the user's choice in MMKV.

---

## Tech Stack

| Category              | Packages                                                                                                                                                |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Core                  | `react-native` (`0.89.0`), `react` (`19.3.0`), `typescript` (`^6.0.3`, strict mode)                                                                     |
| Navigation            | `@react-navigation/native`, `@react-navigation/native-stack`, `@react-navigation/bottom-tabs`, `react-native-screens`, `react-native-safe-area-context` |
| State & Data Fetching | `@reduxjs/toolkit`, `react-redux`, RTK Query (`createApi` + `fetchBaseQuery`), RTK Thunks & Listener Middleware                                         |
| Forms & Validation    | `react-hook-form`, `zod`, `@hookform/resolvers`                                                                                                         |
| Storage & Config      | `react-native-keychain`, `react-native-mmkv` (`4.3.2`), `react-native-nitro-modules`, `react-native-config`                                             |
| Media & Permissions   | `react-native-image-picker`, `react-native-permissions`, `@dr.pogodin/react-native-fs`                                                                  |
| Icons                 | `@react-native-vector-icons/feather`                                                                                                                    |
| Testing & Quality     | `jest`, `@testing-library/react-native`, Maestro (`e2e/flows/login.yaml`), `eslint`, `prettier`, `husky`, `lint-staged`                                 |

---

## Setup Instructions

### 1. Clone the repository

```sh
git clone <your-repo-url>
cd orbit
```

### 2. Install dependencies

```sh
npm install
```

### 3. Configure environment variables

Create your local `.env` file from `.env.example` (`.env` is gitignored and must not be committed):

```sh
# macOS / Linux
cp .env.example .env

# Windows PowerShell
Copy-Item .env.example .env
```

Default variables in `.env.example`:

```env
AUTH_API_BASE_URL=https://dummyjson.com
ARTICLES_API_BASE_URL=https://api.spaceflightnewsapi.net/v4
API_TIMEOUT_MS=10000
```

### 4. Install iOS CocoaPods (macOS only)

```sh
cd ios && pod install && cd ..
```

### 5. Run the app

Start Metro in one terminal:

```sh
npm start
```

Run on Android or iOS in another terminal:

```sh
# Android
npm run android

# iOS (macOS only)
npm run ios
```

**Demo sign-in credentials (DummyJSON):**

- Username: `emilys`
- Password: `emilyspass`

---

## Folder Structure & Architecture Overview

```text
src/
├── api/                  # RTK Query baseApi (baseUrl from env, 10s timeout, auth headers)
├── app/                  # Root App entry (Provider, ThemeProvider, SafeAreaProvider)
├── components/           # Shared theme-aware UI primitives (Button, TextField, Icon, Screen, states)
├── config/               # Typed env wrapper around react-native-config
├── features/
│   ├── articles/         # Spaceflight News API endpoints, ArticleCard, HomeScreen, ArticleDetailScreen
│   ├── auth/             # DummyJSON auth API, Zod schemas, error mapper, authSlice/thunks, SignIn & Register
│   └── favourites/       # favouritesSlice, MMKV listener middleware, note validation, photo picker, Favourites UI
├── navigation/           # Typed AuthStack, HomeStack, MainTabNavigator, and AppNavigator
├── redux/                # configureStore, rootReducer, typed useAppDispatch & useAppSelector
├── services/             # secureStorage.ts (Keychain tokens) & storage.ts (MMKV JSON/user wrapper)
├── theme/                # lightColors, darkColors, spacing, typography, ThemeContext & useTheme()
└── utils/                # Shared utility helpers
```

**Layering:**

1. **Presentation (`screens/`, `components/`)**: Pure UI components styled exclusively via `useTheme()` tokens and Feather icons, passing IDs (not full objects) between navigation routes.
2. **State & Side Effects (`redux/`, `api/`)**: RTK Query caches and fetches remote data, while Redux Toolkit slices, async thunks, and listener middleware handle auth state, Keychain/MMKV persistence, and disk photo cleanup.
3. **Services & Native (`services/`, `utils/`)**: Encapsulate `react-native-keychain`, `react-native-mmkv`, `react-native-permissions`, `react-native-image-picker`, and `@dr.pogodin/react-native-fs` behind small typed wrappers.

---

## State-Management Choice

StellarHub uses **RTK Query** for server state (`authApi` and `articlesApi`) paired with **Redux Toolkit async thunks and listener middleware** for local auth orchestration and persistence side effects:

- **RTK Query** handles caching, loading/error flags, deduplication, and tag-based refetching for Spaceflight News and DummyJSON requests without manual fetch boilerplate.
- **Redux Toolkit thunks** manage multi-step imperative flows (calling login, persisting tokens to Keychain and profile to MMKV, restoring the session at startup, and clearing state on logout) with full TypeScript types.
- **RTK listener middleware** observes `favouritesSlice` mutations (`toggleFavourite`, `setNote`, `clearNote`, `setPhoto`, `removePhoto`) to persist the favourites list to MMKV and delete stale photo files from disk automatically.
- **Trade-off vs. Redux-Saga**: Thunks and listener middleware avoid generator boilerplate and extra dependencies while keeping all logic inside `@reduxjs/toolkit`, at the cost of fewer built-in concurrency primitives (such as `takeLatest` task cancellation), which this app does not require.

---

## Testing Instructions

Run linting, TypeScript checks, and the Jest unit/component test suite:

```sh
npm run lint
npm run typecheck
npm test
```

Run the Maestro end-to-end login flow (with an Android emulator running and the app installed):

```sh
maestro test e2e/flows/login.yaml
```

---

## Screenshots

> Add your emulator/device screenshots under `docs/screenshots/` and verify the paths below before submitting.

| Login                                       | Home                                      | Details                                                 |
| ------------------------------------------- | ----------------------------------------- | ------------------------------------------------------- |
| ![Login screen](docs/screenshots/login.png) | ![Home screen](docs/screenshots/home.png) | ![Article details screen](docs/screenshots/details.png) |

| Favourites                                         | Notes & Photos                                                |
| -------------------------------------------------- | ------------------------------------------------------------- |
| ![Favourites tab](docs/screenshots/favourites.png) | ![Notes and photo section](docs/screenshots/notes-photos.png) |

---

## Key Decisions

### 1. Why RTK Query for server data and thunks/listener middleware for side effects

<!-- Write your explanation here in your own words -->

### 2. Why tokens are stored in Keychain and favourites in MMKV

<!-- Write your explanation here in your own words -->

### 3. How the notes & photos twist works (data model, file copy, permissions)

<!-- Write your explanation here in your own words -->
