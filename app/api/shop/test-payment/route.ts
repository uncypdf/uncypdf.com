import { randomUUID } from "node:crypto";
import { getPortOneTestConfig } from "@/lib/portone-test";
import { previewProducts } from "@/lib/shop-catalog";
import { MAX_QUANTITY } from "@/lib/cart-model";

export async function POST(request: Request) {
  const config = getPortOneTestConfig();
  if (!config) return Response.json({ error: "테스트 결제 채널이 설정되지 않았습니다." }, { status: 403 });
  let body: unknown;
  try { body = await request.json(); } catch { return Response.json({ error: "상품 요청이 올바르지 않습니다." }, { status: 400 }); }
  const items = (body as { items?: unknown } | null)?.items;
  if (!Array.isArray(items) || !items.length || items.length > previewProducts.length) return Response.json({ error: "장바구니를 확인해 주세요." }, { status: 400 });
  const slugs = new Set<string>();
  let totalAmount = 0;
  for (const raw of items) {
    if (!raw || typeof raw.slug !== "string" || !Number.isInteger(raw.quantity) || raw.quantity < 1 || raw.quantity > MAX_QUANTITY || slugs.has(raw.slug)) return Response.json({ error: "상품 또는 수량이 올바르지 않습니다." }, { status: 400 });
    const product = previewProducts.find(p => p.slug === raw.slug);
    if (!product) return Response.json({ error: "상품을 찾을 수 없습니다." }, { status: 400 });
    slugs.add(raw.slug);
    totalAmount += product.price * raw.quantity;
  }
  return Response.json({
    ...config,
    paymentId: `t-${randomUUID()}`,
    orderName: "UNCY.PDF TEST ORDER",
    totalAmount,
    currency: "KRW",
    payMethod: "CARD",
  }, { headers: { "Cache-Control": "no-store" } });
}
