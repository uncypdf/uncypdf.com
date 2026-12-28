import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isShopPreview } from "@/lib/shop-config";
import { adminAuthorized, adminConfigured } from "@/lib/shop-admin";
import { getTestOrder, listTestOrders, ordersEnabled, type TestOrder, type TestOrderDetail } from "@/lib/shop-orders";
import { formatWon } from "@/lib/shop-catalog";

export const metadata: Metadata = { title: "Admin | UNCY.PDF", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

const date = (value: string) => new Intl.DateTimeFormat("ko-KR", { timeZone: "Asia/Seoul", dateStyle: "medium", timeStyle: "short" }).format(new Date(value));
const statusText: Record<string,string> = { payment_pending: "결제 미확인", payment_verified: "결제 확인", payment_failed: "결제 실패", payment_cancelled: "결제 취소", not_started: "출고 전", preparing: "준비 중", shipped: "배송 중", delivered: "배송 완료" };
const status = (value: string) => statusText[value] || value;
function Badge({ children }: { children: React.ReactNode }) { return <span className="whitespace-nowrap rounded-full border border-neutral-700 bg-neutral-900 px-2.5 py-1 text-xs text-neutral-200">{children}</span>; }
function Detail({ order }: { order: TestOrderDetail }) {
  return <section className="rounded-xl border border-neutral-700 bg-[#202020] p-5 md:p-7"><h2 className="text-xl font-bold">주문 상세</h2><p className="mt-1 break-all font-mono text-xs text-neutral-400">{order.payment_id}</p><p className="mt-2 text-xs text-neutral-400">{date(order.created_at)} KST</p>
    <div className="mt-4 flex flex-wrap gap-2"><Badge>{status(order.payment_status)}</Badge><Badge>{status(order.fulfillment_status)}</Badge></div>
    <div className="mt-6 divide-y divide-neutral-700">{order.items.map(i=><div key={i.slug} className="flex justify-between gap-3 py-3 text-sm"><div><p className="font-bold">{i.title}</p><p className="text-neutral-400">{formatWon(i.unitPrice)} × {i.quantity}</p></div><span>{formatWon(i.total)}</span></div>)}</div>
    <div className="mt-4 flex justify-between border-t border-neutral-600 pt-4 font-bold"><span>총 상품금액</span><span>{formatWon(order.total_amount)}</span></div>
    <div className="mt-6 border-t border-neutral-700 pt-5">
      <h3 className="mb-3 font-bold">주문자 / 결제 요청자</h3>
      {order.buyer_info ? <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
        <dt className="text-neutral-400">이름</dt><dd className="break-words">{order.buyer_info.name}</dd>
        <dt className="text-neutral-400">휴대폰</dt><dd>{order.buyer_info.phone}</dd>
        <dt className="text-neutral-400">이메일</dt><dd className="break-all">{order.buyer_info.email}</dd>
      </dl> : <p className="text-sm text-neutral-400">구버전 테스트 주문으로 저장된 주문자 정보가 없습니다.</p>}
      <h3 className="mb-3 mt-6 font-bold">배송 정보</h3>
      {order.buyer_info ? <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
        <dt className="text-neutral-400">우편번호</dt><dd>{order.buyer_info.postalCode}</dd>
        <dt className="text-neutral-400">주소</dt><dd className="break-words">{order.buyer_info.address}</dd>
        <dt className="text-neutral-400">상세 주소</dt><dd className="break-words">{order.buyer_info.addressDetail || "없음"}</dd>
        <dt className="text-neutral-400">배송 메모</dt><dd className="whitespace-pre-wrap break-words">{order.buyer_info.memo || "없음"}</dd>
      </dl> : <p className="text-sm text-neutral-400">저장된 배송 정보가 없습니다.</p>}
    </div>
    <p className="mt-5 text-xs leading-relaxed text-neutral-400">테스트 전용 연락처입니다. 실제 개인정보 또는 카드 명의자 정보는 수집하지 않습니다. 결제 결과는 서버 검증 전까지 변경되지 않습니다.</p>
  </section>;
}
export default async function AdminPage({ searchParams }: { searchParams: Promise<{order?:string;error?:string}> }) {
  if (!isShopPreview()) notFound();
  const params = await searchParams;
  const authorized = await adminAuthorized();
  return <main className="min-h-screen bg-[#171717] px-5 py-10 text-white md:px-10"><div className="mx-auto max-w-6xl">
    <header className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-neutral-700 pb-5"><div><p className="text-xs font-bold tracking-widest text-[#18bf45]">UNCY.PDF / INTERNAL</p><h1 className="mt-2 text-3xl font-black md:text-4xl">Order Admin</h1></div>{authorized && <form action="/api/admin/session" method="post"><input type="hidden" name="intent" value="logout"/><button className="rounded border border-neutral-600 px-4 py-2 text-sm">로그아웃</button></form>}</header>
    {!authorized ? <section className="mx-auto max-w-md rounded-xl border border-neutral-700 bg-[#202020] p-6">
      <h2 className="text-xl font-bold">관리자 로그인</h2><p className="mt-2 text-sm text-neutral-400">판매자 전용 · 미리보기</p>
      {adminConfigured() ? <form method="post" action="/api/admin/session" className="mt-6 space-y-4">
        <label className="block text-sm">비밀번호<input className="mt-2 w-full rounded border border-neutral-600 bg-[#171717] px-3 py-3" type="password" name="password" required maxLength={256} autoComplete="current-password"/></label>
        {params.error === "1" && <p className="text-sm text-red-300">비밀번호를 확인해 주세요.</p>}
        <button className="w-full rounded bg-[#18bf45] py-3 font-bold text-black">로그인</button>
      </form> : <p className="mt-5 text-sm leading-relaxed text-neutral-300">관리자 접근이 잠겨 있습니다. 서버에서 로그인 설정을 완료해 주세요.</p>}
    </section> : <AdminOrders orderId={typeof params.order === "string" ? params.order : undefined}/>}
    <p className="mt-10 text-xs text-neutral-500">PREVIEW ONLY · 실제 결제 및 배송 처리 비활성화</p>
  </div></main>;
}
async function AdminOrders({orderId}:{orderId?:string}) {
  if (!ordersEnabled()) return <p className="rounded border border-neutral-700 p-5 text-sm">테스트 주문 DB가 연결되지 않았습니다.</p>;
  let orders: TestOrder[], detail: TestOrderDetail | null = null;
  try { orders = await listTestOrders(); if (orderId) detail = await getTestOrder(orderId); }
  catch { return <p className="rounded border border-neutral-700 p-5 text-sm">주문을 불러오지 못했습니다. DB 연결을 확인해 주세요.</p>; }
  return <>
    <div className="mb-6 grid grid-cols-2 gap-3 md:grid-cols-3">
      {[["최근 주문", orders.length], ["결제 미확인",orders.filter(o=>o.payment_status==="payment_pending").length],["테스트 상품금액",formatWon(orders.reduce((sum,o)=>sum+o.total_amount,0))]].map(([label,value])=><div key={label} className="rounded-xl border border-neutral-700 bg-[#202020] p-4"><p className="text-xs text-neutral-400">{label}</p><p className="mt-2 text-xl font-black">{value}</p></div>)}
    </div>
    <div className="grid gap-5 xl:grid-cols-[1.4fr_1fr]"><section className="min-w-0 rounded-xl border border-neutral-700 bg-[#202020] p-5">
      <div className="mb-4 flex items-center justify-between"><h2 className="text-xl font-bold">테스트 주문</h2><Link href="/admin" className="text-sm text-[#18bf45] underline">새로고침</Link></div>
      {orders.length===0 ? <p className="py-8 text-center text-sm text-neutral-400">아직 저장된 테스트 주문이 없습니다. 미리보기에서 Checkout을 진행해 보세요.</p> :
        <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead className="text-xs text-neutral-400"><tr className="border-b border-neutral-700"><th className="p-2">주문번호 / 시간</th><th className="p-2">금액</th><th className="p-2">결제</th><th className="p-2">배송</th></tr></thead><tbody>
        {orders.map(o=><tr key={o.payment_id} className="border-b border-neutral-700"><td className="p-2"><Link href={`/admin?order=${encodeURIComponent(o.payment_id)}`} className="font-mono text-[#18bf45] underline">{o.payment_id.slice(0,11)}</Link><p className="mt-1 whitespace-nowrap text-xs text-neutral-400">{date(o.created_at)}</p></td><td className="whitespace-nowrap p-2">{formatWon(o.total_amount)}</td><td className="p-2"><Badge>{status(o.payment_status)}</Badge></td><td className="p-2"><Badge>{status(o.fulfillment_status)}</Badge></td></tr>)}</tbody></table></div>}
      <p className="mt-4 text-xs text-neutral-400">최근 100건 기준. 금액 합계는 실제 매출이 아닙니다.</p>
    </section>{detail ? <Detail order={detail}/> : <div className="rounded-xl border border-dashed border-neutral-700 p-7 text-sm text-neutral-400">{orderId ? "해당 테스트 주문을 찾지 못했습니다." : "주문번호를 선택하면 상세 상품과 상태를 확인할 수 있습니다."}</div>}</div>
  </>;
}
