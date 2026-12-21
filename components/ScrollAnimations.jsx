"use client";

import { useEffect } from "react";

// Scroll-driven motion for the whole page. Elements are tagged here (not in
// the markup) so the page stays fully visible if scripts are off or the
// visitor prefers reduced motion. Styles live in globals.css ("Scroll
// animations").
//
//   words   headings: each word rises out of a mask, one after another
//   left / right / up   content columns glide in from their own side
//   pop     cards, tiles and stats scale up softly
//   side    list rows and table rows slide in, in sequence
//   img     photos wipe open from their side while settling from a zoom
//   parallax  photos drift inside their frame as the page scrolls
//   hero    the hero photo moves slower than the page and its text fades out
export default function ScrollAnimations() {
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = document.querySelector(".page");
    if (!root) return;
    const vh = window.innerHeight;
    const vw = document.documentElement.clientWidth;
    const tagged = [];
    const undo = [];
    const tag = (el, kind, delay = 0) => {
      if (!el || el.dataset.anim) return false;
      // Leave anything already on screen alone so nothing flashes on load.
      const r = el.getBoundingClientRect();
      if (r.top < vh * 0.92 && (r.width || r.height)) return false;
      el.dataset.anim = kind;
      if (delay) el.style.setProperty("--anim-delay", delay + "ms");
      tagged.push(el);
      return true;
    };
    const stagger = (i, step = 90, max = 540) => Math.min(i * step, max);
    // Which side of the page a block sits on (single-column layouts: neither).
    const sideOf = (el) => {
      const r = el.getBoundingClientRect();
      if (!r.width || r.width > vw * 0.7) return "";
      const mid = r.left + r.width / 2;
      return mid < vw * 0.45 ? "left" : mid > vw * 0.55 ? "right" : "";
    };
    const scope = "section:not(#top), footer";
    const all = (sel) => root.querySelectorAll(`:is(${scope}) ${sel}`);

    // 1. Headings: split into words that rise out of a mask.
    all("h2").forEach((h) => {
      if (h.children.length || !tag(h, "words")) return;
      const original = h.textContent;
      h.setAttribute("aria-label", original);
      h.textContent = "";
      original.split(/(\s+)/).forEach((part, i) => {
        if (!part.trim()) return h.appendChild(document.createTextNode(" "));
        const mask = document.createElement("span");
        mask.className = "a-word";
        mask.setAttribute("aria-hidden", "true");
        const inner = document.createElement("span");
        inner.textContent = part;
        inner.style.setProperty("--anim-delay", Math.min(i * 35, 700) + "ms");
        mask.appendChild(inner);
        h.appendChild(mask);
      });
      undo.push(() => {
        h.textContent = original;
        h.removeAttribute("aria-label");
      });
    });

    // 2. Photos: wipe open from their side, then drift (parallax) on scroll.
    const parallax = [];
    all("img").forEach((img) => {
      // Logos are not photos: no zoom, wipe or parallax drift.
      if (
        img.closest(".g-scene, .map-card, .cr-art, .wl, .gal-grid, #club") ||
        img.matches(".logo, .ft-logo") ||
        img.closest(".gl-lightbox") ||
        img.width < 60
      )
        return;
      let frame = img.parentElement;
      const pinned =
        frame.classList.contains("zoomwrap") || frame.querySelector(".pin");
      if (frame.classList.contains("zoomwrap")) frame = frame.parentElement;
      const dir = sideOf(frame);
      if (tag(frame, "img") && dir) frame.dataset.dir = dir;
      // Photos with markers placed on them must not move under the markers.
      if (!pinned && !frame.dataset.par) {
        frame.dataset.par = "";
        parallax.push(frame);
      }
    });

    // 3. Layout blocks. A block that holds a heading animates piece by piece
    //    (label, heading words, text); other blocks glide in from their side.
    all(":is(.g, .wrap, .sp-wrap, .sp-split)").forEach((box) => {
      [...box.children].forEach((el, i) => {
        if (
          el.classList.contains("g") ||
          el.matches(".g-scene, [aria-hidden='true']")
        )
          return;
        if (el.querySelector(":scope > h2")) {
          [...el.children].forEach((kid, k) => tag(kid, "up", stagger(k, 120)));
          return;
        }
        tag(el, sideOf(el) || "up", stagger(i));
      });
    });

    // 4. Repeated items: cards, tiles, questions and stats pop in; list rows
    //    and table rows slide in one after another.
    const groups =
      "article, figure, details, .stats-grid > div, #project dl > div, ul > li, ol > li, tbody > tr";
    const seen = new Map();
    all(`:is(${groups})`).forEach((el) => {
      if (el.closest(".g-scene, .main-nav, .gal-grid")) return;
      const i = seen.get(el.parentElement) || 0;
      seen.set(el.parentElement, i + 1);
      tag(
        el,
        el.matches("li, tr, details") ? "side" : "pop",
        stagger(i, 70, 490),
      );
    });

    all(".ft-word").forEach((word) => tag(word, "wordmark"));
    root.classList.add("anim-on");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          en.target.dataset.in = "";
          io.unobserve(en.target);
        });
      },
      // The tall top margin counts everything above the screen as "seen", so
      // jumping down the page (menu links, fast flicks) never leaves content
      // hidden behind you.
      { threshold: 0.12, rootMargin: "100000px 0px -6% 0px" },
    );
    tagged.forEach((el) => io.observe(el));

    // Only photos near the screen take part in the parallax pass.
    const near = new Set();
    const parIO = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) =>
          en.isIntersecting ? near.add(en.target) : near.delete(en.target),
        ),
      { rootMargin: "20% 0px 20% 0px" },
    );
    parallax.forEach((el) => parIO.observe(el));

    const bar = document.querySelector(".scroll-progress");
    const header = document.querySelector(".site-header");
    const hero = document.querySelector("#top");
    let raf = 0;
    const frame = () => {
      raf = 0;
      const y = window.scrollY;
      const h = window.innerHeight;
      const max = document.documentElement.scrollHeight - h;
      if (bar)
        bar.style.transform = `scaleX(${(max > 0 ? y / max : 0).toFixed(4)})`;
      header?.classList.toggle("is-scrolled", y > 24);
      if (hero) {
        const p = Math.min(1, Math.max(0, y / (hero.offsetHeight || 1)));
        hero.style.setProperty("--hero-p", p.toFixed(3));
      }
      near.forEach((el) => {
        const r = el.getBoundingClientRect();
        // -1 when the photo is just below the screen, +1 when just above it.
        const p = (h / 2 - (r.top + r.height / 2)) / (h / 2 + r.height / 2);
        el.style.setProperty("--par", Math.max(-1, Math.min(1, p)).toFixed(3));
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    frame();

    return () => {
      io.disconnect();
      parIO.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
      root.classList.remove("anim-on");
      undo.forEach((fn) => fn());
      hero?.style.removeProperty("--hero-p");
      parallax.forEach((el) => {
        delete el.dataset.par;
        el.style.removeProperty("--par");
      });
      tagged.forEach((el) => {
        delete el.dataset.anim;
        delete el.dataset.in;
        delete el.dataset.dir;
        el.style.removeProperty("--anim-delay");
      });
    };
  }, []);

  return null;
}
