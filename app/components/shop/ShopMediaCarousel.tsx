"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useRef, useState, type KeyboardEvent, type TouchEvent } from "react";

type Props = { title: string; images: string[]; reelId?: string | null };

export default function ShopMediaCarousel({ title, images, reelId }: Props) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const reducedMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStart = useRef<{x:number;y:number} | null>(null);
  const lastSwipe = useRef(0);
  const imageCount = images.length;
  const count = imageCount + (reelId ? 1 : 0);
  if (!count) return null;
  const video = Boolean(reelId && index === imageCount);
  const activeImage = images[index];
  const move = (step: number) => { setDirection(step); setIndex(i => (i + step + count) % count); };
  const moveImage = (step: number) => { setDirection(step); setIndex(i => (i + step + imageCount) % imageCount); };
  const jump = (target: number) => { if (index === target) return; setDirection(target > index ? 1 : -1); setIndex(target); };

  function handleKeys(event: KeyboardEvent, imageOnly = false) {
    if (count <= 1 || (imageOnly && imageCount <= 1)) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      (imageOnly ? moveImage : move)(event.key === "ArrowRight" ? 1 : -1);
    }
  }
  function startTouch(e: TouchEvent) {
    if (e.touches.length !== 1) {touchStart.current = null;return;}
    touchStart.current = {x:e.touches[0].clientX,y:e.touches[0].clientY};
  }
  function endTouch(e: TouchEvent) {
    const start = touchStart.current; touchStart.current = null;
    if (!start || count < 2 || e.changedTouches.length !== 1) return;
    const x=e.changedTouches[0].clientX-start.x, y=e.changedTouches[0].clientY-start.y;
    if (Math.abs(x)>50 && Math.abs(x)>Math.abs(y)*1.3) { lastSwipe.current=Date.now();move(x<0?1:-1); }
  }
  const arrowClass = "absolute z-10 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/70 text-2xl text-white transition hover:bg-black focus-visible:outline-2 focus-visible:outline-white md:h-12 md:w-12";
  return <section aria-label={`${title} 상품 이미지 및 영상`} aria-roledescription="carousel" className="min-w-0" onKeyDown={e=>handleKeys(e)}>
    <div className="relative overflow-hidden rounded-md bg-[#20201f]">
      <motion.div key={index} initial={reducedMotion ? false : { x: direction * 32, opacity: direction === 0 ? 1 : 0.72 }} animate={{ x:0, opacity:1 }} transition={{ duration:0.22, ease:"easeOut" }}>
      {video && reelId ? (
        <div className="flex min-h-[560px] flex-col items-center justify-center px-3 py-5 md:px-10">
          <iframe title={`${title} Collection video`} src={`https://www.instagram.com/reel/${reelId}/embed`} loading="lazy" allow="encrypted-media; picture-in-picture" referrerPolicy="strict-origin-when-cross-origin" className="h-[570px] w-full max-w-[430px] rounded border-0 bg-white md:h-[710px]"/>
          <a href={`https://www.instagram.com/reel/${reelId}/`} target="_blank" rel="noopener noreferrer" className="mt-3 text-sm text-neutral-300 underline">Instagram에서 영상 보기 ↗</a>
        </div>
      ) : (
        <button type="button" aria-label="이미지 확대" className="relative block aspect-square w-full touch-pan-y focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-white" onTouchStart={startTouch} onTouchEnd={endTouch} onTouchCancel={()=>{touchStart.current=null;}} onClick={()=>{if(Date.now()-lastSwipe.current>350)dialogRef.current?.showModal();}}>
          <Image src={activeImage} alt={`${title} product image ${index+1}`} fill sizes="(max-width: 767px) 100vw, 60vw" priority={index===0} className="object-contain" draggable={false}/>
          <span aria-hidden="true" className="absolute bottom-3 right-3 rounded-full bg-black/65 px-3 py-1.5 text-xs text-white">＋ 확대</span>
        </button>
      )}
      </motion.div>
      {count > 1 && <>
        <button type="button" aria-label="이전 미디어" className={`${arrowClass} left-2 md:left-4`} onClick={()=>move(-1)}>‹</button>
        <button type="button" aria-label="다음 미디어" className={`${arrowClass} right-2 md:right-4`} onClick={()=>move(1)}>›</button>
      </>}
      <div aria-live="polite" className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-black/70 px-3 py-1.5 text-xs tabular-nums text-white">{video ? "VIDEO" : "PHOTO"} {index+1} / {count}</div>
    </div>
    {count > 1 && <div className="mt-3 flex items-center justify-center gap-2" aria-label="미디어 페이지 표시">
      {images.map((src,i)=><button type="button" key={src} aria-label={`사진 ${i+1} 보기`} aria-current={index===i} onClick={()=>jump(i)} className="flex h-8 w-6 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-[#18bf45]"><span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full transition-colors ${index===i ? "bg-[#18bf45]" : "bg-neutral-600 hover:bg-neutral-400"}`}/></button>)}
      {reelId && <button type="button" aria-label="상품 영상 보기" aria-current={video} onClick={()=>jump(imageCount)} className={`flex h-8 w-8 items-center justify-center rounded-full text-xs focus-visible:outline-2 focus-visible:outline-[#18bf45] ${video?"text-[#18bf45]":"text-neutral-500 hover:text-neutral-300"}`}><span aria-hidden="true">▶</span></button>}
    </div>}
    <dialog ref={dialogRef} aria-label="확대 이미지" onClick={e=>{if(e.target===e.currentTarget)dialogRef.current?.close();}} onKeyDown={e=>{e.stopPropagation();handleKeys(e,true);}} className="fixed inset-0 m-auto max-h-[100dvh] max-w-[100vw] overflow-hidden bg-transparent p-0 text-white backdrop:bg-black/90">
      <div className="relative flex h-[92dvh] w-[94vw] items-center justify-center">
        {activeImage && !video && <Image src={activeImage} alt={`${title} 확대 사진`} fill sizes="94vw" className="object-contain"/>}
        <button type="button" aria-label="확대 닫기" onClick={()=>dialogRef.current?.close()} className="absolute right-2 top-2 z-10 rounded-md border border-white/20 bg-black/70 px-4 py-2 text-sm hover:bg-white hover:text-black">Close</button>
        {imageCount>1 && <><button type="button" aria-label="이전 사진" onClick={()=>moveImage(-1)} className={`${arrowClass} left-1`}>‹</button><button type="button" aria-label="다음 사진" onClick={()=>moveImage(1)} className={`${arrowClass} right-1`}>›</button></>}
      </div>
    </dialog>
  </section>;
}
