import type { Metadata } from "next";
import ShopShell from "../components/shop/ShopShell";
import CheckoutForm from "../components/shop/CheckoutForm";
import { getShopProducts, isShopPreview } from "@/lib/shop-config";
export const metadata: Metadata = { title: "Checkout | uncy.pdf", robots: { index: false, follow: false } };
export default function CheckoutPage() { return <ShopShell title="Checkout"><CheckoutForm products={getShopProducts()} preview={isShopPreview()} /></ShopShell>; }
