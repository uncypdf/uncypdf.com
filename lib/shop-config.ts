import { liveProducts, previewProducts } from "./shop-catalog";

// Real payment is deliberately not connected. Preview amounts never go live.
export function isShopPreview() {
  if (process.env.VERCEL_ENV === "production") return false;
  return process.env.NODE_ENV === "development" || process.env.VERCEL_ENV === "preview" || process.env.SHOP_DEMO === "1";
}

export function getShopProducts() {
  return isShopPreview() ? previewProducts : liveProducts;
}
