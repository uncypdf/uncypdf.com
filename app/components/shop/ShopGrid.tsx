"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { formatWon, type ShopProduct } from "@/lib/shop-catalog";

export default function ShopGrid({ products, preview }: { products: ShopProduct[]; preview: boolean }) {
  const [category, setCategory] = useState("All");
  const categories = ["All", ...new Set(products.map((product) => product.category))];
  const visible = category === "All" ? products : products.filter((product) => product.category === category);
  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-neutral-700 pb-4">
        <div className="flex flex-wrap gap-2" aria-label="Product categories">
          {categories.map((option) => <button type="button" key={option} aria-pressed={category === option} onClick={() => setCategory(option)} className={`rounded-full border px-4 py-2 text-sm transition ${category === option ? "border-[#18bf45] bg-[#18bf45] text-black font-bold" : "border-neutral-600 hover:border-white"}`}>{option}</button>)}
        </div>
        <span className="text-xs uppercase tracking-widest text-neutral-400">{visible.length} objects</span>
      </div>
      {visible.length === 0 ? <div className="rounded-md border border-neutral-800 py-20 text-center"><p className="text-2xl font-bold">Coming soon.</p><p className="mt-3 text-neutral-400" lang="ko">판매를 준비 중입니다.</p><Link className="mt-5 inline-block underline" href="/collection">Explore Collection</Link></div> : (
        <div className="grid grid-cols-1 gap-x-4 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((product) => <Link key={product.slug} href={`/shop/${product.slug}`} className="group block">
            <div className="group/image relative aspect-[4/5] overflow-hidden rounded-md bg-neutral-800">
              <Image src={product.image} alt={product.title} fill sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw" className="object-cover transition-transform duration-500 group-hover/image:scale-[1.035] motion-reduce:transition-none" />
              {product.images[1] && product.images[1] !== product.image && (
                <Image src={product.images[1]} alt="" aria-hidden="true" fill sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw" className="pointer-events-none object-cover opacity-0 transition-opacity duration-300 group-hover/image:opacity-100 motion-reduce:transition-none" />
              )}
            </div>
            <div className="mt-3 flex items-start justify-between gap-2">
              <div><h2 className="text-[26px] font-black leading-tight tracking-[-0.04em]">{product.title}</h2><p className="mt-1 text-xs uppercase tracking-wider text-neutral-400">{product.category}</p></div>
              <div className="text-right text-sm font-medium"><p>{formatWon(product.price)}</p>{preview && <p className="mt-1 text-[11px] text-neutral-400">판매 예정</p>}</div>
            </div>
          </Link>)}
        </div>
      )}
    </>
  );
}
