import type { Metadata } from "next";
import ShopShell from "../components/shop/ShopShell";
import CartContents from "../components/shop/CartContents";
import { getShopProducts, isShopPreview } from "@/lib/shop-config";
export const metadata: Metadata = { title: "Cart | uncy.pdf", robots: { index: false, follow: false } };
export default function CartPage() { return <ShopShell title="Cart"><CartContents products={getShopProducts()} preview={isShopPreview()} /></ShopShell>; }
