"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

import type { Content } from "../content";

export type Shot = { src: string; alt: string };

/** A grid of photos. Tap one to open it full-screen; arrows, swipe and Esc all work. */
export default function Gallery({ shots, className, sizes, ui }: { shots: Shot[]; className: string; sizes: string; ui: Content["ui"] }) {
  const [open, setOpen] = useState<number | null>(null);
  const touchX = useRef<number | null>(null);
  const isOpen = open !== null;

  const step = useCallback(
    (d: number) => setOpen((i) => (i === null ? i : (i + d + shots.length) % shots.length)),
    [shots.length]
  );

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [isOpen, step]);

  return (
    <>
      <div className={className}>
        {shots.map((s, i) => (
          <button
            key={s.src}
            type="button"
            className="tile reveal"
            data-view={ui.view}
            style={{ ["--d" as string]: `${(i % 3) * 0.08}s` }}
            onClick={() => setOpen(i)}
            aria-label={`${ui.viewPhoto}: ${s.alt}`}
          >
            <Image src={s.src} alt={s.alt} fill sizes={sizes} style={{ objectFit: "cover" }} />
          </button>
        ))}
      </div>

      {open !== null && (
        <div
          className="lb"
          dir="ltr"
          role="dialog"
          aria-modal="true"
          aria-label={shots[open].alt}
          onClick={() => setOpen(null)}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            touchX.current = null;
            if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
          }}
        >
          <button type="button" className="lb-btn lb-close" aria-label={ui.close} onClick={() => setOpen(null)}>×</button>
          <button type="button" className="lb-btn lb-prev" aria-label={ui.prev} onClick={(e) => { e.stopPropagation(); step(-1); }}>‹</button>
          <button type="button" className="lb-btn lb-next" aria-label={ui.next} onClick={(e) => { e.stopPropagation(); step(1); }}>›</button>
          <div className="lb-stage">
            <Image key={shots[open].src} src={shots[open].src} alt={shots[open].alt} fill sizes="92vw" />
          </div>
          <div className="lb-cap">{shots[open].alt} · {open + 1} / {shots.length}</div>
        </div>
      )}
    </>
  );
}
