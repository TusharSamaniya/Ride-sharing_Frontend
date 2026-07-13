# RideShare — Frontend

A complete React frontend for the RideShare backend, wired to your real API contracts
(auth, users, drivers, rides) and your live WebSocket topics for real-time ride tracking.

## What's included

**Public (before login)**
- Home — hero, "how it works", live fare estimator, service types, FAQ
- Book a ride (preview) — pickup/drop + fare estimate, CTA to sign up
- Become a driver — step-by-step onboarding explainer
- Safety — why-choose-us, safety tips, blog cards, FAQ
- About us — bio, tech stack, contact form (opens your email client)
- Login / Sign up — real calls to `/api/auth/login` and `/api/auth/register`

**After login — Rider**
- Book a ride — type an address to search (via free OpenStreetMap geocoding),
  pick from suggestions, get an instant fare estimate across vehicle types,
  then request the ride via `POST /api/rides/request`. Live status + driver
  info updates over WebSocket once a driver accepts. Cancel button while active.
- My rides — full ride history from `/api/rides/my-rides`
- About me — profile view/edit via `/api/users/me`

**After login — Driver**
- Onboarding — one-time form to register licence + vehicle
  (`POST /api/drivers/register`) — required before a driver can go online.
  Automatically redirects away if this driver has already completed it.
- Available rides — polls `/api/rides/available`, accept with one click
- Current ride — full lifecycle: start trip → reach destination → confirm
  payment (simulated, see note below) → go back online for the next ride.
  Pushes live GPS location to `/api/drivers/location` every 8s while active.
- Earnings — totals and history from completed rides
- About me — profile + vehicle details + online/offline toggle

The navbar automatically switches between the public marketing nav, the rider
app nav, and the driver app nav based on login state and role.

## Fixes applied in this revision

- **Blank white screen on load** — `sockjs-client` expects Node's `global`
  object, which doesn't exist in the browser. Fixed via a `define` entry in
  `vite.config.js` that maps `global` to `globalThis`.
- **Generic/unhelpful error messages** — your backend's `GlobalExceptionHandler`
  returns errors as `{ error: "..." }`, but the frontend was reading a
  `.message` field that didn't exist, so real error text (like "you're already
  registered as a driver") never reached the screen. Centralized in
  `src/utils/errors.js` and used everywhere a request can fail.
- **Driver onboarding stuck in a loop** — if a driver had already completed
  onboarding, revisiting `/driver/onboarding` would resubmit and hit your
  backend's duplicate-registration check, which surfaced as a generic error.
  The onboarding page now checks for an existing profile first and redirects
  straight to the dashboard if one exists.

## Setup

```bash
npm install
cp .env.example .env
```

By default `.env` already points at your live Render backend:
```
VITE_API_BASE_URL=https://ridesharingbackend-rideshare-app.onrender.com
VITE_WS_URL=https://ridesharingbackend-rideshare-app.onrender.com/ws
```
Change these if you ever move the backend elsewhere.

## Run locally

```bash
npm run dev
```
Opens on `http://localhost:5173` — this origin is already whitelisted in your
backend's `CorsConfig.java`, so it'll work immediately with no backend changes.

## Build for production

```bash
npm run build
```
Outputs a static `dist/` folder you can deploy anywhere (Vercel, Netlify,
Render static site, GitHub Pages, etc.).

## IMPORTANT — before deploying the frontend live

Your backend's `CorsConfig.java` only allows a fixed list of origins:
```java
config.setAllowedOrigins(List.of(
    "http://localhost:5173",
    "http://localhost:4173",
    "http://localhost:3000",
    "http://192.168.1.7:3000"
));
```
Once you deploy this frontend (e.g. to `https://your-app.vercel.app`), you
**must** add that exact URL to this list, then rebuild and redeploy your
backend Docker image — otherwise the browser will block every request with a
CORS error, even though the backend itself is working fine.

## Known limitations / things to swap out later

- **Payment collection** (driver's Current Ride page, after "Reached
  destination") is simulated client-side — your backend has no payment
  endpoint yet, so this step just records a payment method choice and moves
  on. Wire in a real payment provider (Razorpay, Stripe, etc.) and a
  corresponding backend endpoint when you're ready to take real payments.
- **Contact form (About page)** opens the visitor's email client via a
  `mailto:` link — there's no email-sending endpoint on the backend, so this
  is the simplest option that actually works without extra infrastructure.
  Swap in a real email service (e.g. Resend, EmailJS) if you want it to send
  silently in-app.
- **Reverse geocoding** (map click → address text) uses OpenStreetMap's free
  Nominatim API, which is rate-limited and meant for light/demo traffic —
  fine for a portfolio project, but swap for a paid geocoder if you expect
  real production volume.
- **Photos** are placeholder stock images from Picsum (a free, royalty-safe
  photo service) — swap the `picsum.photos` URLs in the page files for your
  own photography whenever you have it.
- Update the LinkedIn/Twitter/email links and bio text in
  `src/pages/public/About.jsx` with your real details.
