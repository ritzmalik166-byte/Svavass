"use client";

import { useEffect, useState } from "react";

const LINKS = [
  ["#estate", "The Estate"],
  ["#day", "A Day Here"],
  ["#residences", "Residences"],
  ["#care", "Wellness & Care"],
  ["#club", "The Club"],
  ["#gallery", "Gallery"],
  ["#location", "Location"],
  ["#questions", "Questions"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  // Close the mobile menu on Escape, and when the screen becomes wide enough
  // for the full navigation bar.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const wide = window.matchMedia("(min-width: 1181px)");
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
          href="#top"
          aria-label="DFPL Group home"
          style={{ display: "block" }}
          onClick={close}
        >
          <img
            className="header-logo"
            src="/assets/logo-dfpl.png"
            alt="DFPL Group"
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
          <a
            className="btn-gold header-cta nav-cta"
            href="#visit"
            onClick={close}
          >
            Plan a Private Visit
          </a>
        </nav>
        <a
          className="btn-gold header-cta bar-cta"
          href="#visit"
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
    </header>
  );
}
