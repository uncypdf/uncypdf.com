"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { addToCart, useCart } from "@/lib/cart-store";
import { MAX_QUANTITY } from "@/lib/cart-model";
import { formatWon, type ShopProduct } from "@/lib/shop-catalog";
export default function BuyPanel({ product, preview }: { product: ShopProduct; preview: boolean }) {
  const router = useRouter();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const inCart = useCart().find((item) => item.slug === product.slug)?.quantity ?? 0;
  const remaining = Math.max(0, MAX_QUANTITY - inCart);
  const selected = Math.min(quantity, Math.max(1, remaining));
  const disabled = remaining === 0;
  return <div className="border-y border-neutral-700 py-6">
    <div className="flex items-baseline justify-between gap-3"><p className="text-2xl font-bold">{formatWon(product.price)}</p>{preview && <span className="text-xs text-neutral-400">판매가 / Price</span>}</div>
    <div className="mt-6 flex items-center justify-between gap-4"><span className="text-sm text-neutral-300">Quantity / 수량</span><div className="flex items-center rounded-md border border-neutral-600"><button type="button" aria-label="Decrease quantity" disabled={selected <= 1} onClick={() => { setQuantity(Math.max(1, selected - 1)); setAdded(false); }} className="h-11 w-11 disabled:opacity-30">−</button><span className="min-w-8 text-center tabular-nums" aria-live="polite">{selected}</span><button type="button" aria-label="Increase quantity" disabled={selected >= remaining} onClick={() => { setQuantity(selected + 1); setAdded(false); }} className="h-11 w-11 disabled:opacity-30">+</button></div></div>
    <button type="button" disabled={disabled} onClick={() => { addToCart(product.slug, selected); setAdded(true); }} className="mt-5 w-full rounded-md bg-[#18bf45] py-4 font-black text-black hover:bg-[#35d95d] disabled:cursor-not-allowed disabled:opacity-40">Add to Cart / 장바구니</button>
    <button type="button" disabled={disabled} onClick={() => { addToCart(product.slug, selected); router.push("/checkout"); }} className="mt-2 w-full rounded-md border border-neutral-500 py-4 font-bold hover:bg-neutral-100 hover:text-black disabled:opacity-40">{preview ? "Checkout / 구매하기" : "Checkout / 주문서 보기"}</button>
    {added && <p role="status" className="mt-4 text-sm text-[#8de3a3]">장바구니에 담았어요. <Link href="/cart" className="underline">View Cart →</Link></p>}
    {remaining === 0 && <p className="mt-3 text-xs text-neutral-400">장바구니 상품별 수량 한도에 도달했습니다.</p>}
    {!preview && <p className="mt-4 text-xs text-neutral-400">판매 준비 중입니다. 장바구니와 주문서만 확인할 수 있으며 실제 주문·결제는 진행되지 않습니다.</p>}
  </div>;
}
