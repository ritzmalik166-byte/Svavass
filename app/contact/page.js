import SubPageShell, { Arrow, Crumb, Eyebrow } from "@/components/subpage/SubPageShell";
import EnquiryForm from "@/components/subpage/EnquiryForm";

export const metadata = {
  title: "Contact Us | SVAVASS",
  description:
    "Contact the SVAVASS team: request a call back, plan a private visit to the estate near Bareilly, or find our phone, email and site details.",
};

// Contact details are placeholders until DFPL Group supplies verified ones.
const WAYS = [
  ["Phone", "Call Us", ["[Verified sales phone]", "[Office hours]"], "/assets/pages/icon-phone.svg", "Call Now", "tel:"],
  ["Email", "Write to Us", ["[Verified email]"], "/assets/pages/icon-mail.svg", "Send an Email", "mailto:"],
  ["WhatsApp", "Message Us", ["[WhatsApp number, if used]"], "/assets/pages/icon-chat.svg", "Chat on WhatsApp", "#"],
  ["Site", "Visit the Estate", ["[Verified project/site address]"], "/assets/pages/icon-pin.svg", "Get Directions", "#location"],
];

const STEPS = [
  ["Choose a date", "Pick a day that suits you, using the form or by calling us."],
  ["We confirm by phone", "Our team calls to confirm the time and who will be joining you."],
  ["Walk the estate", "See the homes, the clubhouse and the gardens, and ask anything along the way."],
];

const FAQS = [
  [
    "How do I get a floor plan, price list or arrange a visit?",
    "Use the enquiry form or contact DFPL Group through its verified sales details. The team can share approved floor plans, availability, pricing and visit arrangements when released.",
  ],
  [
    "Can family come along on a visit?",
    "Yes. Let us know who will be joining you when you book, and we will plan the visit around everyone coming along.",
  ],
  [
    "Where is SVAVASS located?",
    "SVAVASS is planned in the Bareilly region of Uttar Pradesh, within a larger 20-acre estate setting.",
  ],
  [
    "What are the RERA registration details?",
    "The applicable registration details will be provided following confirmation by the developer.",
  ],
];

export default function ContactPage() {
  return (
    <SubPageShell>
      <section className="ct-hero sp-pat-dark" aria-labelledby="ct-title">
        <div className="sp-wrap">
          <Crumb label="Contact Us" />
          <div className="sp-split ct-hero-grid">
            <div>
              <Eyebrow light>Contact us</Eyebrow>
              <h1 id="ct-title" className="sp-h1">
                Tell Us What You’d Like to Know
              </h1>
              <p className="sp-lead">
                From residences and amenities to floor plans and visiting
                details, our team is here to help you explore SVAVASS.
              </p>
              <div className="sp-btns">
                <a className="sp-btn is-gold btn-gold" href="#enquire">
                  Request a Call Back
                </a>
                <a className="sp-btn is-line-light btn-line-light" href="#visit">
                  Plan a Private Visit <Arrow light />
                </a>
              </div>
            </div>
            <div className="sp-ph sp-arch is-top">
              <img src="/assets/pages/contact-banner-1536x600.jpg" srcSet="/assets/pages/contact-banner-750x600.jpg 750w, /assets/pages/contact-banner-1536x600.jpg 1536w, /assets/pages/contact-banner-1920x450.jpg 1920w" sizes="(max-width: 767px) 100vw, 50vw" alt="A grandmother hugging her granddaughter as the family arrives" />
            </div>
          </div>
        </div>
      </section>

      <section className="sp-sec sp-pat-light" aria-labelledby="ct-ways" style={{ paddingTop: 100 }}>
        <div className="sp-wrap">
          <Eyebrow center>Contact</Eyebrow>
          <h2 id="ct-ways" className="sp-h2 sp-center">
            Ways to Reach Us
          </h2>
          <ul className="sp-cards4" style={{ marginTop: 48 }}>
            {WAYS.map(([label, title, lines, icon, cta, href]) => (
              <li key={label} className="sp-card ct-ways">
                <span className="ct-ico">
                  <img src={icon} alt="" width="28" height="28" />
                </span>
                <p className="label">{label}</p>
                <h3>{title}</h3>
                <p>
                  {lines.map((l, i) => (
                    <span key={l}>
                      {i > 0 && <br />}
                      {l}
                    </span>
                  ))}
                </p>
                <a className="go" href={href}>
                  {cta} <Arrow />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="enquire" className="sp-sec sp-pat-cream" aria-labelledby="ct-enq" style={{ paddingBottom: 116 }}>
        <div className="sp-wrap sp-split ct-enquire">
          <div>
            <Eyebrow>Enquire</Eyebrow>
            <h2 id="ct-enq" className="sp-h2">
              Request a Call Back
            </h2>
            <p className="sp-lead">
              Share a few details and our team will get in touch.
            </p>
            <div className="sp-ph sp-arch">
              <img src="/assets/pages/contact-form-960x1200.jpg" srcSet="/assets/pages/contact-form-768x1024.jpg 768w, /assets/pages/contact-form-960x1200.jpg 960w" sizes="(max-width: 767px) 100vw, 50vw" alt="A resident reading the newspaper in the club library" />
            </div>
          </div>
          <EnquiryForm />
        </div>
      </section>

      <section id="visit" className="sp-sec sp-pat-light" aria-labelledby="ct-visit">
        <div className="sp-wrap sp-center">
          <Eyebrow center>Private visits</Eyebrow>
          <h2 id="ct-visit" className="sp-h2 is-lg">
            Picture a Day That Feels Entirely Yours
          </h2>
          <p className="sp-lead" style={{ maxWidth: 700, marginInline: "auto" }}>
            Explore the plans, ask about the amenities and see what a home at
            SVAVASS could make possible.
          </p>
          <p className="sp-eyebrow is-center" style={{ marginTop: 56 }}>
            How it works
          </p>
          <ol className="ct-steps">
            {STEPS.map(([t, d], i) => (
              <li key={t}>
                <span className="n" aria-hidden="true">{i + 1}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
          <div className="sp-btns" style={{ justifyContent: "center", marginTop: 56 }}>
            <a className="sp-btn is-gold btn-gold" href="#enquire">
              Plan a Private Visit
            </a>
          </div>
        </div>
      </section>

      <section id="location" className="sp-sec sp-pat-cream" aria-labelledby="ct-loc">
        <div className="sp-wrap sp-split ct-loc">
          <div>
            <Eyebrow>Location</Eyebrow>
            <h2 id="ct-loc" className="sp-h2" style={{ maxWidth: 330 }}>
              Green Around You. The World Within Reach
            </h2>
            <p className="sp-lead">
              Set in the Bareilly region of Uttar Pradesh, SVAVASS brings homes,
              gardens and leisure spaces together in a larger estate setting.
            </p>
            <p className="sp-eyebrow" style={{ marginTop: 28, marginBottom: 6 }}>
              Getting here
            </p>
            <p className="sp-note" style={{ marginTop: 0 }}>
              [Distances to the nearest railway station, airport, hospital and
              city centre to be supplied by DFPL Group]
            </p>
            <div className="sp-btns" style={{ marginTop: 28 }}>
              <a className="sp-btn is-gold btn-gold" href="#" style={{ minHeight: 52 }}>
                Get Directions
              </a>
            </div>
          </div>
          <div className="ct-map">
            <span className="ct-ico">
              <img src="/assets/pages/icon-map.svg" alt="" width="28" height="28" />
            </span>
            <strong>Bareilly Region, Uttar Pradesh</strong>
            <p>[Embedded map with exact pin to be supplied by DFPL Group]</p>
          </div>
        </div>
      </section>

      <section className="sp-sec sp-pat-dark" aria-labelledby="ct-faq">
        <div className="sp-wrap sp-split ct-faq-grid">
          <div>
            <Eyebrow light>FAQs</Eyebrow>
            <h2 id="ct-faq" className="sp-h2">
              Quick Answers
            </h2>
            <p className="sp-lead" style={{ maxWidth: 340 }}>
              Here are a few useful things to know as you get to know SVAVASS.
            </p>
          </div>
          <div className="ct-faq">
            {FAQS.map(([q, a], i) => (
              <details key={q} open={i === 0}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="ct-office sp-pat-light" aria-labelledby="ct-office">
        <div className="sp-wrap">
          <div className="sp-card ct-office-card">
            <span className="ct-ico">
              <img src="/assets/pages/icon-building.svg" alt="" width="28" height="28" />
            </span>
            <div>
              <p className="sp-eyebrow">Corporate office</p>
              <h2 id="ct-office">DFPL Group Corporate Office</h2>
            </div>
            <dl>
              <dt>Address</dt>
              <dd>[Corporate office address]</dd>
            </dl>
            <dl>
              <dt>Phone</dt>
              <dd>[Corporate phone]</dd>
            </dl>
            <dl>
              <dt>Email</dt>
              <dd>[Corporate email]</dd>
            </dl>
          </div>
        </div>
      </section>
    </SubPageShell>
  );
}
