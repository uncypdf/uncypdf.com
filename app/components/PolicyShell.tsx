import Header from "./Header";
import Footer from "./Footer";
import { business } from "@/lib/business";

export default function PolicyShell({ title, english, children }: { title: string; english: string; children: React.ReactNode }) {
  return <main className="min-h-screen bg-[#171716] px-[10px] py-[10px] text-neutral-100 md:px-3 md:py-3">
    <section className="rounded-md bg-[#009B46] px-4 py-4 text-black md:px-6 md:py-6"><Header /><div className="mx-auto max-w-5xl"><p className="mb-4 text-xs font-bold uppercase tracking-[0.18em]">{english}</p><h1 lang="ko" className="break-keep text-[40px] font-black leading-tight tracking-[-0.04em] sm:text-[64px] md:text-[90px]">{title}</h1></div></section>
    <article lang="ko" className="mx-auto max-w-3xl space-y-9 px-3 py-10 text-[15px] leading-[1.8] text-neutral-300 md:px-0 md:py-16 md:text-base">
      <p className="rounded-md border border-[#ffdd57]/40 p-4 text-sm text-[#ffdd57]">판매 준비 중 · 아래는 운영 및 심사를 위한 정책 초안입니다. 실제 판매 개시 전 배송비, 제작 기간, 개인정보 처리 서비스 등의 세부 사항을 확정하고 표시합니다.</p>
      <div className="space-y-1 text-sm text-neutral-400"><p>{business.name} / {business.brand}</p><p>문의: <a className="underline" href={`mailto:${business.email}`}>{business.email}</a>{business.telephone && ` · ${business.telephone}`}</p></div>
      {children}
    </article><Footer />
  </main>;
}
export function PolicySection({ heading, children }: { heading: string; children: React.ReactNode }) {
  return <section className="space-y-3 border-t border-neutral-800 pt-5"><h2 className="text-[20px] font-bold leading-tight text-neutral-100">{heading}</h2>{children}</section>;
}
