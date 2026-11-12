"use client";

import { useEffect, useRef, useState } from "react";
import type { Content } from "../content";

/** Top bar: clear over the hero, solid once you scroll. Holds the language switch. Also wakes up the scroll reveals. */
export default function Nav({ t }: { t: Content["nav"] }) {
  const [solid, setSolid] = useState(false);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setSolid(window.scrollY > 60);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.current?.style.setProperty("--p", String(max > 0 ? Math.min(1, window.scrollY / max) : 0));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <nav className={`nav${solid ? " solid" : ""}`}>
      <span className="nav-brand">{t.brand}</span>
      <span className="nav-right">
        <span className="nav-date">{t.date}</span>
        {/* A plain link on purpose: a full page load restarts the scroll animations in the new language. */}
        <a href={t.switchHref} className="nav-lang" aria-label={t.switchLong}>
          <span className="lang-long">{t.switchLong}</span>
          <span className="lang-short">{t.switchShort}</span>
        </a>
        <a href="#rooms" className="nav-cta">{t.cta}</a>
      </span>
      <div ref={bar} className="nav-progress" />
    </nav>
  );
}
