"use client";
import Link from "next/link";
import { useCart } from "@/lib/cart-store";
export default function CartLink() {
  const quantity = useCart().reduce((sum, item) => sum + item.quantity, 0);
  return <Link href="/cart" className="rounded-full border border-black px-4 py-2 hover:bg-black hover:text-[#009B46]" aria-label={`Cart, ${quantity} items`}>Cart ({quantity})</Link>;
}
