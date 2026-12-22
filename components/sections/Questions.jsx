"use client";

import { useState } from "react";

const FAQS = [
  ["What is SVAVASS?", "SVAVASS is a planned estate for wellbeing and senior living near Bareilly, bringing together private residences, shared lifestyle spaces and wellness-focused amenities."],
  ["Where is SVAVASS located?", "The RERA-registered project is located at Khasra Nos. 1263, 1264, 1266, 1267 and 1268, Village Meuri Khurd Kalan, Bisalpur Road, Bareilly, Uttar Pradesh."],
  ["What homes are planned?", "SVAVASS is planned with 1, 2 and 3 BHK residences across three G+4 residential towers."],
  ["What wellness and medical-support facilities are planned?", "The proposed offering includes wellness and fitness spaces, physiotherapy and health counselling, an infirmary, doctor-on-call arrangements and a 24/7 on-site ambulance."],
  ["Can family and friends visit?", "The planned estate includes guest accommodation and gathering spaces. Please contact the team to discuss family visits and applicable arrangements."],
  ["How can I request floor plans and pricing?", "Use the \u201cRequest Floor Plans & Pricing\u201d enquiry option. The team will contact you with the available approved residence information."],
  ["What are the RERA registration and completion details?", "The registered project name is Senior Living, with RERA No. UPRERAPRJ151100/04/2026. The RERA-proposed completion date is 20 March 2028; this should not be represented as a confirmed possession date."],
];

// Topic tabs group the existing questions (by index into FAQS).
const TOPICS = [
  ["About SVAVASS", [0, 1, 6]],
  ["Homes & pricing", [2, 5]],
  ["Living here", [3, 4]],
];

export default function Questions() {
  const [topic, setTopic] = useState(0);
  const [open, setOpen] = useState(0);
  const list = TOPICS[topic][1];

  return (
    <section
      id="questions"
      className="pattern light"
      style={{
        backgroundColor: "#194339",
        color: "#FFFFFF",
        padding: "clamp(72px, 8vw, 120px) 0",
      }}
    >
      <div className="wrap g" style={{ alignItems: "start" }}>
        <div className="fq-intro" style={{ gridColumn: "1 / span 4" }}>
          <p className="hs-eyebrow" style={{ color: "#CDB27A" }}>
            FAQs
          </p>
          <h2 className="reveal hs-title" style={{ color: "#FFFFFF" }}>
            Good Questions. Thoughtful Answers.
          </h2>
          <p style={{ margin: "20px 0 0", fontSize: "1em", color: "#D6E2DE" }}>
            Here are a few useful things to know as you get to know SVAVASS.
          </p>
          <div className="fq-help is-desk">
            <h3>Still have a question?</h3>
            <p>Our team can help with floor plans, pricing and private visits.</p>
            <a href="/contact">
              Request a Call Back
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </div>
        </div>
        <div className="fq" style={{ gridColumn: "6 / span 7" }}>
          <div className="fq-tabs" role="tablist" aria-label="FAQ topics">
            {TOPICS.map(([label, ids], k) => (
              <button
                key={label}
                type="button"
                role="tab"
                aria-selected={k === topic}
                aria-controls="fq-list"
                className={"fq-tab" + (k === topic ? " is-on" : "")}
                onClick={() => {
                  setTopic(k);
                  setOpen(0);
                }}
              >
                {label}
                <span>{ids.length}</span>
              </button>
            ))}
          </div>
          <div className="fq-list" id="fq-list" role="tabpanel">
            {list.map((qi, k) => {
              const [q, a] = FAQS[qi];
              const isOpen = open === k;
              return (
                <div key={q} className={"fq-item" + (isOpen ? " is-open" : "")}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={"fq-a-" + qi}
                      onClick={() => setOpen(isOpen ? -1 : k)}
                    >
                      {q}
                      <span className="fq-toggle" aria-hidden="true">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <path d="M5 12h14" />
                          {!isOpen && <path d="M12 5v14" />}
                        </svg>
                      </span>
                    </button>
                  </h3>
                  <div className="fq-a" id={"fq-a-" + qi} hidden={!isOpen}>
                    <p>{a}</p>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="fq-help is-mob">
            <h3>Still have a question?</h3>
            <p>Our team can help with floor plans, pricing and private visits.</p>
            <a href="/contact">
              Request a Call Back
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
