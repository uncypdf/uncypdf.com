import Link from "next/link";
import { productDetails } from "@/lib/product-details";
import { notFound } from "next/navigation";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { getProjectBySlug, getProjectSlugs } from "@/lib/projects";
import ProductGallery from "../../components/ProductGallery";

export function generateStaticParams() {
  return getProjectSlugs().map((slug) => ({ slug }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  let project;

  try {
    project = getProjectBySlug(slug);
  } catch {
    notFound();
  }

  const details = productDetails[slug];
  const availability = "Made to Order";
  const reelId = slug === "cupholder" ? "DZxULMwh8N4"
    : slug === "flower-vase" ? "DRt9uyBEmk3"
    : slug === "pyramid" ? "DH0eb4mP1fq" : null;
  const galleryImages = details?.images ?? [
    "/collection/cupholder/01.png",
    "/collection/cupholder/02.png",
    "/collection/cupholder/03.png",
    "/collection/cupholder/04.png",
  ];

  return (
    <main className="min-h-screen bg-[#171716] px-[10px] py-[10px] text-neutral-100 md:px-3 md:py-3">
      <section className="rounded-md bg-[#009B46] px-4 py-4 text-black md:px-6 md:py-6">
        <Header />

        <div className="mx-auto max-w-6xl">
          <div className="mb-4 text-[12px] uppercase tracking-[0.2em]">
            {availability}
          </div>

          <h1 className="text-[72px] font-black leading-[0.82] tracking-[-0.08em] md:text-[160px]">
            {project.title}
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-6xl py-12 md:py-20">
        <div className="grid gap-10 md:grid-cols-[0.72fr_1.28fr] md:items-start">
          <aside className="contents md:order-1 md:block md:sticky md:top-8">
            <div className="order-4 mb-10 border-b border-neutral-800 pb-8 md:order-none">
              <div className="mb-6">
                <div className="mb-2 text-[11px] uppercase tracking-[0.2em] text-neutral-500">
                  Overview
                </div>
                {details ? (
                  <div className="space-y-5 text-[16px] leading-[1.6] text-neutral-300">
                    <p lang="ko">{details.overview[0]}</p>
                    <p lang="en">{details.overview[1]}</p>
                  </div>
                ) : (
                <p className="text-[16px] leading-[1.6] text-neutral-300">
                  원목과 스테인리스 봉으로 만든 컵홀더.
                  <br />
                  소재와 사이즈는 커스텀 가능합니다.
                  <br />
                  <br />
                  A cupholder made of solid wood and stainless steel rods.
                  <br />
                  Material and dimensions are available on request.
                </p>
                )}
              </div>

              <div className="mb-2 text-[11px] uppercase tracking-[0.2em] text-neutral-500">
                Specifications
              </div>

              <div className="grid gap-4 text-[14px] md:text-[15px]">
                <div className="grid grid-cols-[96px_1fr] gap-4">
                  <span className="text-neutral-500">Year</span>
                  <span>{project.year}</span>
                </div>

                <div className="grid grid-cols-[96px_1fr] gap-4">
                  <span className="text-neutral-500">Category</span>
                  <span>{project.category}</span>
                </div>

                <div className="grid grid-cols-[96px_1fr] gap-4">
                  <span className="text-neutral-500">Material</span>
                  {details ? <span>{details.material}</span> : <span>
                    wood — walnut / oak
                    <br />
                    leg — stainless / brass
                    <br />
                    (Available on request)
                  </span>}
                </div>

                <div className="grid grid-cols-[96px_1fr] gap-4">
                  <span className="text-neutral-500">Dimensions</span>
                  {details ? <span>{details.dimensions ?? "문의 / Please inquire"}</span> : <span>
                    top diameter — 80mm / 175mm
                    <br />
                    bottom diameter — 200mm / 260mm
                    <br />
                    height — 530mm
                    <br />
                    (Available on request)
                  </span>}
                </div>
              </div>
            </div>

            <div className="order-7 rounded-md border border-neutral-800 p-5 md:order-none md:p-7">
              <div className="mb-4 text-[11px] uppercase tracking-[0.2em] text-neutral-500">
                Request Information
              </div>

              <p className="mb-3 text-[16px] leading-[1.6] text-neutral-300">
                {details
                  ? "주문 제작 가능한 제품입니다. 제작 일정과 제품 정보는 문의해 주세요."
                  : "For commissions, availability, and custom inquiries."}
              </p>

              <p className="mb-6 text-[14px] text-neutral-500">
                Usually responds within 24 hours.
              </p>

              <div className="flex flex-wrap gap-3">
                {slug === "cupartment" && <Link href="/shop/cupartment" className="rounded-md border border-[#18bf45] px-4 py-2 text-[#18bf45] hover:bg-[#18bf45] hover:text-black">View in Shop</Link>}
                <a
                  href="https://www.instagram.com/uncy.pdf/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-md border border-neutral-700 px-4 py-2 transition hover:bg-neutral-100 hover:text-black"
                >
                  Direct Message
                </a>

                <a
                  href="mailto:info@uncypdf.com"
                  className="rounded-md border border-neutral-700 px-4 py-2 transition hover:bg-neutral-100 hover:text-black"
                >
                  Email
                </a>
              </div>
            </div>

            <div className="order-8 mt-10 border-t border-neutral-800 pt-6 md:order-none">
              <Link href="/collection" className="text-[17px] underline">
                Back to Collection
              </Link>
            </div>
          </aside>

          <div className="contents md:order-2 md:grid md:gap-4">
            <div className="order-1 md:order-none">
              <ProductGallery title={project.title} images={galleryImages} />
            </div>

            <div className="order-2 rounded-md border border-neutral-800 p-5 md:order-none md:p-7">
              <div className="mb-4 text-[11px] uppercase tracking-[0.2em] text-neutral-500">
                Availability
              </div>

              <p className="text-[18px] text-neutral-100">
                {availability}
              </p>
            </div>

            {reelId && (
            <div className="order-3 rounded-md border border-neutral-800 p-5 md:order-none md:p-7">
              <div className="mb-4 text-[11px] uppercase tracking-[0.2em] text-neutral-500">
              </div>

              <div className="overflow-hidden rounded-md border border-neutral-800">
                <iframe
                  title={`${project.title} video`}
                  src={`https://www.instagram.com/reel/${reelId}/embed`}
                  width="100%"
                  frameBorder="0"
                  scrolling="no"
                  allowTransparency={true}
                  className="h-[560px] w-full md:h-[740px]"
                />
              </div>
            </div>

            )}

            <div className="order-6 rounded-md border border-neutral-800 p-5 md:order-none md:p-7">
              <div className="mb-4 text-[11px] uppercase tracking-[0.2em] text-neutral-500">
                Details
              </div>
              {details ? (
                <div className="max-w-2xl space-y-5 text-[16px] leading-[1.6] text-neutral-300 md:text-[18px]">
                  <p lang="ko" className="whitespace-pre-line">{details.details[0]}</p>
                  <p lang="en" className="whitespace-pre-line">{details.details[1]}</p>
                </div>
              ) : (
              <p className="max-w-2xl text-[16px] leading-[1.6] text-neutral-300 md:text-[18px]">
                원목과 금속의 대비를 중심으로 제작한 2way 컵홀더입니다.
                <br />
                다양한 용도로 사용할 수 있도록 비례와 안정감을 함께 고려해 제작되었습니다. 
                <br />
                <br />
                This 2-way cupholder is built around the contrast between wood and metal.
                <br />
                Its proportions and balance are designed to support a range of uses.
              </p>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}