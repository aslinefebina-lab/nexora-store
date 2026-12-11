# NEXORA Store

React + Vite + Tailwind storefront.

## Run locally

1. Install Node.js 20.19+ or 22.12+.
2. Open this folder in a terminal.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL printed by Vite.

## Features in this delivery

- Product catalogue with search, category collections and price sorting
- Product detail view
- Register and sign in
- Wishlist saved in browser localStorage
- Shopping cart saved in browser localStorage
- Buy now and checkout flow
- Order history and basic order status tracking
- Account details and Help Centre
- Responsive React/Tailwind layout

## Demo mode and important backend note

When `VITE_API_BASE_URL` is blank, the storefront uses a browser-local demo data adapter. Create an account in the app and then sign in with that email and password. Orders, wishlist and cart are saved in the current browser only. Demo accounts are not secure production authentication; do not use real passwords or sensitive personal data.

The uploaded project did not contain the PHP API source folder (`nexora-server` / `shop-api`). Therefore this delivery cannot provide real server-side registration, password hashing, multi-device accounts, shared order records, admin product management or live delivery updates. Those require the PHP + MySQL API described in the assignment, deployed on a PHP-capable host (not Vercel). Vercel hosts the React frontend.

To connect a real API, copy `.env.example` to `.env.local`, set `VITE_API_BASE_URL` to the deployed PHP API base URL (for example `https://your-domain.com/nexora-server`), then redeploy. The PHP API must implement the endpoints expected by `src/lib/api.js` and return JSON in the documented shape.

## Database

`database.sql` is included as the supplied MySQL schema and seed data. Import it into MySQL/phpMyAdmin after creating `shop_db`.

## Build

- `npm run build`
- `npm run preview`

Before production use, configure and test the PHP API, CORS, HTTPS, secure token handling, stock validation and payment/shipping integrations.
