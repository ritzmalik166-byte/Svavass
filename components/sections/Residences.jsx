"use client";

import { useState } from "react";

/* Pin centres on the photo (Figma 620:346, 618 x 675), in % */
const PINS = {
  1: [6.1, 55],
  2: [23.1, 77.9],
  3: [65, 45.9],
  4: [42.6, 92],
};

const CHIPS = [
  "Modular kitchen with chimney and hob",
  "Wardrobes",
  "Lift-lobby seating",
  "Panic buttons",
  "Selected study/attendant rooms",
];

function Leaf() {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#A5864A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "0 0 16px" }}>
      <path d="M5 19c0-8.3 5.7-14 14-14 0 8.3-5.7 14-14 14z" />
      <path d="M5 19l8-8" />
    </svg>
  );
}

function Chevron({ color }) {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "0 0 18px" }}>
      <path d="M9 6l6 6-6 6" />
    </svg>
  );
}

export default function Residences({ v }) {
  const [active, setActive] = useState(1);
  const spots = v.spots;
  const cur = spots.find((s) => s.n === active) || spots[0];
  const [px, py] = PINS[cur.n] || [50, 50];
  const cardRight = px > 50;

  return (
    <section id="residences" className="pattern-cream res">
      <div className="wrap res-wrap">
        <div className="res-left">
          <h2 className="reveal res-title">A Home That Lets Life Feel Easier</h2>
          <p className="res-intro">
            The most thoughtful features are often the ones that simply make an
            ordinary day better.
          </p>

          <ol className="res-list">
            {spots.map((s) => {
              const on = s.n === active;
              return (
                <li key={s.n}>
                  <button
                    type="button"
                    aria-pressed={on}
                    className={"res-row" + (on ? " is-on" : "")}
                    onClick={() => setActive(s.n)}
                    onFocus={() => setActive(s.n)}
                  >
                    <span aria-hidden="true" className="res-num">{s.n}</span>
                    <span className="res-text">
                      <span className="res-label">{s.label}</span>
                      <span className="res-desc">{s.desc}</span>
                    </span>
                    <Chevron color={on ? "#FFFFFF" : "#A5864A"} />
                  </button>
                </li>
              );
            })}
          </ol>

          <p className="res-also">Also in the residences</p>
          <ul className="res-chips">
            {CHIPS.map((c) => (
              <li key={c} className="res-chip">
                <Leaf />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>

        <figure className="res-figure">
          <div className="res-photo">
            <img
              src="/assets/residences-interior.jpg"
              alt="A bright living room with a grab rail along the corridor and glass doors open to a private garden"
            />
            <p className="res-hint">
              <span aria-hidden="true" />
              Tap a number to explore
            </p>
            {spots.map((s) => {
              const [x, y] = PINS[s.n] || [50, 50];
              const on = s.n === active;
              return (
                <button
                  key={s.n}
                  type="button"
                  aria-label={s.label}
                  aria-pressed={on}
                  className={"res-pin" + (on ? " is-on" : "")}
                  style={{ left: x + "%", top: y + "%" }}
                  onClick={() => setActive(s.n)}
                >
                  {s.n}
                </button>
              );
            })}
            <div
              key={cur.n}
              className="res-card"
              role="status"
              style={{
                top: `clamp(16px, calc(${py}% - 60px), calc(100% - 160px))`,
                ...(cardRight
                  ? { right: `calc(${100 - px}% + 40px)` }
                  : { left: `calc(${px}% + 40px)` }),
              }}
            >
              <p className="res-card-eyebrow">
                Feature {String(cur.n).padStart(2, "0")} of {String(spots.length).padStart(2, "0")}
              </p>
              <p className="res-card-title">{cur.label}</p>
              <p className="res-card-desc">{cur.desc}</p>
            </div>
          </div>
          <figcaption className="res-caption">
            Illustrative interior; approved specifications prevail.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
