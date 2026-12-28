"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useCartLines, EmptyCart, OrderTotals } from "./CartContents";
import { formatWon, type ShopProduct } from "@/lib/shop-catalog";

const inputClass = "mt-2 w-full rounded-md border border-neutral-600 bg-[#222221] px-3 py-3 text-base text-white outline-none focus:border-[#18bf45]";
export default function CheckoutForm({ products, preview }: { products: ShopProduct[]; preview: boolean }) {
  const lines = useCartLines(products);
  const [reviewed, setReviewed] = useState(false);
  const subtotal = lines.reduce((sum, item) => sum + item.total, 0);
  if (!lines.length) return <EmptyCart />;
  // This is UI-only. No customer info is stored or transmitted, and payment is never called.
  function review(event: FormEvent<HTMLFormElement>) { event.preventDefault(); if (preview) setReviewed(true); }
  return <div className="grid items-start gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
    <form onSubmit={review} onChange={() => setReviewed(false)} className="space-y-8" lang="ko" autoComplete="off">
      <div className="flex justify-between border-b border-neutral-700 pb-4"><h2 className="text-2xl font-black tracking-tight">Guest Checkout</h2><Link href="/cart" className="text-sm underline">Edit cart</Link></div>
      <fieldset className="grid gap-4 sm:grid-cols-2"><legend className="mb-5 font-bold text-lg">01 / 주문자 정보</legend>
        <label className="text-sm">이름 <input className={inputClass} required placeholder="테스트 구매자" maxLength={80} /></label>
        <label className="text-sm">휴대폰 <input className={inputClass} required type="tel" placeholder="010-0000-0000" maxLength={20} /></label>
        <label className="text-sm sm:col-span-2">이메일 <input className={inputClass} required type="email" placeholder="test@example.com" maxLength={160} /></label>
      </fieldset>
      <fieldset className="grid gap-4"><legend className="mb-5 font-bold text-lg">02 / 배송지 정보</legend>
        <label className="text-sm max-w-[200px]">우편번호 <input className={inputClass} required inputMode="numeric" pattern="[0-9]{5}" placeholder="00000" maxLength={5} /></label>
        <label className="text-sm">기본 주소 <input className={inputClass} required placeholder="테스트 주소" maxLength={200} /></label>
        <label className="text-sm">상세 주소 <input className={inputClass} placeholder="동·호수 등" maxLength={200} /></label>
        <label className="text-sm">배송 메모 (선택) <textarea className={inputClass} rows={3} placeholder="배송 시 요청사항" maxLength={200} /></label>
      </fieldset>
      <fieldset className="space-y-3"><legend className="mb-5 font-bold text-lg">03 / 결제 수단</legend>
        {[['card','신용·체크카드'], ['naver','네이버페이'], ['kakao','카카오페이'], ['toss','토스페이'], ['transfer','계좌이체']].map(([id,label]) => <label key={id} className="flex cursor-pointer items-center gap-3 rounded-md border border-neutral-600 p-4 text-sm has-[:checked]:border-[#18bf45]"><input type="radio" name="paymentMethod" value={id} defaultChecked={id === 'card'} className="accent-[#18bf45]" />{label}</label>)}
        <p className="text-xs leading-relaxed text-neutral-400">PortOne / KICC 연동 준비 중입니다. 가맹점 계약 및 상품 정보 확정 이후 실제 결제를 연결합니다.</p>
      </fieldset>
      <button type="submit" disabled={!preview} className="w-full rounded-md bg-[#18bf45] py-4 font-black text-black hover:bg-[#35d95d] disabled:opacity-40">{preview ? '테스트 주문서 확인' : '결제 준비 중'}</button>
      {reviewed && <div role="status" className="rounded-md border border-[#18bf45] p-4 text-sm leading-relaxed text-[#8de3a3]">테스트 주문서가 확인되었습니다. 실제 주문 생성, 개인정보 전송 및 결제는 이루어지지 않았습니다.</div>}
      <p className="text-xs text-neutral-400">실제 개인정보가 아닌 테스트 정보를 입력해 주세요.</p>
    </form>
    <aside className="rounded-md border border-neutral-700 p-5 md:p-7 lg:sticky lg:top-8"><h2 className="mb-5 text-2xl font-black tracking-tight">Order Summary</h2><div className="mb-6 divide-y divide-neutral-800">{lines.map(({ product, quantity, total }) => <div key={product.slug} className="flex items-center gap-3 py-3"><div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-md bg-neutral-800"><Image src={product.image} alt={product.title} fill sizes="64px" className="object-cover" /></div><div className="min-w-0 flex-1"><Link href={`/shop/${product.slug}`} className="font-bold hover:underline">{product.title}</Link><p className="text-xs text-neutral-400">Qty {quantity}</p></div><span className="text-sm font-medium tabular-nums">{formatWon(total)}</span></div>)}</div><OrderTotals subtotal={subtotal} preview={preview} /></aside>
  </div>;
}
