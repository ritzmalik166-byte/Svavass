"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const P = "/assets/pages/";

// Each album: name, intro, row layout, and photos [src, alt, caption, frame].
const ALBUMS = [
  ["The Estate", "Paths, water and open sky, all within one connected estate.", "is-wide-arch", [
    [P + "couple-water.jpg", "An older couple walking hand in hand along a garden path beside the water", "Take the longer way home.", ""],
    [P + "cabanas.jpg", "Curtained cabanas and lounge seating around a reflecting pool", "A place to sit, pause and take in the view.", "is-arch"],
  ]],
  ["Homes", "Private homes with light, space and room for the way you live.", "is-arch-wide", [
    [P + "living-room.jpg", "A bright living room with glass doors open to a private garden", "Come back to a place that’s yours.", "is-arch"],
    [P + "grandmother-hug.jpg", "A grandmother hugging her granddaughter as the family arrives", "Make time for your people.", ""],
  ]],
  ["Clubhouse", "Approximately 68,700 sq. ft. of places to swim, play, read and gather.", "is-three", [
    [P + "clubhouse-pool.jpg", "The clubhouse pool and jacuzzi at dusk", "There’s always another favourite.", ""],
    [P + "library.jpg", "A resident reading the newspaper in the club library", "Time well spent.", "is-arch-sm"],
    [P + "pickleball.jpg", "A resident playing pickleball on the estate courts", "One more round.", ""],
  ]],
  ["Wellness", "Time for movement, rest and a little care, whenever you want it.", "is-wide-arch", [
    [P + "pranayama.jpg", "A resident practising pranayama on a garden deck", "Your kind of feeling good.", ""],
    [P + "doctor-resident.jpg", "A doctor chatting with a resident beside the pool", "Here when it matters.", "is-arch"],
  ]],
  ["Gardens", "Some days are better without a shortcut.", "is-arch-wide", [
    [P + "garden-path.jpg", "An older couple walking hand in hand along a flowering garden path", "Take in the small details on a longer walk.", "is-arch"],
    [P + "lotus-cabanas.jpg", "Cabanas beside a lotus pond, with lavender and hydrangeas in front", "Stay as long as you’d like.", ""],
  ]],
  ["Gathering Spaces", "Moments are better when shared.", "is-three", [
    [P + "amphitheatre.jpg", "Residents enjoying a sitar and tabla performance at the amphitheatre", "Moments are better when shared.", ""],
    [P + "friends-dining.jpg", "Four friends laughing over a meal at a round dining table", "Good company.", "is-arch-sm"],
    [P + "family-visit.jpg", "A grandmother greeting her granddaughter on the steps as the family arrives", "A warm welcome, every visit.", ""],
  ]],
];

const FILTERS = ["All", ...ALBUMS.map((a) => a[0])];

function Chevron({ dir }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={dir === "l" ? "M15 5l-7 7 7 7" : dir === "r" ? "M9 5l7 7-7 7" : "M6 6l12 12M18 6L6 18"} />
    </svg>
  );
}

export default function GalleryAlbums() {
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState(-1);

  const shown = ALBUMS.filter((a) => filter === "All" || a[0] === filter);
  // Flat list of the visible photos, so the lightbox can step through them.
  const flat = shown.flatMap((a) => a[3].map((p) => [...p, a[0]]));

  const close = useCallback(() => setOpen(-1), []);
  const step = useCallback(
    (d) => setOpen((i) => (i + d + flat.length) % flat.length),
    [flat.length],
  );

  useEffect(() => {
    if (open < 0) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, close, step]);

  const chipsRef = useRef(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);
  const updateArrows = useCallback(() => {
    const el = chipsRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);
  useEffect(() => {
    updateArrows();
    window.addEventListener("resize", updateArrows);
    return () => window.removeEventListener("resize", updateArrows);
  }, [updateArrows]);
  const scrollChips = (dir) => {
    const el = chipsRef.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.7, behavior: "smooth" });
  };

  let n = -1;
  const cur = open >= 0 ? flat[open] : null;

  return (
    <>
      <div className="gl-chips-box">
      <button
        type="button"
        className="gl-chips-arrow is-prev"
        aria-label="Scroll filters left"
        hidden={!canPrev}
        onClick={() => scrollChips(-1)}
      >
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
      </button>
      <ul className="gl-chips" aria-label="Filter the gallery" ref={chipsRef} onScroll={updateArrows}>
        {FILTERS.map((f) => (
          <li key={f}>
            <button
              type="button"
              className="gl-chip"
              aria-pressed={filter === f ? "true" : "false"}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          </li>
        ))}
      </ul>
      <button
        type="button"
        className="gl-chips-arrow is-next"
        aria-label="Scroll filters right"
        hidden={!canNext}
        onClick={() => scrollChips(1)}
      >
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l6 6-6 6" /></svg>
      </button>
      </div>

      {shown.map(([name, intro, layout, photos]) => {
        const idx = ALBUMS.findIndex((a) => a[0] === name) + 1;
        const id = "al-" + idx;
        return (
          <section key={name} className="gl-album" aria-labelledby={id}>
            <div className="sp-split gl-album-head">
              <div>
                <p className="sp-eyebrow">
                  0{idx}&nbsp;&nbsp;·&nbsp;&nbsp;{photos.length} visuals
                </p>
                <h2 id={id} className="sp-h3">
                  {name}
                </h2>
              </div>
              <p className="sp-lead">{intro}</p>
            </div>
            <ul className={"gl-row " + layout}>
              {photos.map(([src, alt, cap, frame]) => {
                n += 1;
                const i = n;
                return (
                  <li key={src} className="gl-item">
                    <button
                      type="button"
                      onClick={() => setOpen(i)}
                      aria-label={"View larger: " + alt}
                    >
                      <span className={"gl-frame " + frame}>
                        <img src={src} alt={alt} loading="lazy" />
                      </span>
                      <span className="gl-cap">{cap}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}

      {cur && (
        <div
          className="gl-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={cur[2]}
          onClick={(e) => e.target === e.currentTarget && close()}
        >
          <figure>
            <img src={cur[0]} alt={cur[1]} />
            <figcaption>
              {cur[2]}
              <span>
                {cur[4]} · {open + 1} of {flat.length}
              </span>
            </figcaption>
          </figure>
          <button type="button" className="gl-lb-btn close" aria-label="Close" onClick={close} autoFocus>
            <Chevron />
          </button>
          <button type="button" className="gl-lb-btn prev" aria-label="Previous photo" onClick={() => step(-1)}>
            <Chevron dir="l" />
          </button>
          <button type="button" className="gl-lb-btn next" aria-label="Next photo" onClick={() => step(1)}>
            <Chevron dir="r" />
          </button>
        </div>
      )}
    </>
  );
}
