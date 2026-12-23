"use client";

import { useEffect, useRef, useState } from "react";

const SLIDES = [
  {
    key: "yoga",
    name: "Yoga & Meditation",
    eyebrow: "Gentle movement, quiet minds",
    body: "Guided yoga and meditation in calm, shaded pavilions help residents stay supple and settled. Every session can be taken at an easy pace, with chairs and props for anyone who prefers support.",
    points: [
      "Guided group and one-to-one sessions",
      "Chair yoga for a gentler practice",
      "Quiet corners for meditation and breathwork",
    ],
    alt: "Older residents meditating on yoga mats in an open garden pavilion beside a lake",
  },
  {
    key: "ayurveda",
    name: "Ayurveda Wellness & Spa",
    eyebrow: "Traditional care, close to home",
    body: "Ayurvedic therapies and spa treatments are planned within the estate, so restorative care is a short walk from your door rather than a trip across the city.",
    points: ["Ayurvedic massage and oil therapies", "Relaxation rooms for unhurried recovery"],
    alt: "A carved wooden Ayurveda treatment bed in a calm spa room opening onto a garden",
  },
  {
    key: "panchakarma",
    name: "Panchakarma",
    eyebrow: "A classical approach to renewal",
    body: "Panchakarma follows the classical Ayurvedic method of cleansing and renewal. Programmes are planned to be guided by qualified practitioners and shaped around each resident’s needs.",
    points: [
      "Consultation before every programme",
      "Practitioner-led therapies",
      "Rest and diet guidance between sessions",
    ],
    alt: "A practitioner giving an older woman Shirodhara, a Panchakarma oil therapy",
  },
  {
    key: "naturopathy",
    name: "Naturopathy",
    eyebrow: "Healing through natural routines",
    body: "Naturopathy uses diet, water, sunlight and rest to support everyday wellbeing. It sits naturally alongside the estate’s gardens and open green spaces.",
    points: ["Diet and lifestyle guidance", "Hydrotherapy and natural treatments"],
    alt: "An older couple walking barefoot on a garden path beside a water channel",
  },
  {
    key: "swimming",
    name: "Swimming & Fitness",
    eyebrow: "Active days at your own rhythm",
    body: "A pool and fitness spaces designed with seniors in mind make regular movement easy to keep up, whether that means a slow swim or a light morning workout.",
    points: [
      "Pool for relaxed laps and aqua exercise",
      "Low-impact fitness equipment",
      "Space for group activity classes",
    ],
    alt: "An older man swimming laps in the palm-lined estate pool",
  },
  {
    key: "physio",
    name: "Physiotherapy & Health Counselling",
    eyebrow: "Support that keeps you moving",
    body: "Physiotherapy and health counselling are included in the wellness and care offering, helping residents recover well and stay confident in daily movement.",
    points: ["Mobility and recovery sessions", "Regular health conversations with experts"],
    alt: "A physiotherapist guiding a seated resident through a resistance-band exercise",
  },
];

const pad = (n) => String(n).padStart(2, "0");


export default function WellnessSlider() {
  const [i, setI] = useState(0);
  const track = useRef(null);
  const n = SLIDES.length;
  const s = SLIDES[i];
  const go = (k) => setI((k + n) % n);

  // Keep the active card in view inside the scrolling track.
  useEffect(() => {
    const el = track.current?.children[i];
    if (!el) return;
    const t = track.current;
    t.scrollTo({ left: el.offsetLeft - t.offsetLeft - 4, behavior: "smooth" });
  }, [i]);

  return (
    <div className="wl" aria-roledescription="carousel" aria-label="Wellness spaces">
      <div className="wl-show">
        <div className="wl-media">
          {SLIDES.map((d, k) => (
            <img
              key={d.key}
              src={`/assets/wellness/${d.key}.png`}
              alt={k === i ? d.alt : ""}
              aria-hidden={k !== i}
              className={k === i ? "is-on" : ""}
              loading={k === 0 ? "eager" : "lazy"}
            />
          ))}
          <span className="wl-count">
            <b>{pad(i + 1)}</b> / {pad(n)}
          </span>
        </div>
        <div className="wl-details" aria-live="polite" key={s.key}>
          <div>
            <div className="wl-eyebrow">
              <span className="wl-badge">
                <img src={`/assets/icon-${s.key === "physio" ? "physiotherapy" : s.key}.png`} alt="" width="52" height="52" />
              </span>
              <p>{s.eyebrow}</p>
            </div>
            <h3>{s.name}</h3>
            <p className="wl-body">{s.body}</p>
          </div>
          <ul>
            {s.points.map((p) => (
              <li key={p}>
                <img src="/assets/wellness/dot.svg" alt="" width="8" height="8" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="wl-controls">
        <div className="wl-progress">
          <p>Explore the wellness spaces</p>
          <span className="wl-bar" aria-hidden="true">
            <span style={{ width: `${((i + 1) / n) * 100}%` }} />
          </span>
          <p className="wl-num">
            {pad(i + 1)} / {pad(n)}
          </p>
        </div>
        <div className="wl-arrows">
          <button type="button" className="wl-arrow" aria-label="Previous wellness space" onClick={() => go(i - 1)}>
            <img src="/assets/wellness/arrow-prev.svg" alt="" width="18" height="18" />
          </button>
          <button type="button" className="wl-arrow is-next" aria-label="Next wellness space" onClick={() => go(i + 1)}>
            <img src="/assets/wellness/arrow-next.svg" alt="" width="18" height="18" />
          </button>
        </div>
      </div>

      <div className="wl-track" ref={track} role="group" aria-label="Choose a wellness space">
        {SLIDES.map((d, k) => (
          <button
            key={d.key}
            type="button"
            className={"wl-card" + (k === i ? " is-on" : "")}
            aria-pressed={k === i}
            onClick={() => setI(k)}
          >
            <img src={`/assets/wellness/${d.key}-thumb.png`} alt="" width="72" height="72" loading="lazy" />
            <span>
              <small>{pad(k + 1)}</small>
              {d.name}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
