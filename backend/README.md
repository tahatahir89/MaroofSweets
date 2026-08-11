# Maroof Sweets — Backend API

Node.js + Express + MongoDB (Mongoose) REST API for the Maroof Sweets bakery e-commerce platform.

## Setup

```bash
npm install
cp .env.example .env   # then fill in real values
npm run seed            # creates an admin user + starter categories/products
npm run dev              # starts on http://localhost:5000 (nodemon)
```

Requires a running MongoDB instance (local or Atlas) — set `MONGO_URI` in `.env`.

## Auth

JWT-based. Register/login return a token; send it as `Authorization: Bearer <token>` on protected routes.
Admin-only routes additionally require the logged-in user's `role` to be `admin` (set this directly in the
database, or via `npm run seed` which creates one admin from `ADMIN_EMAIL` / `ADMIN_PASSWORD`).

## Payments (JazzCash / Easypaisa)

This scaffold ships a clean, provider-agnostic flow: orders are created with `paymentMethod` set to
`jazzcash`, `easypaisa`, or `cod`, and `paymentStatus` starts as `pending`. To go live:

1. Get your merchant credentials from the JazzCash/Easypaisa merchant portal.
2. Put them in `.env` (`JAZZCASH_*` / `EASYPAISA_*`) — **never** in frontend code.
3. Add a small integration module (e.g. `services/jazzcash.js`) that builds the redirect/hosted-checkout
   request using those env vars, and a webhook/return route that verifies the callback signature and calls
   `updatePaymentStatus`.

The `/api/settings` endpoint tells the frontend which payment methods are currently configured, without
ever exposing the secrets themselves.

## Key endpoints

| Method | Route | Description |
|---|---|---|
| POST | /api/auth/register, /login | Customer auth |
| GET | /api/products | List/search/filter products |
| GET | /api/products/:slug | Product detail |
| POST | /api/orders | Place an order (server recalculates all pricing) |
| GET | /api/orders/mine | Customer's order history |
| PUT | /api/orders/:id/status | Admin: advance order status |
| GET/POST/PUT/DELETE | /api/delivery-zones | Admin-configurable delivery zones + charges |
| GET/POST/PUT/DELETE | /api/coupons | Admin-configurable discount coupons |

See `routes/` for the full list. All admin routes require `protect` + `admin` middleware.

## Models

`User`, `Product` (with size/weight `variants`), `Category`, `Order` (with `statusHistory` for the tracking
timeline), `DeliveryZone`, `Coupon`, `Wishlist` — see `models/`.
