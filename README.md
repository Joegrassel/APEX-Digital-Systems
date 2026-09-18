# APEX Digital Systems

Shop app for APEX Digital Systems (catalog, product pages, cart, library, Stripe).

This repository is the APEX shop source of truth. It is not the old Social Stream / Digital-Asset-Store Vite storefront.

## Stack
- Vite + React 19 + TanStack Router / Start
- Tailwind
- Stripe payment links + webhook
- PGlite / Postgres + Kysely

## Run
```bash
npm install
npm run dev
```

Do not commit secrets. Set Stripe keys in environment variables, not in the repo.
