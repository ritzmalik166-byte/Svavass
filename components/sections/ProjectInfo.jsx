export default function ProjectInfo() {
  return (
    <section
      id="project"
      aria-label="Project information"
      style={{
        background: "#FFFFFF",
        padding: "36px 0",
        borderBottom: "1px solid #E8E0CF",
      }}
    >
      <div
        className="wrap"
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "flex-end",
          gap: "20px 40px",
        }}
      >
        <dl
          style={{
            flex: "1 1 760px",
            margin: "0",
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(160px, 100%), 1fr))",
            gap: "0 24px",
          }}
        >
          <div style={{ padding: "14px 0", borderTop: "1px solid #E8E0CF" }}>
            <dt
              style={{
                fontSize: "0.7em",
                fontWeight: "700",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#7A6232",
              }}
            >
              Configuration
            </dt>
            <dd
              style={{
                margin: "6px 0 0",
                fontSize: "0.95em",
                fontWeight: "600",
              }}
            >
              1, 2 &amp; 3 BHK residences
            </dd>
          </div>
          <div style={{ padding: "14px 0", borderTop: "1px solid #E8E0CF" }}>
            <dt
              style={{
                fontSize: "0.7em",
                fontWeight: "700",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#7A6232",
              }}
            >
              Residence sizes
            </dt>
            <dd
              style={{
                margin: "6px 0 0",
                fontSize: "0.95em",
                fontWeight: "600",
              }}
            >
              Approx. 1,000–3,000 sq. ft. (overall range)
            </dd>
          </div>
          <div style={{ padding: "14px 0", borderTop: "1px solid #E8E0CF" }}>
            <dt
              style={{
                fontSize: "0.7em",
                fontWeight: "700",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#7A6232",
              }}
            >
              Starting price
            </dt>
            <dd
              style={{
                margin: "6px 0 0",
                fontSize: "0.95em",
                fontWeight: "600",
              }}
            >
              Available on request
            </dd>
          </div>
          <div style={{ padding: "14px 0", borderTop: "1px solid #E8E0CF" }}>
            <dt
              style={{
                fontSize: "0.7em",
                fontWeight: "700",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#7A6232",
              }}
            >
              Possession
            </dt>
            <dd
              style={{
                margin: "6px 0 0",
                fontSize: "0.95em",
                fontWeight: "600",
              }}
            >
              Available on request
            </dd>
          </div>
          <div style={{ padding: "14px 0", borderTop: "1px solid #E8E0CF" }}>
            <dt
              style={{
                fontSize: "0.7em",
                fontWeight: "700",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#7A6232",
              }}
            >
              Project status
            </dt>
            <dd
              style={{
                margin: "6px 0 0",
                fontSize: "0.95em",
                fontWeight: "600",
              }}
            >
              Available on request
            </dd>
          </div>
          <div style={{ padding: "14px 0", borderTop: "1px solid #E8E0CF" }}>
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
            <dd
              style={{
                margin: "6px 0 0",
                fontSize: "0.95em",
                fontWeight: "600",
              }}
            >
              Available on request
            </dd>
          </div>
        </dl>
        <a
          className="btn-gold"
          href="#contact"
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "10px",
            minHeight: "52px",
            padding: "0 26px",
            background: "#BB9A58",
            color: "#231F20",
            fontSize: "0.95em",
            fontWeight: "700",
            textDecoration: "none",
            borderRadius: "999px",
          }}
        >
          Request Project Details
        </a>
      </div>
    </section>
  );
}
