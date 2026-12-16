export default function Rera() {
  return (
    <section
      id="rera"
      aria-label="RERA and project disclosure"
      style={{
        background: "#F7F2E8",
        padding: "40px 0",
        borderTop: "1px solid #E8E0CF",
        borderBottom: "1px solid #E8E0CF",
      }}
    >
      <div
        className="wrap"
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "18px 40px",
        }}
      >
        <p
          style={{
            margin: "0",
            fontFamily: "var(--font-heading), Georgia, serif",
            fontSize: "1.35em",
          }}
        >
          RERA &amp; Project Disclosure
        </p>
        <dl
          style={{
            margin: "0",
            display: "flex",
            flexWrap: "wrap",
            gap: "10px 40px",
          }}
        >
          <div>
            <dt
              style={{
                fontSize: "0.7em",
                fontWeight: "700",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#7A6232",
              }}
            >
              RERA registration
            </dt>
            <dd style={{ margin: "4px 0 0", fontWeight: "700" }}>
              Available on request
            </dd>
          </div>
          <div>
            <dt
              style={{
                fontSize: "0.7em",
                fontWeight: "700",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#7A6232",
              }}
            >
              Registered developer entity
            </dt>
            <dd style={{ margin: "4px 0 0", fontWeight: "700" }}>
              Available on request
            </dd>
          </div>
        </dl>
        <a
          className="btn-line"
          href="#rera"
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
          View RERA Details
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
    </section>
  );
}
