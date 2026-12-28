export type ShopProduct = {
  slug: string;
  title: string;
  category: string;
  image: string;
  images: string[];
  description: string;
  material: string;
  price: number;
  size?: string;
};

// Owner-approved product selection and sale prices (KRW); orders remain disabled.
export const liveProducts: ShopProduct[] = [
  {
    slug: "cupholder", title: "cupholder", category: "Object",
    image: "/collection/cupholder/01.png",
    images: ["/collection/cupholder/01.png", "/collection/cupholder/02.png", "/collection/cupholder/03.png", "/collection/cupholder/04.png"],
    description: "원목과 금속의 대비를 담은 일상의 오브제. 컵, 보틀 등을 올려두는 작은 컵홀더입니다.",
    material: "Hardwood / metal", price: 280000,
  },
  {
    slug: "cupartment", title: "cupartment", category: "Furniture",
    image: "/collection/cupartment/01.webp", images: ["/collection/cupartment/01.webp", "/collection/cupartment/02.webp", "/collection/cupartment/03.webp", "/collection/cupartment/04.webp", "/collection/cupartment/05.webp"],
    description: "열여섯 개의 공간으로 컵과 작은 오브제를 정리하는 수납 가구. 체리 원목 프레임과 검정 삼각 칸막이가 만드는 리듬이 특징입니다. 사진 속 연출 소품은 판매 상품에 포함되지 않습니다.",
    material: "20T 체리 원목 프레임 / 9T 오쿠메 합판 뒷판 및 검정 칸막이",
    size: "W 600 × H 660 × D 130 mm",
    price: 290000,
  },
  {
    slug: "bookstand", title: "bookstand", category: "Object",
    image: "/collection/green/4.jpg", images: ["/collection/green/4.jpg"],
    description: "책과 잡지, 인쇄물을 받쳐주는 작은 목제 오브제입니다.",
    material: "Cherry wood", price: 150000,
  },
  {
    slug: "flower-vase", title: "flower vase", category: "Object",
    image: "/collection/green/3.jpg", images: ["/collection/green/3.jpg"],
    description: "나무의 질감과 부드러운 곡선이 어우러지는 은행나무 화병입니다.",
    material: "Ginkgo wood", price: 450000,
  },
];

// The preview uses the same approved prices; the test gateway stays preview-only.
export const previewProducts = liveProducts;

export function formatWon(amount: number) {
  return `₩${new Intl.NumberFormat("ko-KR").format(amount)}`;
}
