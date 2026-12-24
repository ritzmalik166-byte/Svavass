import SubPageShell, { Arrow, Crumb, Eyebrow } from "@/components/subpage/SubPageShell";
import EnquiryForm from "@/components/subpage/EnquiryForm";

export const metadata = {
  title: "Contact Us | SVAVASS",
  description:
    "Contact the SVAVASS team: request a call back, plan a private visit to the estate near Bareilly, or find DFPL Group contact details and the project address.",
};

// Published DFPL Group contact details (dfplgroup.com/contact.html).
export const PROJECT_ADDRESS =
  "Khasra Nos. 1263, 1264, 1266, 1267 and 1268, Village Meuri Khurd Kalan, Bisalpur Road, Bareilly, Uttar Pradesh.";
const WAYS = [
  ["Contact Us", "Call Us", ["+91 90049 29926"], "/assets/pages/icon-phone.svg", "Call Now", "tel:+919004929926"],
  ["Contact Us", "Write to Us", ["info@svavass.com"], "/assets/pages/icon-mail.svg", "Send an Email", "mailto:info@svavass.com"],
  ["Site", "Project Address", [PROJECT_ADDRESS], "/assets/pages/icon-pin.svg", "View Location", "#location"],
];

const STEPS = [
  ["Choose a date", "Pick a day that suits you, using the form or by calling us."],
  ["We confirm by phone", "Our team calls to confirm the time and who will be joining you."],
  ["Explore SVAVASS", "Discover the project vision, explore the approved plans and discuss the proposed amenities with our team."],
];

const FAQS = [
  [
    "How do I get a floor plan, price list or arrange a visit?",
    "Use the enquiry form, call +91 90049 29926 or write to info@svavass.com. The team can share approved floor plans, availability, pricing and visit arrangements when released.",
  ],
  [
    "Can family come along on a visit?",
    "Yes. Let us know who will be joining you when you book, and we will plan the visit around everyone coming along.",
  ],
  [
    "Where is SVAVASS located?",
    "SVAVASS is planned at Khasra Nos. 1263, 1264, 1266, 1267 and 1268, Village Meuri Khurd Kalan, Bisalpur Road, Bareilly, Uttar Pradesh.",
  ],
  [
    "What are the RERA registration details?",
    "The project is registered as Senior Living under RERA No. UPRERAPRJ151100/04/2026. The registered promoter is CIPL Services Private Limited. The RERA-proposed completion date is 20 March 2028.",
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
              <img className="ct-hero-img" src="/assets/grandmother-granddaughter-hug.jpg" alt="A grandmother hugging her granddaughter as the family arrives" />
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
          <ul className="sp-cards4 ct-ways-3" style={{ marginTop: 48 }}>
            {WAYS.map(([label, title, lines, icon, cta, href]) => (
              <li key={title} className="sp-card ct-ways">
                <span className="ct-ico">
                  <img src={icon} alt="" width="28" height="28" />
                </span>
                <p className="label">{label}</p>
                <h3>{title}</h3>
                <p>
                  {lines.map((l, i) => (
                    <span key={i}>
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
              <img src="/assets/pages/contact-call-back.jpg" alt="A smiling resident talking on the phone in his living room" />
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
            <h2 id="ct-loc" className="sp-h2" style={{ maxWidth: 420 }}>
              Close to What Matters.
              <br />
              Away from the Everyday Rush.
            </h2>
            <p className="sp-lead">
              Located on Bisalpur Road, Bareilly, SVAVASS brings together
              peaceful surroundings and convenient access to the city, so you
              can enjoy life at your own pace.
            </p>
          </div>
          <div className="ct-map has-img">
            <img
              src="/assets/bareilly-city-map.jpg"
              alt="Bareilly city map showing the SVAVASS location on Bisalpur Road, Uttar Pradesh"
              title="SVAVASS location, Bareilly"
              width="1573"
              height="1000"
              loading="lazy"
            />
            <p className="ct-map-addr">
              <strong>Project Address</strong>
              {PROJECT_ADDRESS}
            </p>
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
              <dd>G-2, G-29, Rasvilas Salcon, Ground Floor, Saket District Center, Saket, New Delhi - 110017</dd>
            </dl>
            <dl>
              <dt>Phone</dt>
              <dd><a href="tel:+919004929926">+91 90049 29926</a></dd>
            </dl>
            <dl>
              <dt>Email</dt>
              <dd><a href="mailto:info@svavass.com">info@svavass.com</a></dd>
            </dl>
          </div>
        </div>
      </section>
    </SubPageShell>
  );
}
