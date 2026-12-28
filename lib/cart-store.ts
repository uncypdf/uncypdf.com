"use client";

import { useSyncExternalStore } from "react";
import { changeQuantity, parseCart } from "./cart-model";
const KEY = "uncypdf-shop-cart-v1";
const EVENT = "uncypdf-cart-update";
let fallback = "[]";

function snapshot() {
  try { return window.localStorage.getItem(KEY) ?? fallback; }
  catch { return fallback; }
}
function subscribe(callback: () => void) {
  window.addEventListener(EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}
function write(items: ReturnType<typeof parseCart>) {
  fallback = JSON.stringify(items);
  try { window.localStorage.setItem(KEY, fallback); } catch { /* Keep the cart in memory when storage is unavailable. */ }
  window.dispatchEvent(new Event(EVENT));
}
export function useCart() {
  const raw = useSyncExternalStore(subscribe, snapshot, () => "[]");
  return parseCart(raw);
}
export function setCartQuantity(slug: string, quantity: number) {
  write(changeQuantity(parseCart(snapshot()), slug, quantity));
}
export function addToCart(slug: string, quantity: number) {
  const items = parseCart(snapshot());
  write(changeQuantity(items, slug, (items.find((item) => item.slug === slug)?.quantity ?? 0) + quantity));
}
