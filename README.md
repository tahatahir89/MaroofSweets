# Maroof Sweets — Full-Stack E-Commerce Platform

A premium Pakistani bakery e-commerce site: React/Vite/Tailwind frontend + Node/Express/MongoDB backend.

```
maroof-sweets/
├── frontend/   React + Vite + Tailwind storefront, customer account, and admin dashboard
└── backend/    Node.js + Express + MongoDB API (auth, products, orders, delivery zones, coupons)
```

## Quick start

**Backend**
```bash
cd backend
npm install
cp .env.example .env      # fill in MONGO_URI, JWT_SECRET, WHATSAPP_NUMBER, etc.
npm run seed                # creates an admin user + starter categories/products
npm run dev                  # http://localhost:5000
```

**Frontend**
```bash
cd frontend
npm install
npm run dev                  # http://localhost:5173
```

The frontend's dev server proxies `/api` to `http://localhost:5000` (see `frontend/vite.config.js`), so once
both are running the storefront talks to the real database. **Without the backend running, the site still
works** — every page tries the API first and falls back to bundled demo data in `frontend/src/data/mockData.js`,
so you can preview the design immediately.

## What's built

- **Storefront**: home, category browsing, search, product detail with size/weight variants, cart, 3-step
  checkout (customer info → delivery address → payment), order confirmation, order tracking timeline,
  customer account/orders, WhatsApp ordering button.
- **Payments**: JazzCash, Easypaisa, and Cash on Delivery are wired into the checkout flow and order model.
  Real merchant credentials stay server-side in `backend/.env` — see `backend/README.md` for how to plug in
  the actual JazzCash/Easypaisa APIs.
- **Backend**: full REST API with JWT auth, product/category/order/delivery-zone/coupon CRUD, server-side
  price recalculation on every order (never trusts the frontend's totals), and role-based admin routes.
- **Admin dashboard**: product, category, order-status, and delivery-zone management (`/admin` — requires an
  admin account, e.g. the one created by `npm run seed`).

## What's intentionally left for you to finish

This is a strong, working foundation — not every one of the 40+ items in the original brief is fully built out
(e.g. wishlist UI, saved-address management UI, live JazzCash/Easypaisa API calls, image upload wiring in the
admin product form, password reset emails). The backend models, routes, and controllers for all of these
already exist — see `backend/README.md` — so extending the frontend to call them is straightforward.

## Design

Palette: deep red `#9E1B32`, dark red `#6F1024`, light pink `#F8D7DF`, soft pink `#FCECEF`, cream `#FFF9F5`.
Typography: Fraunces (display) + Manrope (body). Colors and fonts are defined once in
`frontend/tailwind.config.js`.
