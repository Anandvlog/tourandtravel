# Frontend Coverage Map

## Implemented frontend flows

- Protected authentication: login, registration, validation, forgot/reset-password screens, session UI, Google OAuth entry point.
- Ride discovery: trip type selection, pickup/drop/date input, route summary, vehicle comparison, checkout, passenger validation, payment-method selection, and confirmation state.
- Customer experience: airport transfer, self-drive rental catalogue, tour cards, AI trip-planner interface, active-trip/rewards dashboard, support and safety shortcuts.
- Operations previews: role-selectable Owner, Driver, Admin, and Travel Agent portal dashboards.
- Responsive layouts for phone, tablet, and desktop.

## Requires backend / external APIs

| Requirement | Needed integration |
| --- | --- |
| Real authentication / RBAC | User database, password hashing, JWT/session cookies, OTP/email provider |
| Google sign-in | Google Cloud OAuth client and secure callback service |
| Route, traffic, tolls, ETA | Google Maps Places, Directions, Routes, and toll APIs |
| Live availability and tracking | Fleet/driver API, GPS ingestion, WebSocket or realtime database |
| Checkout and invoices | Razorpay/Stripe/PayPal backend, webhooks, GST invoice service |
| Notifications | WhatsApp, SMS, email, and push-notification providers |
| Document verification | Secure uploads, OCR/verification workflow, approval API |
| AI trip planning | Server-side AI endpoint, destinations/package data, and rate limits |

The frontend has interaction-ready UI for these areas; mock values must be replaced with authenticated API responses before production use.
