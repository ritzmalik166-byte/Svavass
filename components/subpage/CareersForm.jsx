"use client";

import { useState } from "react";
import Dropdown from "./Dropdown";

// Field set and placeholders follow the Figma "Enquiry Form" on the Careers
// frame. Dropdown options are placeholders until the client confirms them.
const TYPES = ["1 BHK", "2 BHK", "3 BHK", "Exploring Options"];
const BUDGETS = ["Under ₹50 lakh", "₹50 lakh – ₹1 crore", "₹1 crore – ₹1.5 crore", "Above ₹1.5 crore"];
const LOCATIONS = ["Bareilly", "Other"];

// No endpoint yet: a valid submission only shows a confirmation.
async function send(data) {
  return data;
}

const RULES = {
  name: (v) => {
    const s = v.trim();
    if (!s) return "Please enter your full name.";
    if (s.length < 2) return "Name must be at least 2 characters.";
    return "";
  },
  email: (v) => {
    const s = v.trim();
    if (!s) return "Please enter your email address.";
    if (!/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(s)) return "Please enter a valid email address, like name@example.com.";
    return "";
  },
  phone: (v) => {
    const d = v.replace(/\D/g, "");
    if (!d) return "Please enter your phone number.";
    if (d.length !== 10 || !/^[6-9]/.test(d)) return "Please enter a valid 10-digit mobile number.";
    return "";
  },
  type: (v) => (v ? "" : "Please select a property type."),
};
const ORDER = ["name", "email", "phone", "type"];

export default function CareersForm() {
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);

  const check = (name, value) => {
    if (!RULES[name]) return;
    const msg = RULES[name](value);
    setErrors((e) => {
      const n = { ...e };
      if (msg) n[name] = msg;
      else delete n[name];
      return n;
    });
  };

  const err = (k) =>
    errors[k] ? (
      <p className="ct-err" id={"cr-err-" + k}>
        {errors[k]}
      </p>
    ) : null;
  const a11y = (k) => ({
    "aria-invalid": errors[k] ? "true" : "false",
    "aria-describedby": errors[k] ? "cr-err-" + k : undefined,
  });

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const next = {};
    ORDER.forEach((k) => {
      const msg = RULES[k](String(f.get(k) || ""));
      if (msg) next[k] = msg;
    });
    setErrors(next);
    setDone(false);
    const first = ORDER.find((k) => next[k]);
    if (first) {
      document.getElementById("cr-" + first)?.focus();
      return;
    }
    setBusy(true);
    await send(Object.fromEntries(f.entries()));
    setBusy(false);
    form.reset();
    setDone(true);
  };

  return (
    <form
      className="ct-form cr-form"
      aria-labelledby="cr-form-title"
      noValidate
      onSubmit={onSubmit}
      onBlur={(e) => e.target.name && errors[e.target.name] !== undefined && check(e.target.name, e.target.value)}
      onChange={(e) => {
        const t = e.target;
        if (t.name === "phone") t.value = t.value.replace(/\D/g, "").slice(0, 10);
        if (errors[t.name]) check(t.name, t.value);
      }}
    >
      <div className="cr-form-head is-full">
        <h2 id="cr-form-title">Enquiry Form</h2>
        <p>Fields marked * are required.</p>
      </div>

      <div className="ct-field">
        <label htmlFor="cr-name">
          Full Name <span className="req" aria-hidden="true">*</span>
        </label>
        <input id="cr-name" name="name" className="ct-input" type="text" autoComplete="name" maxLength={60} placeholder="Your full name" required {...a11y("name")} />
        {err("name")}
      </div>
      <div className="ct-field">
        <label htmlFor="cr-email">
          Email Address <span className="req" aria-hidden="true">*</span>
        </label>
        <input id="cr-email" name="email" className="ct-input" type="email" autoComplete="email" maxLength={254} placeholder="name@example.com" required {...a11y("email")} />
        {err("email")}
      </div>
      <div className="ct-field">
        <label htmlFor="cr-phone">
          Phone Number <span className="req" aria-hidden="true">*</span>
        </label>
        <input id="cr-phone" name="phone" className="ct-input" type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="10-digit mobile number" required {...a11y("phone")} />
        {err("phone")}
      </div>
      <div className="ct-field">
        <label htmlFor="cr-type">
          Property Type <span className="req" aria-hidden="true">*</span>
        </label>
        <Dropdown
          id="cr-type"
          name="type"
          options={TYPES}
          placeholder="Select property type"
          invalid={!!errors.type}
          describedBy={errors.type ? "cr-err-type" : undefined}
          onPick={(n, v) => errors[n] && check(n, v)}
        />
        {err("type")}
      </div>
      <div className="ct-field">
        <label htmlFor="cr-budget">Budget</label>
        <Dropdown id="cr-budget" name="budget" options={BUDGETS} placeholder="Select your budget" />
      </div>
      <div className="ct-field">
        <label htmlFor="cr-location">Preferred Location</label>
        <Dropdown id="cr-location" name="location" options={LOCATIONS} placeholder="Select a location" />
      </div>
      <div className="ct-field is-full">
        <label htmlFor="cr-message">Message (optional)</label>
        <textarea id="cr-message" name="message" className="ct-input cr-textarea" maxLength={500} placeholder="Tell us what you are looking for in your new home" />
      </div>

      <div className="is-full cr-actions">
        <button className="sp-btn is-gold btn-gold" type="submit" disabled={busy} aria-busy={busy}>
          {busy ? "Sending…" : "Submit Enquiry"}
          <img src="/assets/pages/arrow-green.svg" alt="" width="20" height="20" />
        </button>
        <p className="ct-done" role="status" hidden={!done}>
          Thank you. Our team will get in touch with you shortly.
        </p>
        <p className="ct-legal">
          We will use the details you share to respond to your SVAVASS enquiry.
          Please refer to our <a href="/#privacy">Privacy Policy</a>.
        </p>
      </div>
    </form>
  );
}
