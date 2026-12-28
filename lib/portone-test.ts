import { isShopPreview } from "./shop-config";

// This module is used only by Server Components and route handlers. Test client IDs
// may be sent to the browser; no live channel or API secret is used in this flow.
export function getPortOneTestConfig() {
  const storeId = process.env.PORTONE_TEST_STORE_ID?.trim();
  const channelKey = process.env.PORTONE_TEST_CHANNEL_KEY?.trim();
  if (process.env.VERCEL_ENV === "production" || !isShopPreview() || process.env.PORTONE_TEST_MODE !== "1") return null;
  if (!storeId || !/^store-[a-zA-Z0-9-]+$/.test(storeId) || !channelKey || !/^channel-key-[a-zA-Z0-9-]+$/.test(channelKey)) return null;
  return { storeId, channelKey };
}
