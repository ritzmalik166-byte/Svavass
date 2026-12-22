export default function About() {
  return (
    <section
      id="about"
      className="pattern-cream"
      style={{ background: "#FFFFFF", padding: "clamp(72px, 8vw, 120px) 0" }}
    >
      <div className="wrap" style={{ maxWidth: "753px", textAlign: "center" }}>
        <p
          style={{
            margin: "0",
            fontSize: "13px",
            fontWeight: "700",
            lineHeight: "22px",
            letterSpacing: "2.19px",
            textTransform: "uppercase",
            color: "#7A6232",
          }}
        >
          Our foundation
        </p>
        <h2
          className="reveal"
          style={{
            margin: "18.7px 0 0",
            fontFamily: "var(--font-body), sans-serif",
            fontWeight: "600",
            fontSize: "clamp(28px, 2.5vw, 36px)",
            lineHeight: "46px",
            color: "#231F20",
          }}
        >
          A Strong Foundation. A Human Purpose.
        </h2>
        <p
          style={{
            margin: "16px auto 0",
            fontSize: "18.5px",
            lineHeight: "31.92px",
            color: "#3C4A45",
          }}
        >
          Since 2005, DFPL Group has built a diversified presence across food
          processing, nutrition, warehousing and infrastructure development.
          SVAVASS brings this experience into a new chapter of wellbeing-led
          living.
        </p>
        <div style={{ marginTop: "60px" }}>
          <a
            className="btn-line"
            href="https://www.dfplgroup.com/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "12px",
              minHeight: "52px",
              padding: "0 28px",
              border: "2px solid #194339",
              color: "#194339",
              fontSize: "16.5px",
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
