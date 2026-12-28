import Link from "next/link";
import { business } from "@/lib/business";

export default function BusinessFooter() {
  return (
    <div lang="ko" className="mx-2 border-t border-neutral-700 px-0 pb-8 pt-6 text-[12px] leading-relaxed text-neutral-400 md:mx-4 md:pb-10 md:text-[13px]">
      <nav aria-label="쇼핑몰 정책" className="mb-4 flex flex-wrap gap-x-5 gap-y-2 text-neutral-100">
        <Link href="/terms" className="underline underline-offset-4">이용약관</Link>
        <Link href="/privacy" className="font-bold underline underline-offset-4">개인정보처리방침</Link>
        <Link href="/shipping-returns" className="underline underline-offset-4">배송·교환·환불 정책</Link>
      </nav>
      <div className="flex flex-wrap gap-x-5 gap-y-1">
        <span>상호명: {business.name}</span><span>대표자: {business.representative}</span><span>사업자등록번호: {business.registration}</span>
      </div>
      <p>사업장 주소: {business.address}</p>
      <div className="flex flex-wrap gap-x-5 gap-y-1">
        {business.telephone && <span>고객센터: <a href={`tel:${business.telephone}`}>{business.telephone}</a></span>}
        <span>이메일: <a href={`mailto:${business.email}`} className="underline underline-offset-2">{business.email}</a></span>
        {business.mailOrderRegistration && <span>통신판매업 신고번호: {business.mailOrderRegistration}</span>}
      </div>
    </div>
  );
}
