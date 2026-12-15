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
