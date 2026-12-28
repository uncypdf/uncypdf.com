import type { Metadata } from "next";
import Link from "next/link";
import PolicyShell, { PolicySection } from "../components/PolicyShell";
import { business } from "@/lib/business";
export const metadata: Metadata = { title: "이용약관 | uncy.pdf" };
export default function TermsPage() { return <PolicyShell title="이용약관" english="Terms of Service">
  <PolicySection heading="제1조 목적 및 적용 범위"><p>이 약관은 {business.name}(이하 판매자)이 운영하는 UNCY.PDF 온라인 쇼핑몰에서 제공하는 상품 정보, 주문, 결제, 배송 및 고객지원 서비스에 관한 판매자와 이용자의 권리와 의무를 정합니다. 관련 법령의 강행규정에 반하는 내용은 적용하지 않습니다.</p></PolicySection>
  <PolicySection heading="제2조 판매자 정보 및 연락"><p>상호명: {business.name} / 대표자: {business.representative}</p><p>사업자등록번호: {business.registration} / 소재지: {business.address}</p><p>이용자는 홈페이지의 상품 및 정책 정보와 고객센터 이메일을 통해 거래 조건을 확인하거나 문의할 수 있습니다.</p></PolicySection>
  <PolicySection heading="제3조 상품 정보 및 가격"><p>상품별 품명, 소재, 규격, 판매가격, 배송비, 공급 시기, 교환·반품 조건을 구매 전에 확인할 수 있도록 표시합니다. 표시 가격은 원화 기준이며 부가가치세가 포함된 소비자 판매가로 안내합니다. 배송비 등 추가 부담이 있는 경우 결제 전에 별도로 안내합니다.</p><p>원목 제품의 나뭇결 및 색은 소재 특성상 차이가 날 수 있습니다. 다만 상품 설명과 다른 상품이 공급된 경우 소비자의 법정 권리는 제한되지 않습니다.</p></PolicySection>
  <PolicySection heading="제4조 주문 및 계약 성립"><p>이용자는 상품과 수량, 주문자 및 배송 정보, 최종 결제 금액을 확인하고 정정한 후 주문을 신청할 수 있습니다. 판매자가 주문을 승낙하여 주문 확인 내용을 이용자에게 전달한 때 계약이 성립합니다. 공급이 어려운 사정이 발생하면 지체 없이 알리고 이미 받은 대금은 관련 법령에 따라 환급합니다.</p></PolicySection>
  <PolicySection heading="제5조 결제 및 배송"><p>이용 가능한 결제 수단은 실제 가맹점 심사가 완료되어 제공되는 결제창에서 안내합니다. 결제 완료 및 주문 확인 후 상품별 안내된 공급 예정일에 맞춰 배송을 진행합니다. 제작 상품은 주문 전에 별도의 제작·출고 예정일을 알리고, 변경이 필요한 경우 이용자에게 안내합니다.</p></PolicySection>
  <PolicySection heading="제6조 주문 취소, 청약철회 및 환불"><p>이용자는 전자상거래법과 관계 법령에 따라 청약철회를 할 수 있습니다. 구체적인 신청기한, 반품비용, 환급절차는 <Link href="/shipping-returns" className="text-neutral-100 underline">배송·교환·환불 정책</Link>에서 확인할 수 있습니다. 단순히 주문제작 방식이라는 이유만으로 청약철회를 제한하지 않습니다.</p></PolicySection>
  <PolicySection heading="제7조 개인정보 보호"><p>판매자는 주문·배송 및 고객지원에 필요한 개인정보를 관계 법령에 따라 처리합니다. 상세 내용은 <Link href="/privacy" className="text-neutral-100 underline">개인정보처리방침</Link>에 안내합니다.</p></PolicySection>
  <PolicySection heading="제8조 불만 처리 및 분쟁 해결"><p>거래와 관련된 문의나 불만은 고객센터 이메일로 접수할 수 있습니다. 판매자는 신속히 확인하여 처리 방법을 안내합니다. 합의되지 않는 분쟁은 관련 법령에 따른 소비자분쟁조정 절차 또는 관할 법원을 통해 해결할 수 있습니다.</p></PolicySection>
  <PolicySection heading="제9조 약관 변경"><p>약관이 변경되면 적용일과 변경 내용을 사전에 홈페이지에 공지합니다. 이용자에게 불리한 변경은 관계 법령이 정한 절차에 따라 안내하며 기존 계약에 대한 소비자의 권리를 부당하게 제한하지 않습니다.</p><p>시행일: 실제 판매 개시 전 확정</p></PolicySection>
</PolicyShell>; }
