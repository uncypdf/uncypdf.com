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
