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

## Deploying

Two supported paths, same codebase:

**A normal server (Render, Railway, a VPS, your own machine):** deploy as-is, run
`npm install && npm start`. This uses `server.js`, which starts a real long-running process.

**Vercel (serverless):** this project also includes `api/index.js` and `vercel.json`, so you can
create a Vercel project pointed at this `backend/` folder (same way you deployed the frontend — a
second, separate Vercel project from the same repo, with Root Directory set to `backend`) and it'll
deploy as serverless functions, no credit card required. Add the same environment variables
(`MONGO_URI`, `JWT_SECRET`, `WHATSAPP_NUMBER`, `CLOUDINARY_*`, `CLIENT_URL`, etc.) in that Vercel
project's settings.

Product image uploads go straight to Cloudinary (see below) rather than local disk, so — unlike
earlier versions of this backend — there's no persistent-storage caveat with the Vercel route
anymore. Everything works the same regardless of which host you pick.

## Image uploads (Cloudinary)

1. Sign up at cloudinary.com — free tier, no card required (25 monthly credits, plenty for product
   photos).
2. Your dashboard homepage shows **Cloud Name**, **API Key**, and **API Secret** right at the top.
3. Put those three values in `.env` as `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`,
   `CLOUDINARY_API_SECRET`.
4. That's it — `routes/uploadRoutes.js` streams uploaded images straight to Cloudinary and stores
   the resulting CDN URL on the product. Nothing is ever written to local disk, so this works
   identically whether you're running locally, on Render/Railway, or on Vercel.

## Auth

JWT-based. Register/login return a token; send it as `Authorization: Bearer <token>` on protected routes.
Admin-only routes additionally require the logged-in user's `role` to be `admin` (set this directly in the
database, or via `npm run seed` which creates one admin from `ADMIN_EMAIL` / `ADMIN_PASSWORD`).

## Payments

Cash on Delivery only, by design. Every order is created with `paymentMethod: "cod"` and `paymentStatus`
starts as `pending`, moving to `paid` once you mark the order `delivered` in the admin dashboard (or manually
via `updatePaymentStatus`). Online payment gateways (JazzCash/Easypaisa) were deliberately left out to avoid
the merchant-account approval overhead — if you want to add one back later, extend the `paymentMethod` enum
in `models/Order.js`, add a `services/<provider>.js` module that builds the signed/hosted-checkout request
server-side, and a return/webhook route that verifies the callback and calls `updatePaymentStatus`.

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
