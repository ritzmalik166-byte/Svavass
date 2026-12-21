"use client";

import { useRef, useState } from "react";

const INTEREST = ["1 BHK", "2 BHK", "3 BHK", "Exploring Options"];
const FOR = ["Myself", "Family", "Other"];
const MSG_MAX = 500;
const VISIT_WINDOW_DAYS = 180;

// Request-a-call-back / plan-a-visit form. Posts to /api/enquiry and resolves
// only when delivery is confirmed, so the thank-you message never shows for an
// enquiry that went nowhere.
async function send(data) {
  const r = await fetch("/api/enquiry", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.ok) throw new Error(j.error || "failed");
}

const iso = (d) => {
  const z = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
  return z.toISOString().slice(0, 10);
};
const addDays = (n) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d;
};

// One rule per field. Each returns an error message, or "" when valid.
// `kind` is "callback" or "visit" (visit requests also need a date).
const RULES = {
  name(v) {
    const s = v.trim().replace(/\s+/g, " ");
    if (!s) return "Please enter your full name.";
    if (s.length < 2) return "Name must be at least 2 characters.";
    if (s.length > 60) return "Name must be 60 characters or fewer.";
    if (!/^[A-Za-zऀ-ॿ][A-Za-zऀ-ॿ .'-]*$/.test(s))
      return "Name can only contain letters, spaces, dots, hyphens and apostrophes.";
    return "";
  },
  mobile(v) {
    const d = v.replace(/\D/g, "");
    if (!d) return "Please enter your mobile number.";
    if (d.length !== 10) return "Mobile number must be exactly 10 digits.";
    if (!/^[6-9]/.test(d)) return "Indian mobile numbers start with 6, 7, 8 or 9.";
    if (/^(\d)\1{9}$/.test(d)) return "Please enter a real mobile number.";
    return "";
  },
  email(v) {
    const s = v.trim();
    if (!s) return "";
    if (s.length > 254) return "Email address is too long.";
    if (!/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(s) || /\.\./.test(s))
      return "Please enter a valid email address, like name@example.com.";
    return "";
  },
  date(v, kind) {
    if (!v) return kind === "visit" ? "Please choose a preferred date for your visit." : "";
    const min = iso(addDays(1));
    const max = iso(addDays(VISIT_WINDOW_DAYS));
    if (v < min) return "Please choose a date from tomorrow onwards.";
    if (v > max) return "Please choose a date within the next 6 months.";
    return "";
  },
  message(v) {
    if (v.length > MSG_MAX) return `Message must be ${MSG_MAX} characters or fewer.`;
    if (/<[^>]*>|https?:\/\//i.test(v)) return "Please leave out links and HTML in your message.";
    return "";
  },
};
const ORDER = ["name", "mobile", "email", "date", "message"];
const LABELS = {
  name: "Full Name",
  mobile: "Mobile Number",
  email: "Email Address",
  date: "Preferred Visit Date",
  message: "Message",
};

export default function EnquiryForm() {
  const formRef = useRef(null);
  const summaryRef = useRef(null);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [msgLen, setMsgLen] = useState(0);
  const [done, setDone] = useState("");
  const [failed, setFailed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [showSummary, setShowSummary] = useState(false);

  const check = (name, value, kind = "callback") => {
    const msg = RULES[name] ? RULES[name](value, kind) : "";
    setErrors((e) => {
      const n = { ...e };
      if (msg) n[name] = msg;
      else delete n[name];
      return n;
    });
    return msg;
  };

  // Validate a field when the visitor leaves it, and live after that.
  const onBlur = (e) => {
    const { name, value } = e.target;
    if (!RULES[name]) return;
    setTouched((t) => ({ ...t, [name]: true }));
    // An empty optional date is fine on blur; it is required only for visits.
    check(name, value, "callback");
  };
  const onChange = (e) => {
    const t = e.target;
    if (t.name === "mobile") {
      // Digits only, at most 10 (a pasted +91 / leading 0 is dropped).
      let d = t.value.replace(/\D/g, "");
      if (d.length > 10 && /^(91|0)/.test(d)) d = d.replace(/^(91|0)/, "");
      t.value = d.slice(0, 10);
    }
    if (t.name === "message") setMsgLen(t.value.length);
    if (touched[t.name] || errors[t.name]) check(t.name, t.value, "callback");
    if (done) setDone("");
  };

  const submit = async (kind) => {
    const form = formRef.current;
    const f = new FormData(form);
    const e = {};
    ORDER.forEach((k) => {
      const msg = RULES[k](String(f.get(k) || ""), kind);
      if (msg) e[k] = msg;
    });
    setErrors(e);
    setTouched(Object.fromEntries(ORDER.map((k) => [k, true])));
    setDone("");
    const bad = ORDER.filter((k) => e[k]);
    if (bad.length) {
      setShowSummary(true);
      // Move focus to the summary so screen readers announce the problems.
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setShowSummary(false);
    setBusy(true);
    const data = Object.fromEntries(f.entries());
    data.name = String(data.name).trim().replace(/\s+/g, " ");
    data.email = String(data.email || "").trim();
    setFailed(false);
    try {
      await send({ kind: kind === "visit" ? "Plan a Private Visit" : "Request a Call Back", ...data });
    } catch {
      setBusy(false);
      setFailed(true);
      return;
    }
    setBusy(false);
    form.reset();
    setMsgLen(0);
    setTouched({});
    setDone("Thank you for your interest in SVAVASS. Our team will contact you regarding your enquiry.");
  };

  const bad = ORDER.filter((k) => errors[k]);
  const err = (k) =>
    errors[k] ? (
      <p className="ct-err" id={"err-" + k}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 7v6M12 17h.01" />
        </svg>
        {errors[k]}
      </p>
    ) : null;
  const a11y = (k, hint) => ({
    "aria-invalid": errors[k] ? "true" : "false",
    "aria-describedby": [errors[k] ? "err-" + k : "", hint || ""].join(" ").trim() || undefined,
  });
  const ok = (k) => touched[k] && !errors[k];

  return (
    <form
      ref={formRef}
      className="ct-form"
      aria-label="Enquire about SVAVASS"
      noValidate
      onBlur={onBlur}
      onChange={onChange}
      onSubmit={(e) => {
        e.preventDefault();
        submit("callback");
      }}
    >
      {showSummary && bad.length > 0 && (
        <div className="ct-summary is-full" role="alert" tabIndex={-1} ref={summaryRef}>
          <p>
            Please check {bad.length === 1 ? "this field" : `these ${bad.length} fields`}:
          </p>
          <ul>
            {bad.map((k) => (
              <li key={k}>
                <a
                  href={"#f-" + k}
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById("f-" + k)?.focus();
                  }}
                >
                  {LABELS[k]}: {errors[k]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="ct-field">
        <label htmlFor="f-name">
          Full Name <span className="req" aria-hidden="true">*</span>
        </label>
        <input id="f-name" name="name" className={"ct-input" + (ok("name") ? " is-ok" : "")} type="text" autoComplete="name" maxLength={60} placeholder="Your full name" required {...a11y("name")} />
        {err("name")}
      </div>
      <div className="ct-field">
        <label htmlFor="f-mobile">
          Mobile Number <span className="req" aria-hidden="true">*</span>
        </label>
        <input id="f-mobile" name="mobile" className={"ct-input" + (ok("mobile") ? " is-ok" : "")} type="tel" inputMode="numeric" autoComplete="tel-national" maxLength={14} placeholder="10-digit mobile number" required {...a11y("mobile")} />
        {err("mobile")}
      </div>
      <div className="ct-field is-full">
        <label htmlFor="f-email">Email Address</label>
        <input id="f-email" name="email" className={"ct-input" + (ok("email") ? " is-ok" : "")} type="email" inputMode="email" autoComplete="email" maxLength={254} placeholder="name@example.com" {...a11y("email")} />
        {err("email")}
      </div>
      <fieldset className="ct-field is-full">
        <legend>Interested In</legend>
        <div className="ct-choices is-wide">
          {INTEREST.map((o) => (
            <label key={o} className="ct-choice">
              <input type="radio" name="interest" value={o} /> {o}
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset className="ct-field is-full">
        <legend>Enquiring For</legend>
        <div className="ct-choices">
          {FOR.map((o) => (
            <label key={o} className="ct-choice">
              <input type="radio" name="for" value={o} /> {o}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="ct-field is-full">
        <label htmlFor="f-date">
          Preferred Visit Date <span className="ct-hint-inline">(for private-visit requests only)</span>
        </label>
        <div className="ct-date">
          <input id="f-date" name="date" className={"ct-input" + (ok("date") ? " is-ok" : "")} type="date" min={iso(addDays(1))} max={iso(addDays(VISIT_WINDOW_DAYS))} {...a11y("date")} />
          <img src="/assets/pages/icon-cal.svg" alt="" width="22" height="22" />
        </div>
        {err("date")}
      </div>
      <div className="ct-field is-full">
        <label htmlFor="f-message">Message (optional)</label>
        <textarea id="f-message" name="message" className="ct-input" rows={4} maxLength={MSG_MAX} placeholder="Tell us what you’d like to know" {...a11y("message", "msg-count")} />
        <div className="ct-field-foot">
          {err("message") || <span />}
          <span id="msg-count" className={"ct-count" + (msgLen > MSG_MAX - 50 ? " is-near" : "")} aria-live="polite">
            {msgLen}/{MSG_MAX}
          </span>
        </div>
      </div>
      <div className="sp-btns is-full">
        <button className="sp-btn is-gold btn-gold" type="submit" disabled={busy} aria-busy={busy}>
          {busy ? "Sending…" : "Request a Call Back"}
        </button>
        <button className="sp-btn is-line btn-line" type="button" disabled={busy} onClick={() => submit("visit")}>
          Plan a Private Visit
        </button>
      </div>
      <p className="ct-done" role="status" hidden={!done}>
        {done}
      </p>
      <p className="ct-done ct-fail" role="alert" hidden={!failed}>
        Sorry, we could not send your enquiry right now. Please try again, call +91 11 41982300 or write to{" "}
        <a href="mailto:contact@dfplgroup.com">contact@dfplgroup.com</a>.
      </p>
      <p className="ct-legal is-full">
        We will use the details you share to respond to your SVAVASS enquiry.
      </p>
    </form>
  );
}
