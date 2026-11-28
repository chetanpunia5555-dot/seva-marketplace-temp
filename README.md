# Seva Marketplace (Temp)

A hyperlocal home services & skilled labor marketplace. Anyone (plumber, electrician, mistri, doodh wala, cleaner, etc.) can register and set their own price. Customers can browse, filter and book services.

## Live Demo
- Firebase Hosting: https://seva-marketplace-temp.web.app
- GitHub: https://github.com/chetanpunia5555-dot/seva-marketplace-temp
- React 18 + TypeScript + Vite
- Tailwind CSS
- React Router
- LocalStorage-based data store (offline demo mode)
- Firebase config placeholder (connect via env vars)

## Run locally
```bash
npm install
npm run dev
```
App runs at http://localhost:5173

## Build
```bash
npm run build
npm run preview
```

## Firebase / Google Cloud connection
Copy `.env.example` to `.env` and fill your Firebase web app config:
```
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```
The app runs fully in demo mode if these are empty.

## Deploy to Google AI Build Studio / Firebase
1. Push this repo to GitHub.
2. In Google AI Studio (Build) / Firebase Studio, import the GitHub repo.
3. Set build command: `npm run build`, output dir: `dist`.
4. Add env vars above for Firebase.

## Features
- Browse services by category
- Search by name/skill/location
- Provider registration with custom price
- Booking flow
- Provider dashboard (accept/complete bookings)
- Customer bookings list
- Mobile responsive
