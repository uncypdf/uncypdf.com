import type { Metadata } from "next";
import ShopShell from "../components/shop/ShopShell";
import ShopGrid from "../components/shop/ShopGrid";
import { getShopProducts, isShopPreview } from "@/lib/shop-config";
export const metadata: Metadata = { title: "Shop | uncy.pdf", description: "Furniture and objects by uncy.pdf.", robots: isShopPreview() ? { index: false, follow: false } : undefined };
export default function ShopPage() {
  return <ShopShell title="Shop" subtitle="Furniture and objects for everyday life."><ShopGrid products={getShopProducts()} preview={isShopPreview()} /></ShopShell>;
}
