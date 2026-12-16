const LEADERS = [
  {
    name: "Mr. Naveen Khandelwal",
    role: "Founder & Chairman, DFPL Group",
    bio: "Driven by entrepreneurial vision and a long-term approach to enterprise, Mr. Naveen Khandelwal has guided DFPL Group’s evolution into a diversified business group with interests across food processing, nutrition, warehousing and infrastructure development. With SVAVASS, this journey extends into wellbeing-led real estate development.",
  },
  {
    name: "Mrs. Sangeeta Khandelwal",
    role: "Co-Promoter, DFPL Group",
    bio: "An entrepreneur with experience in the real estate sector, Mrs. Sangeeta Khandelwal brings a complementary business perspective to DFPL Group. Her experience contributes to the Group’s vision of creating thoughtfully planned living environments centred around wellbeing.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="pattern-cream"
      style={{ background: "#FFFFFF", padding: "clamp(72px, 8vw, 120px) 0" }}
    >
      <div className="wrap" style={{ maxWidth: "1180px", textAlign: "center" }}>
        <p
          style={{
            margin: "0",
            fontSize: "0.72em",
            fontWeight: "700",
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: "#7A6232",
          }}
        >
          Our foundation
        </p>
        <h2
          className="reveal"
          style={{
            margin: "18px 0 0",
            fontFamily: "var(--font-heading), Georgia, serif",
            fontWeight: "400",
            fontSize: "clamp(2em, 3.2vw, 3em)",
            lineHeight: "1.1",
          }}
        >
          A Strong Foundation. A Human Purpose.
        </h2>
        <p
          style={{
            margin: "18px auto 0",
            maxWidth: "52em",
            fontSize: "1.05em",
            color: "#3C4A45",
          }}
        >
          With a business journey that began in 2005, DFPL Group has built a
          diversified presence across food processing, nutrition, warehousing
          and infrastructure development. With SVAVASS, the Group brings these
          perspectives together to envision an estate centred on personal
          independence and holistic wellbeing.
        </p>
        <div style={{ marginTop: "56px", textAlign: "center" }}>
          <h3
            className="reveal"
            style={{
              margin: "0",
              fontFamily: "var(--font-heading), Georgia, serif",
              fontWeight: "400",
              fontSize: "clamp(1.6em, 2.4vw, 2.2em)",
              lineHeight: "1.15",
              color: "#194339",
            }}
          >
            The Vision Behind SVAVASS
          </h3>
          <div
            style={{
              marginTop: "28px",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "24px",
              textAlign: "left",
            }}
          >
            {LEADERS.map((l) => (
              <article
                key={l.name}
                style={{
                  padding: "28px",
                  borderRadius: "18px",
                  background: "#F7F2E8",
                  border: "1px solid #E8E0CF",
                }}
              >
                <h4
                  style={{
                    margin: "0",
                    fontFamily: "var(--font-heading), Georgia, serif",
                    fontWeight: "400",
                    fontSize: "1.4em",
                    color: "#194339",
                  }}
                >
                  {l.name}
                </h4>
                <p
                  style={{
                    margin: "6px 0 0",
                    fontSize: "0.72em",
                    fontWeight: "700",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    color: "#7A6232",
                  }}
                >
                  {l.role}
                </p>
                <p style={{ margin: "14px 0 0", fontSize: "0.95em", color: "#3C4A45" }}>
                  {l.bio}
                </p>
              </article>
            ))}
          </div>
        </div>
        <div style={{ marginTop: "28px" }}>
          <a
            className="btn-line"
            href="https://www.dfplgroup.com/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
              minHeight: "52px",
              padding: "0 26px",
              border: "2px solid #194339",
              color: "#194339",
              fontSize: "0.95em",
              fontWeight: "700",
              textDecoration: "none",
              borderRadius: "999px",
            }}
          >
            Discover DFPL Group
            <svg
              aria-hidden="true"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
