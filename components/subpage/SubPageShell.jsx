"use client";

import { useState } from "react";
import ScrollAnimations from "../ScrollAnimations";
import Header from "../sections/Header";
import Footer from "../sections/Footer";

// Shared frame for the inner pages (About, Contact, Gallery): the site
// header with its text-size control, the page content, and the footer.
const SIZES = { normal: "19px", larger: "21px", largest: "23px" };

export default function SubPageShell({ children }) {
  const [size, setSize] = useState("normal");

  const v = {
    pressedA: size === "normal" ? "true" : "false",
    pressedB: size === "larger" ? "true" : "false",
    pressedC: size === "largest" ? "true" : "false",
    setA: () => setSize("normal"),
    setB: () => setSize("larger"),
    setC: () => setSize("largest"),
  };
  return (
    <div
      className="page sp"
      style={{
        fontFamily: "var(--font-body), 'Segoe UI', system-ui, sans-serif",
        "--base-px": SIZES[size],
        lineHeight: 1.6,
        color: "#231F20",
        background: "#FFFFFF",
        overflowX: "clip",
      }}
    >
      <ScrollAnimations />
      <Header v={v} />
      <main id="main">{children}</main>
      <Footer />
    </div>
  );
}

export function Arrow({ light }) {
  return (
    <img
      src={light ? "/assets/pages/arrow-white.svg" : "/assets/pages/arrow-green.svg"}
      alt=""
      width="20"
      height="20"
    />
  );
}

export function Eyebrow({ children, light, center }) {
  return (
    <p
      className={
        "sp-eyebrow" + (light ? " is-light" : "") + (center ? " is-center" : "")
      }
    >
      {children}
    </p>
  );
}

export function Crumb({ label }) {
  return (
    <nav aria-label="Breadcrumb" className="sp-crumb">
      <a href="/">Home</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{label}</span>
    </nav>
  );
}
