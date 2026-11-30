# GymFit – Gym Membership and Workout Tracker

A student project for managing gym memberships and tracking workouts.

## Project structure
- `frontend/` – React + Vite user interface
- `backend/` – Node.js, Express and MongoDB API
- `postman/` – API request collection
- `documentation/` – project report
- `screenshots/` – supplied preview images

## Run locally
1. Start MongoDB.
2. In `backend/`, run `npm install`, copy `.env.example` to `.env`, set `MONGO_URI` and a strong `JWT_SECRET`, then run `npm run dev`.
3. In `frontend/`, run `npm install` and `npm run dev`.
4. Open the Vite URL shown in the terminal (normally `http://localhost:5173`).

The project is an educational baseline. See `documentation/PROJECT_REPORT.md` for features, security notes and limitations.
