export type ShopProduct = {
  slug: string;
  title: string;
  category: string;
  image: string;
  images: string[];
  description: string;
  material: string;
  price: number;
};

// These are existing Collection photographs and illustrative prices, not sale listings.
// The real product catalog is intentionally empty until the owner approves it.
export const previewProducts: ShopProduct[] = [
  {
    slug: "cupholder", title: "cupholder", category: "Object",
    image: "/collection/cupholder/01.png",
    images: ["/collection/cupholder/01.png", "/collection/cupholder/02.png", "/collection/cupholder/03.png", "/collection/cupholder/04.png"],
    description: "원목과 금속의 대비를 담은 일상의 오브제. 컵, 보틀 등을 올려두는 작은 컵홀더입니다.",
    material: "Hardwood / metal", price: 100000,
  },
  {
    slug: "pyramid", title: "pyramid", category: "Furniture",
    image: "/collection/green/1.jpg", images: ["/collection/green/1.jpg"],
    description: "피라미드 형태의 실루엣과 소재의 대비를 담은 낮은 커피 테이블입니다.",
    material: "Cherry wood / plywood", price: 300000,
  },
  {
    slug: "flower-vase", title: "flower vase", category: "Object",
    image: "/collection/green/3.jpg", images: ["/collection/green/3.jpg"],
    description: "나무의 질감과 부드러운 곡선이 어우러지는 은행나무 화병입니다.",
    material: "Ginkgo wood", price: 80000,
  },
  {
    slug: "bookstand", title: "bookstand", category: "Object",
    image: "/collection/green/4.jpg", images: ["/collection/green/4.jpg"],
    description: "책과 잡지, 인쇄물을 받쳐주는 작은 목제 오브제입니다.",
    material: "Cherry wood", price: 90000,
  },
];

export const liveProducts: ShopProduct[] = [];

export function formatWon(amount: number) {
  return `₩${new Intl.NumberFormat("ko-KR").format(amount)}`;
}
