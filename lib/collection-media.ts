import { productDetails } from "./product-details";

// Existing Collection sources, shared with Shop so the media cannot drift.
const cupholderImages = [
  "/collection/cupholder/01.png",
  "/collection/cupholder/02.png",
  "/collection/cupholder/03.png",
  "/collection/cupholder/04.png",
];
const reels: Record<string, string> = {
  cupholder: "DZxULMwh8N4",
  "flower-vase": "DRt9uyBEmk3",
  pyramid: "DH0eb4mP1fq",
};
export function getCollectionImages(slug: string) {
  return productDetails[slug]?.images ?? (slug === "cupholder" ? cupholderImages : []);
}
export function getCollectionReel(slug: string) {
  return reels[slug] ?? null;
}
