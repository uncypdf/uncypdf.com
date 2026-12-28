import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ShopShell from "../../components/shop/ShopShell";
import { getPortOneTestConfig } from "@/lib/portone-test";
export const metadata: Metadata = { title: "Payment Test | uncy.pdf", robots: { index: false, follow: false } };
export default async function CheckoutResult({ searchParams }: { searchParams: Promise<{ paymentId?: string; code?: string }> }) {
  if (!getPortOneTestConfig()) notFound();
  const params = await searchParams;
  const paymentId = typeof params.paymentId === "string" && /^t-[a-f0-9-]{36}$/.test(params.paymentId) ? params.paymentId : null;
  const returned = paymentId && !params.code;
  return <ShopShell title="Payment test"><section className="mx-auto max-w-xl rounded-md border border-neutral-700 p-6 text-center md:p-10"><h2 className="text-2xl font-black">{returned ? "테스트 결제창에서 돌아왔습니다." : "테스트 결제가 완료되지 않았습니다."}</h2><p className="mt-4 text-sm leading-relaxed text-neutral-300">결제창 응답만 확인하는 테스트입니다. 테스트 주문은 결제 요청 전 저장됩니다. 서버 결제 검증 및 실제 주문 처리는 진행되지 않습니다. 실제 결제 승인으로 표시하지 않습니다.</p>{paymentId && <p className="mt-4 break-all text-xs text-neutral-400">Test ID: {paymentId}</p>}<Link href="/checkout" className="mt-8 inline-block rounded-md bg-[#18bf45] px-6 py-3 font-bold text-black">Back to Checkout</Link></section></ShopShell>;
}
