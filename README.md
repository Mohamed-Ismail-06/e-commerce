# Marketly E-Commerce App

Full-stack online store built with React, Express, and MongoDB.

## Run locally

1. In `backend`, copy `.env.example` to `.env`, set `MONGODB_URI` and a secure `JWT_SECRET`, then run `npm install`, `npm run seed`, and `npm run dev`.
2. In `frontend`, copy `.env.example` to `.env`, run `npm install`, then `npm run dev`.

The seed command creates an administrator account: `admin@marketly.com` / `admin123`. Change this password for any non-demo use.

Features include JWT login/registration, admin product CRUD, protected orders, stock adjustment after checkout, customer order history, and admin order-status management.
