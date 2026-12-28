import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getShopProducts, isShopPreview } from "@/lib/shop-config";
import ShopShell from "../../components/shop/ShopShell";
import ShopMediaCarousel from "../../components/shop/ShopMediaCarousel";
import { getCollectionImages, getCollectionReel } from "@/lib/collection-media";
import BuyPanel from "../../components/shop/BuyPanel";

export function generateStaticParams() { return getShopProducts().map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getShopProducts().find((item) => item.slug === slug);
  return product ? { title: `${product.title} | Shop | uncy.pdf`, robots: isShopPreview() ? { index: false, follow: false } : undefined } : { title: "Product | uncy.pdf" };
}
export default async function ShopProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getShopProducts().find((item) => item.slug === slug);
  if (!product) notFound();
  return <ShopShell title={product.title}>
    <Link href="/shop" className="mb-5 inline-block text-sm text-neutral-300 underline underline-offset-4">← Back to Shop</Link>
    <div className="grid items-start gap-8 md:grid-cols-[1.25fr_0.75fr] md:gap-14">
      <ShopMediaCarousel title={product.title} images={[...new Set([...product.images, ...getCollectionImages(slug)])]} reelId={getCollectionReel(slug)} />
      <aside className="md:sticky md:top-8">
        <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">{product.category}</p>
        <h2 className="my-3 text-4xl font-black tracking-tight">{product.title}</h2>
        <p lang="ko" className="mb-6 text-base leading-relaxed text-neutral-300">{product.description}</p>
        <BuyPanel product={product} preview={isShopPreview()} />
        <dl className="divide-y divide-neutral-800 text-sm">
          <div className="grid grid-cols-[90px_1fr] gap-4 py-4"><dt className="text-neutral-400">Material</dt><dd>{product.material}</dd></div>
          <div className="grid grid-cols-[90px_1fr] gap-4 py-4"><dt className="text-neutral-400">Size</dt><dd lang="ko">{product.size ?? "규격 확정 예정"}</dd></div>
          <div className="grid grid-cols-[90px_1fr] gap-4 py-4"><dt className="text-neutral-400">Shipping</dt><dd lang="ko"><Link href="/shipping-returns" className="underline">배송 일정 및 요금 확정 예정</Link></dd></div>
          <div className="grid grid-cols-[90px_1fr] gap-4 py-4"><dt className="text-neutral-400">Returns</dt><dd><Link href="/shipping-returns" className="underline">배송·교환·환불 정책</Link></dd></div>
        </dl>
      </aside>
    </div>
  </ShopShell>;
}
