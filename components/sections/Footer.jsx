export default function Footer() {
  return (
    <footer
      className="light"
      style={{
        background: "#10302A",
        color: "#BFD0CA",
        padding: "64px 0 36px",
      }}
    >
      <div className="wrap g">
        <div style={{ gridColumn: "1 / span 4" }}>
          <img
            src="/assets/logo-svavass-gold.png"
            alt="SVAVASS, an estate for wellbeing and senior living"
            style={{ width: "230px", maxWidth: "100%", height: "auto", display: "block" }}
          />
          <p
            style={{
              margin: "22px 0 0",
              fontFamily: "var(--font-heading), Georgia, serif",
              fontSize: "1.5em",
              lineHeight: "1.2",
              color: "#CDB27A",
            }}
          >
            Ab Zindagi Aur Bhi Apni
          </p>
          <p
            style={{ margin: "10px 0 0", maxWidth: "24em", fontSize: "0.88em" }}
          >
            Independent senior living in the Bareilly region, with room for more
            of life your way.
          </p>
        </div>
        <nav
          aria-label="Footer"
          style={{
            gridColumn: "6 / span 4",
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: "6px 20px",
            alignContent: "start",
          }}
        >
          <p
            style={{
              gridColumn: "1 / -1",
              margin: "0 0 10px",
              fontSize: "0.72em",
              fontWeight: "700",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#CDB27A",
            }}
          >
            Explore
          </p>
          <a href="#top" style={{ fontSize: "0.88em", textDecoration: "none" }}>
            Overview
          </a>
          <a
            href="#residences"
            style={{ fontSize: "0.88em", textDecoration: "none" }}
          >
            Residences &amp; Floor Plans
          </a>
          <a
            href="#amenities"
            style={{ fontSize: "0.88em", textDecoration: "none" }}
          >
            Amenities
          </a>
          <a
            href="#care"
            style={{ fontSize: "0.88em", textDecoration: "none" }}
          >
            Wellness &amp; Care
          </a>
          <a
            href="#gallery"
            style={{ fontSize: "0.88em", textDecoration: "none" }}
          >
            Gallery
          </a>
          <a
            href="#location"
            style={{ fontSize: "0.88em", textDecoration: "none" }}
          >
            Location
          </a>
          <a
            href="#about"
            style={{ fontSize: "0.88em", textDecoration: "none" }}
          >
            About DFPL Group
          </a>
          <a
            href="#questions"
            style={{ fontSize: "0.88em", textDecoration: "none" }}
          >
            FAQs
          </a>
          <a
            href="#contact"
            style={{ fontSize: "0.88em", textDecoration: "none" }}
          >
            Contact
          </a>
          <a
            href="#privacy"
            style={{ fontSize: "0.88em", textDecoration: "none" }}
          >
            Privacy Policy
          </a>
          <a
            href="#terms"
            style={{ fontSize: "0.88em", textDecoration: "none" }}
          >
            Terms &amp; Conditions
          </a>
        </nav>
        <div style={{ gridColumn: "10 / span 3" }}>
          <p
            style={{
              margin: "0 0 10px",
              fontSize: "0.72em",
              fontWeight: "700",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#CDB27A",
            }}
          >
            Contact
          </p>
          <p style={{ margin: "0", fontSize: "0.88em" }}>
            <a href="tel:" style={{ textDecoration: "none" }}>
              [Verified sales phone]
            </a>
          </p>
          <p style={{ margin: "4px 0 0", fontSize: "0.88em" }}>
            <a href="mailto:" style={{ textDecoration: "none" }}>
              [Verified email]
            </a>
          </p>
          <p style={{ margin: "4px 0 0", fontSize: "0.88em" }}>
            [Verified project/site address]
          </p>
          <p
            style={{
              margin: "0 0 10px",
              fontSize: "0.72em",
              fontWeight: "700",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#CDB27A",
              marginTop: "22px",
            }}
          >
            RERA
          </p>
          <p style={{ margin: "0", fontSize: "0.82em" }}>
            [Verified project registration number/status and required regulator
            link, once supplied]
          </p>
        </div>
        <div
          style={{
            gridColumn: "1 / -1",
            paddingTop: "22px",
            borderTop: "1px solid rgba(187, 154, 88, 0.25)",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            gap: "10px 32px",
          }}
        >
          <p
            style={{
              margin: "0",
              maxWidth: "52em",
              fontSize: "0.76em",
              color: "#A3B8B1",
            }}
          >
            Project information, plans, areas, proposed amenities and visuals
            are subject to applicable approvals and final specifications. Please
            verify details with the developer.
          </p>
          <p style={{ margin: "0", fontSize: "0.76em", color: "#A3B8B1" }}>
            © 2026 DFPL Group. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
