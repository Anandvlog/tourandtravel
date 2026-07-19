# Roamly Frontend MVP — Feature Guide

## Included now

| Area | MVP experience |
| --- | --- |
| Booking | One-way, round-trip, airport, and hourly tabs; editable pickup/drop locations; date selection; location swap; ride search |
| Ride results | Route summary, estimated distance/duration, three vehicle options, fare, arrival estimate, and vehicle selection state |
| Services | Airport transfer, self-drive rental, and business-travel discovery cards |
| Tours | Curated Kashmir, Goa, and Rajasthan package cards with trip duration and person pricing |
| Mobile | Responsive navigation, booking form, cards, and app promotion at phone/tablet/desktop widths |
| Feedback | Accessible live confirmation message after searching or selecting a vehicle |

## Intended production integrations

1. **Maps & route intelligence:** Google Places Autocomplete, Directions, Distance Matrix, traffic, and toll calculation.
2. **Booking & availability:** a backend API for vehicle inventory, reservations, schedules, dynamic fares, and cancellation.
3. **Identity:** customer, driver, owner, agent, and admin authentication with role-based access control.
4. **Payments:** Razorpay/Stripe payment intents, refunds, invoices, promo codes, and GST handling.
5. **Operations:** driver assignment, live GPS tracking, SOS/trip sharing, fleet documents, maintenance, and owner earnings.
6. **Communication:** transactional email, SMS, WhatsApp, push notifications, and support tickets.
7. **Travel intelligence:** tour catalogue CMS, AI trip planning, weather data, loyalty, and corporate accounts.

## Suggested next build order

1. Define the TypeScript domain models and REST/GraphQL API contract.
2. Build authentication and the customer booking/checkout journey.
3. Add Google Maps and a real fare/availability service.
4. Build owner, driver, and admin dashboard modules.
5. Add payments, notifications, observability, tests, and deployment automation.
