# College Event Management System

A beginner-friendly full-stack college event management project.

## Tech stack
- Frontend: React, Vite, HTML, CSS, JavaScript, React Router, Axios
- Backend: Node.js, Express
- Database: MongoDB with Mongoose
- Authentication: JWT + bcrypt

## Requirements
Install Node.js LTS and MongoDB Atlas account (or local MongoDB).

## 1. Backend setup
Open a terminal:
```bash
cd backend
npm install
```
Copy `.env.example` to `.env` and update `MONGO_URI` and `JWT_SECRET`.

Create an admin account:
```bash
npm run seed:admin
```
Default admin credentials are read from `.env`:
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`

Start backend:
```bash
npm run dev
```
Backend runs at `http://localhost:5000`.

## 2. Frontend setup
Open another terminal:
```bash
cd frontend
npm install
npm run dev
```
Open the URL shown by Vite, usually `http://localhost:5173`.

## 3. Configure
Frontend `.env` is optional. By default it calls `http://localhost:5000/api`.
If needed, create `frontend/.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

## Main features
- Public home page and event listing
- Search and category filtering
- Student signup/login
- Event registration with duplicate-registration prevention
- Student dashboard with registrations
- Admin dashboard to create, edit, delete events and view registrations
- Responsive layout

## Important notes
- Change the default admin password in `backend/.env` before using the project.
- This is a student project starter. For production, add email verification, password reset, rate limiting, stronger validation, logging, and deployment configuration.
- No payment gateway is included; registrations are free by default.
