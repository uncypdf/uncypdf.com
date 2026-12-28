"use client";
import Image from "next/image";
import Link from "next/link";
import { useCart, setCartQuantity } from "@/lib/cart-store";
import { MAX_QUANTITY } from "@/lib/cart-model";
import { formatWon, type ShopProduct } from "@/lib/shop-catalog";

export function useCartLines(products: ShopProduct[]) {
  const cart = useCart();
  return cart.flatMap((item) => {
    const product = products.find((product) => product.slug === item.slug);
    return product ? [{ product, quantity: item.quantity, total: product.price * item.quantity }] : [];
  });
}
export function EmptyCart() {
  return <div className="rounded-md border border-neutral-800 px-5 py-20 text-center"><p className="text-2xl font-bold">Your cart is empty.</p><p className="mt-2 text-neutral-400">장바구니가 비어 있습니다.</p><Link href="/shop" className="mt-8 inline-block rounded-md bg-[#18bf45] px-7 py-3 font-bold text-black">Continue Shopping</Link></div>;
}
export function OrderTotals({ subtotal, preview }: { subtotal: number; preview: boolean }) {
  return <dl className="space-y-4 text-sm">
    <div className="flex justify-between gap-2"><dt className="text-neutral-400">Subtotal / 상품금액</dt><dd>{formatWon(subtotal)}</dd></div>
    <div className="flex justify-between gap-2"><dt className="text-neutral-400">Shipping / 배송비</dt><dd>{preview ? "확정 전 (합계 제외)" : "확정 예정"}</dd></div>
    <div className="flex items-baseline justify-between gap-2 border-t border-neutral-700 pt-4"><dt className="font-bold">{preview ? "Product total / 상품 합계" : "상품 합계"}</dt><dd className="text-xl font-bold tabular-nums">{formatWon(subtotal)}</dd></div>
  </dl>;
}
export default function CartContents({ products, preview }: { products: ShopProduct[]; preview: boolean }) {
  const lines = useCartLines(products);
  if (!lines.length) return <EmptyCart />;
  const subtotal = lines.reduce((sum, item) => sum + item.total, 0);
  return <div className="grid items-start gap-8 lg:grid-cols-[1.4fr_0.6fr] lg:gap-12">
    <div><div className="border-b border-neutral-700 pb-4 text-xs uppercase tracking-widest text-neutral-400">Your selection / {lines.reduce((n, item) => n + item.quantity, 0)} items</div>
      {lines.map(({ product, quantity, total }) => <div key={product.slug} className="grid grid-cols-[88px_minmax(0,1fr)] gap-4 border-b border-neutral-700 py-5 sm:grid-cols-[112px_minmax(0,1fr)]">
        <Link href={`/shop/${product.slug}`} className="relative aspect-[4/5] overflow-hidden rounded-md bg-neutral-800"><Image src={product.image} alt={product.title} fill sizes="112px" className="object-cover" /></Link>
        <div className="min-w-0"><div className="flex flex-wrap items-start justify-between gap-2"><Link href={`/shop/${product.slug}`} className="text-xl font-black tracking-tight hover:underline">{product.title}</Link><p className="font-bold tabular-nums">{formatWon(total)}</p></div><p className="mt-1 text-xs text-neutral-400">{formatWon(product.price)} / each</p><div className="mt-4 flex flex-wrap items-center justify-between gap-2"><div className="flex items-center rounded-md border border-neutral-600"><button type="button" disabled={quantity <= 1} onClick={() => setCartQuantity(product.slug, quantity - 1)} aria-label={`Decrease ${product.title} quantity`} className="h-10 w-10 disabled:opacity-30">−</button><span className="min-w-7 text-center tabular-nums" aria-live="polite">{quantity}</span><button type="button" disabled={quantity >= MAX_QUANTITY} onClick={() => setCartQuantity(product.slug, quantity + 1)} aria-label={`Increase ${product.title} quantity`} className="h-10 w-10 disabled:opacity-30">+</button></div><button type="button" aria-label={`Remove ${product.title}`} onClick={() => setCartQuantity(product.slug, 0)} className="py-2 text-xs text-neutral-400 underline hover:text-white">Remove</button></div></div>
      </div>)}
      <Link href="/shop" className="mt-6 inline-block text-sm underline underline-offset-4">← Continue Shopping</Link>
    </div>
    <aside className="rounded-md border border-neutral-700 p-5 md:p-7"><h2 className="mb-6 text-2xl font-black tracking-tight">Order Summary</h2><OrderTotals subtotal={subtotal} preview={preview} /><Link href="/checkout" className="mt-6 block rounded-md bg-[#18bf45] py-4 text-center font-black text-black hover:bg-[#35d95d]">{preview ? "Checkout / 주문하기" : "Checkout / 주문서 보기"}</Link></aside>
  </div>;
}
