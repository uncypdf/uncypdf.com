import { getPortOneTestConfig } from "@/lib/portone-test";
import { ordersEnabled, quoteTestOrder, saveTestOrder } from "@/lib/shop-orders";

export async function POST(request: Request) {
  const config = getPortOneTestConfig();
  if (!config) return Response.json({ error: "테스트 결제 채널이 설정되지 않았습니다." }, { status: 403 });
  if (!ordersEnabled()) return Response.json({ error: "테스트 주문 DB가 연결되지 않았습니다." }, { status: 503 });
  let body: unknown;
  try {
    // The client submits product identifiers, quantities, an idempotency key and validated synthetic contact values only.
    const raw = await request.text();
    if (raw.length > 8192) return Response.json({ error: "요청이 너무 큽니다." }, { status: 413 });
    body = JSON.parse(raw);
  } catch { return Response.json({ error: "상품 요청이 올바르지 않습니다." }, { status: 400 }); }
  const quoted = quoteTestOrder(body);
  if (!quoted) return Response.json({ error: "상품·수량 또는 테스트 주문자 정보가 올바르지 않습니다. 테스트 기본값을 사용해 주세요." }, { status: 400 });
  try {
    const order = await saveTestOrder(quoted);
    if (!order) return Response.json({ error: "장바구니가 변경되었습니다. 결제를 다시 시도해 주세요." }, { status: 409 });
    return Response.json({
      ...config, paymentId: order.payment_id, orderName: "UNCY.PDF TEST ORDER",
      totalAmount: order.total_amount, currency: "KRW", payMethod: "CARD",
    }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    // Never include connection strings or database errors in the client response.
    console.error("shop_test_order_save_failed");
    return Response.json({ error: "주문 저장에 실패했습니다. 결제는 요청되지 않았습니다." }, { status: 503 });
  }
}
