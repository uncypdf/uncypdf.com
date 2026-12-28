import Link from "next/link";

export default function ShopNavLink() {
  return (
    <Link
      href="/shop"
      className="relative isolate flex h-[39px] w-[78px] shrink-0 self-center items-end justify-center pb-[6px] font-black leading-none text-white transition-all duration-300 hover:-translate-y-[6px] hover:scale-110 hover:rotate-[-2deg] active:scale-95 md:h-[51px] md:w-[100px] md:pb-[8px]"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 100 54"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full overflow-visible drop-shadow-none transition-[filter] duration-300"
      >
        <path d="M45.2 4.7 Q50 -1 54.8 4.7 L96.8 45.5 Q103 52 93 52 H7 Q-3 52 3.2 45.5 Z" fill="#000000" />
      </svg>
      <span>Shop</span>
    </Link>
  );
}
