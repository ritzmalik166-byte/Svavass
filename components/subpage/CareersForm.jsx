"use client";

import { useState } from "react";
import Dropdown from "./Dropdown";

const AREAS = ["Wellbeing & Care", "Hospitality", "Operations", "Administration", "Other"];
const HR_EMAIL = "hr@dfplgroup.com";
const MAX_RESUME = 5 * 1024 * 1024;

// Sends to /api/careers (routed to HR). Resolves only when delivery is confirmed.
async function send(formData) {
  const r = await fetch("/api/careers", { method: "POST", body: formData });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.ok) throw new Error(j.error || "failed");
}

const RULES = {
  name: (v) => {
    const s = String(v).trim();
    if (!s) return "Please enter your full name.";
    if (s.length < 2) return "Name must be at least 2 characters.";
    return "";
  },
  email: (v) => {
    const s = String(v).trim();
    if (!s) return "Please enter your email address.";
    if (!/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(s)) return "Please enter a valid email address, like name@example.com.";
    return "";
  },
  phone: (v) => {
    const d = String(v).replace(/\D/g, "");
    if (!d) return "Please enter your contact number.";
    if (d.length !== 10 || !/^[6-9]/.test(d)) return "Please enter a valid 10-digit mobile number.";
    return "";
  },
  area: (v) => (v ? "" : "Please select an area of interest."),
  resume: (f) => {
    if (!f || typeof f === "string" || !f.size) return "Please upload your resume.";
    const n = (f.name || "").toLowerCase();
    if (![".pdf", ".doc", ".docx"].some((x) => n.endsWith(x))) return "Please upload a PDF or Word document.";
    if (f.size > MAX_RESUME) return "Resume must be under 5 MB.";
    return "";
  },
};
const ORDER = ["name", "email", "phone", "area", "resume"];

export default function CareersForm() {
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | busy | done | fail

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
      const msg = RULES[k](f.get(k) ?? "");
      if (msg) next[k] = msg;
    });
    setErrors(next);
    const first = ORDER.find((k) => next[k]);
    if (first) {
      document.getElementById("cr-" + first)?.focus();
      setStatus("idle");
      return;
    }
    setStatus("busy");
    try {
      await send(f);
      form.reset();
      setStatus("done");
    } catch {
      setStatus("fail");
    }
  };

  const busy = status === "busy";

  return (
    <form
      className="ct-form cr-form"
      aria-labelledby="cr-form-title"
      noValidate
      onSubmit={onSubmit}
      onBlur={(e) => e.target.name && e.target.type !== "file" && errors[e.target.name] !== undefined && check(e.target.name, e.target.value)}
      onChange={(e) => {
        const t = e.target;
        if (t.name === "phone") t.value = t.value.replace(/\D/g, "").slice(0, 10);
        if (errors[t.name]) check(t.name, t.type === "file" ? t.files?.[0] : t.value);
      }}
    >
      <div className="cr-form-head is-full">
        <h2 id="cr-form-title">Apply to SVAVASS</h2>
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
          Contact Number <span className="req" aria-hidden="true">*</span>
        </label>
        <input id="cr-phone" name="phone" className="ct-input" type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="10-digit mobile number" required {...a11y("phone")} />
        {err("phone")}
      </div>
      <div className="ct-field">
        <label htmlFor="cr-area">
          Area of Interest <span className="req" aria-hidden="true">*</span>
        </label>
        <Dropdown
          id="cr-area"
          name="area"
          options={AREAS}
          placeholder="Select an area of interest"
          invalid={!!errors.area}
          describedBy={errors.area ? "cr-err-area" : undefined}
          onPick={(n, v) => errors[n] && check(n, v)}
        />
        {err("area")}
      </div>
      <div className="ct-field is-full">
        <label htmlFor="cr-resume">
          Upload Resume <span className="req" aria-hidden="true">*</span>
        </label>
        <input
          id="cr-resume"
          name="resume"
          className="ct-input cr-file"
          type="file"
          accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          required
          {...a11y("resume")}
        />
        <p className="ct-legal">PDF or Word document, up to 5 MB.</p>
        {err("resume")}
      </div>
      <div className="ct-field is-full">
        <label htmlFor="cr-message">Message (Optional)</label>
        <textarea id="cr-message" name="message" className="ct-input cr-textarea" maxLength={1000} placeholder="Tell us about your experience and the role you are looking for" />
      </div>

      <div className="is-full cr-actions">
        <button className="sp-btn is-gold btn-gold" type="submit" disabled={busy} aria-busy={busy}>
          {busy ? "Submitting…" : "Submit Application"}
          <img src="/assets/pages/arrow-green.svg" alt="" width="20" height="20" />
        </button>
        <p className="ct-done" role="status" hidden={status !== "done"}>
          Thank you for your interest in SVAVASS. Your application has been received.
        </p>
        <p className="ct-done ct-fail" role="alert" hidden={status !== "fail"}>
          Sorry, we could not submit your application right now. Please try again, or email your resume to{" "}
          <a href={`mailto:${HR_EMAIL}`}>{HR_EMAIL}</a>.
        </p>
        <p className="ct-legal">
          We will use the details you share to review your application and contact you about relevant opportunities.
        </p>
      </div>
    </form>
  );
}
