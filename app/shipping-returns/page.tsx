import type { Metadata } from "next";
import PolicyShell, { PolicySection } from "../components/PolicyShell";
import { business } from "@/lib/business";
export const metadata: Metadata = { title: "배송·교환·환불 정책 | uncy.pdf" };
export default function ShippingReturnsPage() { return <PolicyShell title="배송·교환·환불" english="Shipping & Returns">
  <PolicySection heading="배송 안내"><p>판매 상품의 제작 방식과 재고 여부에 따라 출고 일정이 달라질 수 있습니다. 상품별 배송비, 추가 지역 운임 및 제작·출고 예정일은 구매하기 전에 표시합니다. 배송 일정에 변경이 생기면 이용자에게 안내하고, 공급이 불가능한 경우 관계 법령에 따라 취소·환급합니다.</p><p>기본 배송비 및 지역별 추가 운임, 제작 기간: 판매 개시 전 확정 예정</p></PolicySection>
  <PolicySection heading="취소 및 청약철회"><p>일반 상품은 계약내용에 관한 서면을 받은 날부터 7일 이내(상품을 더 늦게 공급받은 경우에는 수령일 또는 공급 개시일부터 7일 이내)에 청약철회를 신청할 수 있습니다. 상품이 표시·광고 또는 계약 내용과 다르게 제공된 경우에는 상품을 공급받은 날부터 3개월 이내이며, 그 사실을 안 날 또는 알 수 있었던 날부터 30일 이내에 신청할 수 있습니다.</p><p>소비자의 책임으로 상품이 훼손된 경우 등 법령에서 정한 사유에 한하여 청약철회가 제한될 수 있습니다. 상품 확인을 위한 포장 훼손은 그 사유에 해당하지 않습니다.</p></PolicySection>
  <PolicySection heading="개별 주문제작 상품"><p>소비자의 요청에 따라 개별 생산하는 상품으로서 청약철회를 허용할 경우 판매자에게 회복하기 어려운 중대한 피해가 예상되는 경우, 해당 거래에 한해 사전에 별도로 고지하고 소비자의 서면 또는 전자문서 동의를 받은 경우에만 청약철회가 제한될 수 있습니다. 일반 규격 상품을 주문 후 제작한다는 이유만으로 교환·환불을 일괄 제한하지 않습니다. 상품의 하자나 오배송에 대한 법정 권리는 동일하게 보장됩니다.</p></PolicySection>
  <PolicySection heading="교환·반품 신청 및 배송비"><p>고객센터 이메일 <a href={`mailto:${business.email}`} className="underline">{business.email}</a>에 주문번호, 상품명 및 신청 사유를 알려 주세요. 상품 회수 방법과 반품 배송지, 배송비를 안내합니다.</p><p>단순 변심에 따른 반품에 필요한 비용은 소비자가 부담하며, 상품의 하자나 오배송 등 판매자의 귀책사유로 인한 반품에 필요한 비용은 판매자가 부담합니다. 반품비 및 반품 주소는 상품별 거래 조건에 안내합니다.</p></PolicySection>
  <PolicySection heading="환불 처리"><p>반품 상품을 반환받은 날로부터 3영업일 이내에 이미 지급받은 상품대금을 환급합니다. 상품이 공급되지 않은 상태에서 청약철회한 경우에는 청약철회일로부터 3영업일 이내에 환급합니다. 카드·간편결제는 해당 결제사에 취소를 요청하며, 실제 카드 명세 반영 시점은 카드사의 처리 일정에 따라 달라질 수 있습니다.</p></PolicySection>
  <PolicySection heading="품질 및 A/S"><p>원목 특유의 나뭇결, 색상 및 사용환경에 따른 변화가 있을 수 있습니다. 상품의 하자나 내구성과 관련된 문제는 고객센터에 문의해 주세요. 품질보증 및 분쟁 처리는 관계 법령과 소비자분쟁해결기준에 따릅니다.</p><p>운영 정책 적용일: 판매 개시 전 확정 예정.</p></PolicySection>
</PolicyShell>; }
