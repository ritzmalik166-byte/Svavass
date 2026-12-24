"use client";

import { useState } from "react";

const GROUPS = [
  [
    "Health, wellness & movement",
    [
      "Naturopathy; Ayurveda wellness; spa; Panchakarma",
      "Physiotherapy and health counselling",
      "Yoga, meditation, pranayama, dance, Pilates and aerobics hall",
      "Outdoor yoga pavilion and meditation zone",
      "Gymnasium, swimming pool, kids’ pool and Jacuzzi",
      "Walking track, lawn walk, reflexology path and outdoor fitness zone",
    ],
  ],
  [
    "Sports & games",
    [
      "Squash, box cricket, pickleball and badminton court",
      "Golf putting green",
      "Billiards and pool tables",
      "Cards room; carrom; table tennis and other indoor games",
    ],
  ],
  [
    "Nature & outdoor life",
    [
      "Landscaped green and open gardens; outdoor seating and benches",
      "Water body with cabanas and lotus pond",
      "Herbal and aromatic gardens",
      "Gazebos and pergolas; outdoor swings; bonfire area",
      "Children’s play area; grand temple",
      "Amphitheatre and outdoor banquet party lawn",
    ],
  ],
  [
    "Culture, leisure & gatherings",
    [
      "Music room, library and art-and-craft room",
      "Multipurpose activity hall and mini-theatre lounge",
      "Four banquet halls; meeting room; ladies’ room",
      "Alfresco patio and arrival plaza porch",
    ],
  ],
  [
    "Dining, hospitality & everyday convenience",
    [
      "Community dining restaurant; nutrition care; bar lounge",
      "36 Guest Rooms",
      "Concierge services and bill-payment assistance",
      "Mini mart; ladies’ and gents’ salons",
      "Delivery facility; in-house plumber and electrician",
      "Sanitation and garbage disposal; well-lit streets and common areas",
      "Parking zones around the estate; 24/7 power backup",
    ],
  ],
  [
    "Safety, support & age-friendly residences",
    [
      "Gated entry, 24/7 security guards and CCTV monitoring",
      "Control room to monitor the emergency-response system",
      "24/7 on-site ambulance; doctor on call; in-home panic buttons",
      "Lift with automatic-rescue device in case of power failure",
      "Wheelchair-friendly community planning; lift-lobby seating",
      "Skid-resistant tiles; grab rails for support",
      "Modular kitchen with chimney and hob; wardrobes",
      "Attendant/study room (subject to individual layout)",
    ],
  ],
  [
    "Green infrastructure",
    ["Rainwater Harvesting System", "Sewage-treatment plant (STP)", "Rooftop solar panels"],
  ],
];

const Chevron = () => (
  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 6l6 6-6 6" />
  </svg>
);
const Leaf = () => (
  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#BB9A58" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 19c0-8.3 5.7-14 14-14 0 8.3-5.7 14-14 14z" />
    <path d="M5 19l8-8" />
  </svg>
);

export default function Amenities() {
  const [on, setOn] = useState(0);
  // On small screens the tabs work as an accordion; -1 means all closed.
  const [title, items] = GROUPS[on < 0 ? 0 : on];

  const pick = (k, e) => {
    const mobile = window.matchMedia("(max-width: 900px)").matches;
    if (!mobile) return setOn(k);
    const next = k === on ? -1 : k;
    setOn(next);
    if (next >= 0) {
      const btn = e.currentTarget;
      requestAnimationFrame(() => btn.scrollIntoView({ behavior: "smooth", block: "start" }));
    }
  };

  const list = (group, key) => (
    <ul className="am-items" key={key}>
      {group.map((a) => (
        <li key={a}>
          <span className="am-ico">
            <Leaf />
          </span>
          <span>{a}</span>
        </li>
      ))}
    </ul>
  );

  return (
    <section
      id="amenities"
      className="light"
      style={{
        backgroundColor: "#194339",
        color: "#FFFFFF",
        padding: "clamp(72px, 8vw, 120px) 0",
      }}
    >
      <div className="wrap g facilities-layout">
        <div style={{ gridColumn: "1 / span 7" }}>
          <p className="hs-eyebrow" style={{ color: "#CDB27A" }}>
            Amenities &amp; services
          </p>
          <h2>
            Complete Amenities &amp; Services
          </h2>
        </div>
        <p className="facilities-intro">
          From the things you love doing to the details you need not think
          about, SVAVASS brings a wide variety of planned spaces and services
          together. Explore them by interest.
        </p>

        <div className="am" style={{ gridColumn: "1 / -1" }}>
          <div className="am-tabs" role="tablist" aria-label="Amenity categories">
            {GROUPS.map(([t, group], k) => (
              <div key={t} className="am-row">
              <button
                type="button"
                role="tab"
                id={"am-tab-" + k}
                aria-selected={k === on}
                aria-expanded={k === on}
                aria-controls="am-panel"
                className={"am-tab" + (k === on ? " is-on" : "")}
                onClick={(e) => pick(k, e)}
              >
                <span className="am-text">
                  <span className="am-name">{t}</span>
                </span>
                <Chevron />
              </button>
              {k === on && <div className="am-inline">{list(group, "m" + k)}</div>}
              </div>
            ))}
          </div>

          <div className="am-panel" id="am-panel" role="tabpanel" aria-labelledby={"am-tab-" + on}>
            <div className="am-head">
              <div>
                <h3>{title}</h3>
              </div>
            </div>
            {list(items, on)}
          </div>
        </div>
      </div>
    </section>
  );
}
