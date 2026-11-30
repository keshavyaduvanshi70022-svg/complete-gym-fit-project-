# GymFit – Gym Membership and Workout Tracker

A student-friendly full-stack capstone starter built with React, Express, MongoDB and Mongoose.

## Features
- Roles: member, trainer, admin
- JWT authentication with bcrypt password hashing
- Membership plan CRUD (admin)
- Member subscriptions with start and expiry dates
- Trainers assign workout routines to members
- Members log workouts and body measurements
- Admin expiring-membership query
- Member progress and plan revenue aggregation reports
- React Router, Context API and Fetch API
- Postman collection included

## Requirements
- Node.js 18+
- MongoDB local installation or MongoDB Atlas connection
- npm

## Run backend
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```
Set `MONGO_URI` and a long random `JWT_SECRET` in `backend/.env`.

## Run frontend
Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```
Open the Vite URL shown in the terminal (normally http://localhost:5173).

## Demo users
Register users through the signup page. For admin/trainer roles, create the first admin manually in MongoDB or temporarily use the role field only in a local development environment. Do not expose public role selection in a real deployment.

## API testing
Import `postman/GymFit.postman_collection.json` into Postman. Set collection variables `baseUrl` to `http://localhost:5000/api`. Register/login, copy the returned token into the `token` variable, then test the endpoints.

## Evidence screenshots
Capture real screenshots after running the app and executing the Postman requests. Do not use the illustrative preview images as proof of execution.

## Notes
This is a complete educational baseline, not a production payment system. Subscription purchase is recorded as a subscription entry; no real payment gateway is connected.
