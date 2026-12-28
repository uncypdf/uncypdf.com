# UNCY.PDF shop preview

Routes: `/shop`, `/shop/[slug]`, `/cart`, `/checkout`. Existing Collection stays separate.

- On a Vercel Preview deployment, during `next dev`, or with `SHOP_DEMO=1` at build time, the Shop uses existing Collection images with clearly labelled sample prices. The production catalog (`lib/shop-catalog.ts`, `liveProducts`) is empty until actual catalog content is approved. Never set `SHOP_DEMO=1` in production.
- The cart persists only product identifiers and quantities in browser storage. Checkout is a non-transmitting interface preview; it neither collects nor persists customer details, creates an order, nor charges a card.
- Chosen gateway: PortOne V2 with KICC (EasyPay). No merchant credentials or payment SDK are provisioned yet. Before enabling sales: approve product prices, images, specifications, stock, fulfillment costs and policy; complete merchant onboarding and payment review; add the persistent order backend and payment verification; connect approved test channel; verify server-calculated order totals, signatures/status, webhook deduplication, failure and cancellation handling, and only then turn on the approved live channel. No secrets should be put in the client bundle.

Local production-quality preview:

```
SHOP_DEMO=1 npm run build
SHOP_DEMO=1 npm start
```
