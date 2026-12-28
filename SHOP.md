# UNCY.PDF shop preview

Routes: `/shop`, `/shop/[slug]`, `/cart`, `/checkout`. Existing Collection stays separate.

- The owner approved cupholder (280,000), bookstand (150,000), and flower vase (450,000) as the first catalog. Preview uses the same product prices. Production pages display the catalog and support a locally saved cart and read-only checkout layout. Personal information fields and checkout submission are disabled; no orders or payments can be initiated. Never set `SHOP_DEMO=1` in production.
- The cart persists only product identifiers and quantities in browser storage. Checkout is a non-transmitting interface preview; it neither collects nor persists customer details, creates an order, nor charges a card.
- Chosen gateway: PortOne V2 with KICC (EasyPay). No merchant credentials or payment SDK are provisioned yet. Before enabling sales: approve product prices, images, specifications, stock, fulfillment costs and policy; complete merchant onboarding and payment review; add the persistent order backend and payment verification; connect approved test channel; verify server-calculated order totals, signatures/status, webhook deduplication, failure and cancellation handling, and only then turn on the approved live channel. No secrets should be put in the client bundle.

Local production-quality preview:

```
SHOP_DEMO=1 npm run build
SHOP_DEMO=1 npm start
```

## PortOne KICC test mode

Set `PORTONE_TEST_MODE=1`, `PORTONE_TEST_STORE_ID` (PortOne `store-...`), and `PORTONE_TEST_CHANNEL_KEY` (the KICC **test** channel, `channel-key-...`) for Preview environment only. Rebuild Preview after editing these settings. The test checkout calculates the sample order amount in a route handler, requests the KICC card test window and displays an explicitly unverified return state. No customer form data is sent; only dummy contact data are supplied to the test PG. No real orders are stored, payment status is not trusted, and production explicitly rejects this route. Never use live channel credentials here. Real checkout requires an order DB, server API secret, server-side payment verification and webhook reconciliation, approved catalog and PG registration. API secrets belong in server environment variables, not in the public repo.

Policy pages are drafts until the owner confirms contact, shipping, return terms and actual privacy handling (including provider contracts, retention, and international transfers). The registration certificate and private identifiers must never be uploaded to this repository.

Public seller data is configured server-side via `SHOP_BUSINESS_NAME`, `SHOP_BUSINESS_REPRESENTATIVE`, `SHOP_BUSINESS_REGISTRATION`, `SHOP_BUSINESS_ADDRESS`, `SHOP_BUSINESS_EMAIL`, `SHOP_BUSINESS_TELEPHONE`, `SHOP_MAIL_ORDER_REGISTRATION`. Populate only owner-approved public data at the hosting provider, not in the public repository. Rebuild after configuration.
