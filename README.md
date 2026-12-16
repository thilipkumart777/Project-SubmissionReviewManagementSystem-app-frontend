# Submission Review Management System - Frontend

React (Vite) frontend for the FSD-11 backend (Spring Boot + MongoDB + JWT).

## Pages
- `/login`, `/register`
- `/contributor` - submit entries, see status, resubmit rejected entries (max 2)
- `/reviewer` - see all submissions, approve or reject

Role-based routing: a CONTRIBUTOR cannot open the reviewer page and the other way round.

## Run locally
```
npm install
cp .env.example .env     # set VITE_API_URL to your backend URL
npm run dev
```
Open http://localhost:5173

## Build
```
npm run build
```
Deploy the `dist` folder on Netlify or Vercel. Set `VITE_API_URL` in the host's environment settings.
