// Carrier-neutral manual shipping administration; no external booking/dispatch or API calls.
export const CARRIERS = [
  { code: "cj", label: "CJ대한통운", url: "https://www.cjlogistics.com/ko/tool/parcel/tracking" },
  { code: "epost", label: "우체국택배", url: "https://service.epost.go.kr/iservice/usr/trace/usrtrc001k01.jsp" },
  { code: "lotte", label: "롯데택배", url: "https://www.lotteglogis.com/" },
  { code: "hanjin", label: "한진택배", url: "https://www.hanjin.com/" },
  { code: "logen", label: "로젠택배", url: "https://www.ilogen.com/" },
  { code: "kyungdong", label: "경동택배", url: "https://kdexp.com/" },
  { code: "direct", label: "직접배송", url: null },
] as const;
export const FULFILLMENT_STATES = [
  { code: "not_started", label: "출고 전" },
  { code: "preparing", label: "배송 준비 중" },
  { code: "shipped", label: "배송 중" },
  { code: "delivered", label: "배송 완료" },
] as const;
export type Shipment = { carrier: string | null; tracking: string | null; state: typeof FULFILLMENT_STATES[number]["code"] };

export function parseTestShipment(input: { carrier: unknown; tracking: unknown; state: unknown }): Shipment | null {
  if (typeof input.carrier !== "string" || typeof input.tracking !== "string" || typeof input.state !== "string") return null;
  const carrier = input.carrier || null;
  if (carrier && !CARRIERS.some(c => c.code === carrier)) return null;
  const raw = input.tracking.trim();
  // Preview cannot accept real shipment identifiers. The sample is synthetic by design.
  if (raw && (raw.length > 24 || !/^[0-9 -]+$/.test(raw))) return null;
  const tracking = raw.replace(/[ -]/g,"") || null;
  if (tracking && !/^000000[0-9]{4,9}$/.test(tracking)) return null;
  const state = FULFILLMENT_STATES.find(s => s.code === input.state)?.code;
  if (!state || (!carrier && tracking) || (carrier === "direct" && tracking)) return null;
  if ((state === "shipped" || state === "delivered") && (!carrier || (carrier !== "direct" && !tracking))) return null;
  return { carrier, tracking, state };
}
