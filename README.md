# LocalStore — Fullstack E-commerce

This repository contains a minimal fullstack e-commerce project:
- Backend: Node.js + Express + MongoDB (Mongoose)
- Frontend: React + Vite

## Quick start

1. Clone repo (or download the zip)
2. Setup backend:
   - `cd backend`
   - Copy `.env.example` to `.env` and set `MONGO_URI` and `JWT_SECRET`
   - `npm install`
   - `npm run dev` (runs server on port 5000)
   - (optional) `npm run seed` to seed sample products

3. Setup frontend:
   - `cd frontend`
   - `npm install`
   - `npm run dev` (Vite dev server, usually on http://localhost:5173)

## Notes
- The backend API base is `http://localhost:5000` by default.
- Frontend stores token and user in `localStorage`.
- This project uses placeholder images from placehold.co.

Enjoy! If you want, I can push this to a GitHub repo for you (you will need to provide access or I can give you instructions to create one and upload).