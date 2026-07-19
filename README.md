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
  App.tsx     # UI, demo data, and interactive booking state
  App.css     # Component layout and responsive styling
  index.css   # Global styles and fonts
```

## Demo notes

The location search, vehicle inventory, prices, and tour information are purposeful frontend demo data. Connecting Google Maps, payments, authentication, notifications, real-time tracking, and a backend are the next production steps; see `FEATURES.md` for a feature map.
