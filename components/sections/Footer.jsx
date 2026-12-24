const WORDMARK = "SVAVASS";

const EXPLORE = [
  [
    ["/", "Overview"],
    ["/#residences", "Residences & Floor Plans"],
    ["/#amenities", "Amenities"],
    ["/#care", "Wellness & Care"],
  ],
  [
    ["/gallery", "Gallery"],
    ["/#location", "Location"],
    ["/about", "About DFPL Group"],
    ["/#questions", "FAQs"],
    ["/contact", "Contact"],
  ],
];

const SOCIAL_LINKS = [
  ["Instagram", "https://www.instagram.com/svavass_/"],
  ["Facebook", "https://www.facebook.com/svavassbydfplgroup"],
  ["YouTube", "https://www.youtube.com/@svavass"],
  ["LinkedIn", "https://www.linkedin.com/company/svavass/"],
];

const Arrow = () => (
  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export default function Footer() {
  return (
    <footer className="ft light">
      <div className="wrap">
        <div className="ft-statement">
          <div>
            <p className="ft-eyebrow">Visit SVAVASS</p>
            <p className="ft-title">
              Ab Zindagi Aur Bhi <span>Apni</span>
            </p>
            <p className="ft-lead">
              Independent senior living in the Bareilly region, with room for
              more of life your way.
            </p>
          </div>
          <div className="ft-actions">
            <a className="ft-btn is-gold" href="/contact#visit">
              Plan a Private Visit <Arrow />
            </a>
            <a className="ft-btn is-line" href="/contact">
              Request a Call Back
            </a>
          </div>
        </div>

        <div className="ft-grid">
          <div>
            <img
              className="ft-logo"
              src="/assets/logo-svavass-gold.png"
              alt="SVAVASS, an estate for wellbeing and senior living"
            />
            <nav className="ft-social" aria-label="Social media">
              <p className="ft-head">Follow Along</p>
              <div className="ft-social-links">
                {SOCIAL_LINKS.map(([name, href]) => (
                  <a key={name} href={href} target="_blank" rel="noopener noreferrer">
                    {name}
                    <Arrow />
                  </a>
                ))}
              </div>
            </nav>
          </div>
          <nav aria-label="Footer">
            <p className="ft-head">Explore</p>
            <div className="ft-cols">
              {EXPLORE.map((col, i) => (
                <ul key={i}>
                  {col.map(([href, label]) => (
                    <li key={href}>
                      <a className="ft-link" href={href}>
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </nav>
          <div className="ft-contact">
            <p className="ft-head">Contact</p>
            <div>
              <small>Contact Us</small>
              <p>
                <a href="tel:+919004929926">+91 90049 29926</a>
              </p>
            </div>
            <div>
              <small>Email</small>
              <p>
                <a href="mailto:info@svavass.com">info@svavass.com</a>
              </p>
            </div>
          </div>
        </div>

        <p className="ft-word" aria-hidden="true">
          {Array.from(WORDMARK, (letter, index) => (
            <span key={index} style={{ "--letter": index }}>
              {letter}
              {index === WORDMARK.length - 1 && <i className="ft-bird" />}
            </span>
          ))}
        </p>

        <div className="ft-bottom">
          <div className="ft-legal">
            <p className="ft-copy">© 2026 DFPL Group. All rights reserved.</p>
            <p className="ft-credit">
              Developed by{" "}
              <a href="https://ritzmediaworld.com" target="_blank" rel="noopener">
                Ritz Media World
              </a>
            </p>
            <p className="ft-rera">
              <b>RERA</b>
              <span>
                RERA No.: UPRERAPRJ151100/04/2026 | Registered Project: Senior
                Living
              </span>
            </p>
            <p className="ft-note">
              Project information, plans, areas, proposed amenities and visuals
              are subject to applicable approvals and final specifications.
              Please verify details with the developer.
            </p>
          </div>
          <a className="ft-top" href="#" aria-label="Back to top">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 19V5M6 11l6-6 6 6" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
