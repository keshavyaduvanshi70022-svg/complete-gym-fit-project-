# GymFit – Gym Membership and Workout Tracker

## 1. Introduction
GymFit is a web application concept for managing gym memberships and tracking member workouts. It supports member, trainer and admin roles.

## 2. Objectives
- Maintain membership plans and subscriptions.
- Help members record daily workouts and body measurements.
- Allow trainers to assign workout routines.
- Help administrators identify memberships nearing expiry and review revenue by plan.

## 3. Technology Stack
Frontend: React, React Router DOM, Context API, Fetch API.
Backend: Node.js, Express.js, Mongoose, dotenv, bcrypt, jsonwebtoken.
Database: MongoDB.

## 4. Main Collections
User, Plan, Subscription, Routine, WorkoutLog, Measurement.

## 5. Security
Passwords are hashed with bcrypt. Protected API routes use JWT authentication. Role middleware restricts administrative and trainer operations. Public registration creates member accounts only.

## 6. Reports
The progress endpoint summarizes a member's workout sessions and minutes. The revenue-by-plan endpoint uses MongoDB aggregation. The expiring-membership endpoint uses a date range query.

## 7. Limitations and Future Scope
The educational baseline does not include a payment gateway, email notifications, password reset, or production-grade deployment configuration. These can be added in later iterations.

## 8. Testing
Use the supplied Postman collection after configuring MongoDB and creating appropriate member, trainer and admin accounts. Add actual screenshots to the screenshots folder.
