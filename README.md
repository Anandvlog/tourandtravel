# Roamly — Tour & Travel Frontend MVP

Roamly is a responsive frontend demonstration for a modern travel platform. It covers intercity ride booking, vehicle selection, airport transfers, self-drive rentals, business travel, and tour-package discovery in a single polished interface.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL shown by Vite. For a production check, run `npm run build`.

## Stack

- React 19 + TypeScript
- Vite 8
- Hand-authored responsive CSS (no UI-library dependency)

## Project structure

```
src/
  assets/                 # Static assets
  components/             # Reusable UI sections
    AppBanner.tsx          # Mobile app promotion
    AuthPage.tsx           # Login, registration, and password-reset flow
    BookingWidget.tsx      # Ride-type selector and search form
    Footer.tsx             # Site footer
    Header.tsx             # Main site navigation
    Hero.tsx               # Landing-page hero section
    RideResults.tsx        # Search results and vehicle cards
    Services.tsx           # Airport, self-drive, business cards
    Tours.tsx              # Curated tour package cards
  data/
    travelData.ts          # Demo vehicle, tour, and service data
  types/
    travel.ts              # Shared TypeScript domain models
  App.tsx                  # Page composition and shared UI state
  App.css                  # Visual styles for all MVP components
  index.css                # Global styles and font imports
  main.tsx                 # React entry point
```

## Component design

`App.tsx` owns the shared booking state (locations, search state, selected vehicle, and confirmation notice). It passes only the state and callbacks each child needs. Content that represents inventory or catalogue data lives in `data/travelData.ts`, while the shared data shapes live in `types/travel.ts`. This keeps UI sections small and makes it straightforward to replace demo data with API calls later.

## Demo notes

The location search, vehicle inventory, prices, and tour information are purposeful frontend demo data. Connecting Google Maps, payments, notifications, real-time tracking, and a backend are the next production steps; see `FEATURES.md` for a feature map.

## Authentication

The frontend is protected by a client-side route guard: visitors without a session are sent directly to the login screen and cannot open the home experience until they sign in or register. It includes login, account registration, password recovery, password reset, persistent demo session state, and field-level validation for email, Indian mobile numbers, names, password strength, confirmation, and terms acceptance.

The Google sign-in button begins a standards-based OAuth authorization redirect when `VITE_GOOGLE_CLIENT_ID` is available. Set it in a local `.env` file:

```bash
VITE_GOOGLE_CLIENT_ID=your-google-oauth-web-client-id.apps.googleusercontent.com
```

Register `http://localhost:5173/auth/google/callback` (and your production callback) in Google Cloud. A backend must securely exchange the returned authorization code, validate the identity token, create a session, and redirect the user back to the app. Never place a Google client secret in this frontend.
