"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useRef, type FormEvent } from "react";
import type { PaymentRequest } from "@portone/browser-sdk/v2";
import { useCartLines, EmptyCart, OrderTotals } from "./CartContents";
import { formatWon, type ShopProduct } from "@/lib/shop-catalog";
import { TEST_CONTACT, parseTestContact } from "@/lib/shop-test-contact";

const inputClass = "mt-2 w-full rounded-md border border-neutral-600 bg-[#222221] px-3 py-3 text-base text-white outline-none focus:border-[#18bf45]";
export default function CheckoutForm({ products, preview, testEnabled }: { products: ShopProduct[]; preview: boolean; testEnabled: boolean }) {
  const lines = useCartLines(products);
  const formRef = useRef<HTMLFormElement>(null);
  const [reviewed, setReviewed] = useState(false);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const inFlight = useRef(false);
  const requestKey = useRef<{ cart: string; id: string } | null>(null);
  const subtotal = lines.reduce((sum, item) => sum + item.total, 0);
  if (!lines.length) return <EmptyCart />;
  // Preview only: reject anything except explicit synthetic test contact values.
  async function review(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!preview || inFlight.current) return;
    if (!testEnabled) { setReviewed(true); return; }
    const fields = new FormData(event.currentTarget);
    const buyer = parseTestContact(Object.fromEntries(Object.keys(TEST_CONTACT).map(key => [key, fields.get(key)])));
    if (!buyer) { setStatus("미리보기에서는 제공된 테스트 정보만 저장합니다. ‘테스트 정보 자동입력’을 눌러 다시 진행해 주세요."); return; }
    inFlight.current = true;
    setBusy(true);
    setStatus("");
    try {
      const items = lines.map(({ product, quantity }) => ({ slug: product.slug, quantity }));
      const cart = JSON.stringify([items, buyer]);
      if (!requestKey.current || requestKey.current.cart !== cart) requestKey.current = { cart, id: crypto.randomUUID() };
      const response = await fetch("/api/shop/test-payment", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ items, buyer, requestId: requestKey.current.id }) });
      if (!response.ok) {
        setStatus("테스트 주문을 저장하지 못했습니다. 결제는 요청되지 않았습니다.");
        return;
      }
      const request = await response.json() as PaymentRequest;
      if (request.totalAmount !== subtotal || request.payMethod !== "CARD") throw new Error("결제금액이 일치하지 않습니다.");
      const PortOne = await import("@portone/browser-sdk/v2");
      setStatus(`테스트 주문 저장 완료: ${request.paymentId}. 결제 승인 검증은 아직 연결되지 않았습니다.`);
      requestKey.current = null; // An opened payment attempt has a unique order ID.
      const result = await PortOne.requestPayment({ ...request, redirectUrl: `${window.location.origin}/checkout/result`, customer: { fullName: buyer.name, email: buyer.email, phoneNumber: buyer.phone.replaceAll("-", "") } });
      if (!result) return; // Mobile redirect is handled by /checkout/result.
      if (result.code) { setStatus("테스트 결제창이 닫혔거나 완료되지 않았습니다. 저장된 주문은 결제 미확인 상태입니다."); return; }
      setStatus("테스트 결제창 응답을 받았습니다. 서버 확인 전으로, 테스트 주문만 저장되며 결제 완료로 처리하지 않습니다.");
    } catch {
      setStatus("테스트 결제창을 열지 못했습니다. 저장된 주문은 결제 미확인 상태입니다.");
    } finally { inFlight.current = false; setBusy(false); }
  }
  return <div className="grid items-start gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
    <form ref={formRef} onSubmit={review} onChange={() => setReviewed(false)} className="space-y-8" lang="ko" autoComplete="off">
      <div className="flex justify-between border-b border-neutral-700 pb-4"><h2 className="text-2xl font-black tracking-tight">Guest Checkout</h2><Link href="/cart" className="text-sm underline">Edit cart</Link></div>
      {preview && <div className="flex flex-wrap items-center justify-between gap-3 rounded border border-neutral-700 p-3 text-sm"><span className="text-neutral-300">테스트 연락처만 저장됩니다.</span><button type="button" className="rounded border border-[#18bf45] px-3 py-2 text-[#18bf45]" onClick={() => { const form = formRef.current; if (form) for (const [key,value] of Object.entries(TEST_CONTACT)) { const field = form.elements.namedItem(key); if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) field.value = value; } setStatus(""); }}>테스트 정보 자동입력</button></div>}
      <fieldset disabled={!preview} className="grid gap-4 sm:grid-cols-2 disabled:opacity-60"><legend className="mb-5 font-bold text-lg">01 / 주문자 정보</legend>
        <label className="text-sm">이름 <input className={inputClass} name="name" required placeholder="테스트 구매자" defaultValue={preview ? TEST_CONTACT.name : ""} maxLength={80} /></label>
        <label className="text-sm">휴대폰 <input className={inputClass} name="phone" required type="tel" placeholder="010-0000-0000" defaultValue={preview ? TEST_CONTACT.phone : ""} maxLength={20} /></label>
        <label className="text-sm sm:col-span-2">이메일 <input className={inputClass} name="email" required type="email" placeholder="test@example.com" defaultValue={preview ? TEST_CONTACT.email : ""} maxLength={160} /></label>
      </fieldset>
      <fieldset disabled={!preview} className="grid gap-4 disabled:opacity-60"><legend className="mb-5 font-bold text-lg">02 / 배송지 정보</legend>
        <label className="text-sm max-w-[200px]">우편번호 <input className={inputClass} name="postalCode" required inputMode="numeric" pattern="[0-9]{5}" placeholder="00000" defaultValue={preview ? TEST_CONTACT.postalCode : ""} maxLength={5} /></label>
        <label className="text-sm">기본 주소 <input className={inputClass} name="address" required placeholder="테스트 주소" defaultValue={preview ? TEST_CONTACT.address : ""} maxLength={200} /></label>
        <label className="text-sm">상세 주소 <input className={inputClass} name="addressDetail" placeholder="동·호수 등" defaultValue={preview ? TEST_CONTACT.addressDetail : ""} maxLength={200} /></label>
        <label className="text-sm">배송 메모 (선택) <textarea className={inputClass} name="memo" rows={3} placeholder="배송 시 요청사항" defaultValue={preview ? TEST_CONTACT.memo : ""} maxLength={200} /></label>
      </fieldset>
      <fieldset disabled={!preview} className="space-y-3 disabled:opacity-60"><legend className="mb-5 font-bold text-lg">03 / 결제 수단</legend>
        {[['card','신용·체크카드'], ['naver','네이버페이'], ['kakao','카카오페이'], ['toss','토스페이'], ['transfer','계좌이체']].map(([id,label]) => <label key={id} className="flex cursor-pointer items-center gap-3 rounded-md border border-neutral-600 p-4 text-sm has-[:checked]:border-[#18bf45]"><input type="radio" name="paymentMethod" value={id} defaultChecked={id === 'card'} disabled={testEnabled && id !== "card"} className="accent-[#18bf45]" />{label}</label>)}
        <p className="text-xs leading-relaxed text-neutral-400">{testEnabled ? "PortOne / KICC 카드 테스트 연동입니다. 실제 상품 주문·정산은 연결하지 않았으며, 나머지 결제수단은 승인 후 활성화합니다." : "PortOne / KICC 연동 준비 중입니다. 가맹점 계약 및 상품 정보 확정 이후 실제 결제를 연결합니다."}</p>
      </fieldset>
      <p className="text-xs leading-relaxed text-neutral-400"><Link href="/terms" className="underline">이용약관</Link> · <Link href="/privacy" className="underline">개인정보처리방침</Link> · <Link href="/shipping-returns" className="underline">배송·환불 정책</Link></p>
      <button type="submit" disabled={!preview || busy} className="w-full rounded-md bg-[#18bf45] py-4 font-black text-black hover:bg-[#35d95d] disabled:opacity-40">{busy ? '결제창 연결 중...' : testEnabled ? '테스트 카드 결제창 열기' : preview ? '테스트 주문서 확인' : '결제 준비 중'}</button>
      {status && <div role="status" className="rounded-md border border-neutral-500 p-4 text-sm leading-relaxed text-neutral-200">{status}</div>}
      {reviewed && <div role="status" className="rounded-md border border-[#18bf45] p-4 text-sm leading-relaxed text-[#8de3a3]">테스트 주문서가 확인되었습니다. 실제 주문 생성, 개인정보 전송 및 결제는 이루어지지 않았습니다.</div>}
      <p className="text-xs text-neutral-400">{preview ? "실제 개인정보가 아닌 테스트 정보를 입력해 주세요." : "현재는 판매 준비 중으로 주문자 정보가 입력되거나 저장되지 않습니다."}</p>
    </form>
    <aside className="rounded-md border border-neutral-700 p-5 md:p-7 lg:sticky lg:top-8"><h2 className="mb-5 text-2xl font-black tracking-tight">Order Summary</h2><div className="mb-6 divide-y divide-neutral-800">{lines.map(({ product, quantity, total }) => <div key={product.slug} className="flex items-center gap-3 py-3"><div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-md bg-neutral-800"><Image src={product.image} alt={product.title} fill sizes="64px" className="object-cover" /></div><div className="min-w-0 flex-1"><Link href={`/shop/${product.slug}`} className="font-bold hover:underline">{product.title}</Link><p className="text-xs text-neutral-400">Qty {quantity}</p></div><span className="text-sm font-medium tabular-nums">{formatWon(total)}</span></div>)}</div><OrderTotals subtotal={subtotal} preview={preview} /></aside>
  </div>;
}
