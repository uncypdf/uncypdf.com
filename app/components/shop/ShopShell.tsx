import Link from "next/link";
import Header from "../Header";
import Footer from "../Footer";
import CartLink from "./CartLink";
import { isShopPreview } from "@/lib/shop-config";

export default function ShopShell({ title, children, subtitle }: { title: string; children: React.ReactNode; subtitle?: string }) {
  return (
    <main className="min-h-screen bg-[#171716] px-[10px] py-[10px] text-neutral-100 md:px-3 md:py-3">
      <section className="rounded-md bg-[#009B46] px-4 py-4 text-black md:px-6 md:py-6">
        <Header />
        <div className="mx-auto max-w-6xl">
          <div className="mb-6 flex items-center justify-between gap-3 text-[12px] font-bold uppercase tracking-[0.12em]">
            <Link href="/shop" className="underline underline-offset-4">UNCY.PDF / Shop</Link>
            <CartLink />
          </div>
          <h1 className="break-words text-[64px] font-black leading-[0.9] tracking-[-0.075em] sm:text-[94px] md:text-[140px]">{title}</h1>
          {subtitle && <p className="mt-5 max-w-xl text-[17px] font-medium leading-snug md:text-[24px]">{subtitle}</p>}
        </div>
      </section>
      {isShopPreview() && <div className="mx-auto mt-4 max-w-6xl rounded-md border border-[#ffdd57]/40 px-4 py-3 text-xs leading-relaxed text-[#ffdd57]" role="status">SHOP PREVIEW / 샘플 상품·가격으로 구성한 미리보기입니다. 실제 구매 및 결제는 진행되지 않습니다.</div>}
      <div className="mx-auto max-w-6xl py-8 md:py-14">{children}</div>
      <Footer />
    </main>
  );
}
