"use client";

import { useEffect } from "react";

// Scroll-linked: as the block scrolls up the screen, its photo slides down
// and settles exactly on the paper layer behind it. --place runs 0 → 1:
// 0 when the block's top enters the bottom of the screen, 1 once its
// middle reaches the middle of the screen.
export default function PlaceOnScroll({ selector = ".cr-art" }) {
  useEffect(() => {
    const els = [...document.querySelectorAll(selector)];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((el) => el.style.setProperty("--place", "1"));
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const h = window.innerHeight;
      els.forEach((el) => {
        const r = el.getBoundingClientRect();
        const start = h; // top of block at bottom of screen
        const end = h / 2 - r.height / 2; // block centred on screen
        const p = Math.min(1, Math.max(0, (start - r.top) / (start - end)));
        el.style.setProperty("--place", p.toFixed(3));
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [selector]);
  return null;
}
