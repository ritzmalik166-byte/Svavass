"use client";

import { useEffect, useState } from "react";

const LINKS = [
  ["/about", "About Us"],
  ["/gallery", "Gallery"],
  ["/careers", "Careers"],
  ["/contact", "Contact Us"],
];

// Text size: three symbol buttons (zoom out, reset, zoom in) stepping through
// the three sizes held by HomePage (normal, larger, largest).
const STEPS = [
  ["pressedA", "setA", "normal"],
  ["pressedB", "setB", "larger"],
  ["pressedC", "setC", "largest"],
];

function ZoomIcon({ kind }) {
  const common = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2.2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
    focusable: "false",
  };
  if (kind === "reset")
    return (
      <svg {...common}>
        <path d="M4 12a8 8 0 1 0 2.6-5.9" />
        <path d="M4 4v4.5h4.5" />
      </svg>
    );
  return (
    <svg {...common}>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="M15.5 15.5 21 21" />
      <path d="M7.5 10.5h6" />
      {kind === "in" && <path d="M10.5 7.5v6" />}
    </svg>
  );
}

function TextSize({ v, className }) {
  const at = Math.max(
    0,
    STEPS.findIndex(([pressed]) => v[pressed] === "true"),
  );
  const go = (i) => v[STEPS[i][1]];
  return (
    <div
      role="group"
      aria-label="Text size"
      className={"text-size " + className}
    >
      <span className="text-size-label">Text size</span>
      <button
        type="button"
        aria-label="Make text smaller"
        title="Make text smaller"
        disabled={at === 0}
        onClick={at > 0 ? go(at - 1) : undefined}
      >
        <ZoomIcon kind="out" />
      </button>
      <button
        type="button"
        aria-label="Reset text size"
        title="Reset text size"
        disabled={at === 0}
        onClick={go(0)}
      >
        <ZoomIcon kind="reset" />
      </button>
      <button
        type="button"
        aria-label="Make text larger"
        title="Make text larger"
        disabled={at === STEPS.length - 1}
        onClick={at < STEPS.length - 1 ? go(at + 1) : undefined}
      >
        <ZoomIcon kind="in" />
      </button>
      <span className="text-size-status" role="status">
        Text size: {STEPS[at][2]}
      </span>
    </div>
  );
}

export default function Header({ v }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  // Close the mobile menu on Escape, and when the screen becomes wide enough
  // for the full navigation bar.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const wide = window.matchMedia("(min-width: 1361px)");
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <header
      className="site-header"
      style={{
        position: "sticky",
        top: "0",
        zIndex: "40",
        background: "rgba(255, 255, 255, 0.97)",
        borderBottom: "1px solid #E8E0CF",
        boxShadow: "0 6px 20px rgba(16, 48, 42, 0.06)",
      }}
    >
      <div className="wrap header-row">
        <a
          href="/"
          aria-label="SVAVASS home"
          style={{ display: "block" }}
          onClick={close}
        >
          <img
            className="header-logo"
            src="/assets/logo-svavass.png"
            alt="SVAVASS, an estate for wellbeing and senior living"
            style={{ width: "auto", display: "block" }}
          />
        </a>
        <nav
          id="main-nav"
          className={"nav main-nav" + (open ? " is-open" : "")}
          aria-label="Main"
        >
          {LINKS.map(([href, label]) => (
            <a key={href} href={href} onClick={close}>
              {label}
            </a>
          ))}
          <TextSize v={v} className="nav-text-size" />
          <a
            className="btn-gold header-cta nav-cta"
            href="/contact#visit"
            onClick={close}
          >
            Plan a Private Visit
          </a>
        </nav>
        <div className="header-end">
          <TextSize v={v} className="bar-text-size" />
          <a
            className="btn-gold header-cta bar-cta"
            href="/contact#visit"
            onClick={close}
          >
            Plan a Private Visit
          </a>
          <button
            type="button"
            className="nav-toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open ? "true" : "false"}
            aria-controls="main-nav"
            onClick={() => setOpen(!open)}
          >
            <svg
              aria-hidden="true"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path
                d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"}
              />
            </svg>
          </button>
        </div>
      </div>
      <span className="scroll-progress" aria-hidden="true" />
    </header>
  );
}
