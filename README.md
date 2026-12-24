# LocalForge Web & AI

Public agency site for LocalForge Web & AI, run by Devon Johnson. Local trade businesses can preview a site, ask the built-in assistant, order a package, and submit setup details.

## Run locally

```bash
npm install
npm start
```

The site listens on [http://localhost:3000](http://localhost:3000).

## Self-serve flow

- Instant preview: [http://localhost:3000/demo](http://localhost:3000/demo)
- Direct preview links: `/demo?name=...&trade=...&city=...&phone=...`
- Checkout: [http://localhost:3000/order](http://localhost:3000/order)
- Onboarding: [http://localhost:3000/onboarding](http://localhost:3000/onboarding)
- Terms: [http://localhost:3000/terms](http://localhost:3000/terms)
- Privacy: [http://localhost:3000/privacy](http://localhost:3000/privacy)

Checkout requires agreement to the Terms of Service. Checkout supports pay-in-full, a 3-month plan, and a 12-week plan. Cash App, Bitcoin, Solana, and USDC on Solana are wired with built-in payout defaults. Set `CASHAPP_HANDLE`, `BTC_ADDRESS`, `SOL_ADDRESS`, or `USDC_ADDRESS` to override those defaults. Packages are Starter Website $49.99, Pro Website + Domain & Email $99.99, and Full Setup + 24/7 AI Assistant $149.99, with optional $99/mo AI after the included first month. Stripe Payment Links use `STRIPE_PAYMENT_LINK_STARTER`, `STRIPE_PAYMENT_LINK_STARTER_SETUP`, and `STRIPE_PAYMENT_LINK_AI_SETUP`. Venmo, Zelle, and PayPal use `VENMO_HANDLE`, `ZELLE_HANDLE`, and `PAYPAL_HANDLE`. Methods without a link or handle stay available on request.

## Leads

- Free demo intake: `POST /api/leads`
- Order setup: `POST /api/onboarding`
- Inbox: [http://localhost:3000/leads](http://localhost:3000/leads)

On first start, the server writes an admin token to `data/admin-token.txt` unless `ADMIN_TOKEN` is set. Open `/leads` and paste that token to view demo requests and order onboarding separately.

## Stack

- Static HTML, CSS, and JavaScript
- Express API
- SQLite via Node's built-in `node:sqlite`
- Built-in chat engine, with optional OpenAI-compatible API via env
