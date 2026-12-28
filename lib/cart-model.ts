export type CartItem = { slug: string; quantity: number };
export const MAX_QUANTITY = 20;

export function parseCart(raw: string): CartItem[] {
  try {
    const value: unknown = JSON.parse(raw);
    if (!Array.isArray(value)) return [];
    const items = new Map<string, number>();
    for (const item of value) {
      if (!item || typeof item.slug !== "string" || !/^[a-z0-9-]{1,80}$/.test(item.slug) || !Number.isInteger(item.quantity) || item.quantity <= 0) continue;
      items.set(item.slug, Math.min(MAX_QUANTITY, (items.get(item.slug) ?? 0) + item.quantity));
    }
    return [...items].map(([slug, quantity]) => ({ slug, quantity }));
  } catch {
    return [];
  }
}

export function changeQuantity(items: CartItem[], slug: string, quantity: number) {
  if (!Number.isFinite(quantity)) return items;
  const next = Math.max(0, Math.min(MAX_QUANTITY, Math.floor(quantity)));
  if (!next) return items.filter((item) => item.slug !== slug);
  if (items.some((item) => item.slug === slug)) return items.map((item) => item.slug === slug ? { slug, quantity: next } : item);
  return [...items, { slug, quantity: next }];
}
