export default function Location() {
  return (
    <section
      id="location"
      className="pattern-cream"
      style={{ background: "#F7F2E8", padding: "clamp(72px, 8vw, 116px) 0" }}
    >
      <div className="wrap g" style={{ alignItems: "center" }}>
        <div style={{ gridColumn: "1 / span 5" }}>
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
            Location
          </p>
          <h2
            className="reveal"
            style={{
              margin: "18px 0 0",
              fontFamily: "var(--font-body), sans-serif",
              fontWeight: "600",
              fontSize: "clamp(28px, 2.5vw, 36px)",
              lineHeight: "46px",
              color: "#231F20",
              maxWidth: "372px",
            }}
          >
            An Address for a More Fulfilled Life
          </h2>
          <p
            style={{
              margin: "18px 0 0",
              maxWidth: "512px",
              fontSize: "17.5px",
              lineHeight: "30.4px",
              color: "#3C4A45",
            }}
          >
            Planned in the Bareilly region, SVAVASS brings together independent
            living, wellbeing and everyday experiences within a thoughtfully
            connected estate.
          </p>
          <p
            style={{
              margin: "14px 0 0",
              maxWidth: "38em",
              fontSize: "0.95em",
              fontWeight: "600",
              color: "#194339",
            }}
          >
            Village Meuri Khurd Kalan, Bisalpur Road, Bareilly, Uttar Pradesh
          </p>
          <div style={{ marginTop: "28px" }}>
            <a
              className="btn-gold"
              href="/contact#location"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "12px",
                minHeight: "52px",
                padding: "0 28px",
                background: "#BB9A58",
                color: "#231F20",
                fontSize: "16.5px",
                fontWeight: "700",
                textDecoration: "none",
                borderRadius: "999px",
              }}
            >
              View Project Address
            </a>
          </div>
        </div>
        <div style={{ gridColumn: "7 / span 6" }}>
          <div
            className="loc-map"
            style={{
              borderRadius: "40px 40px 0 0",
              overflow: "hidden",
              border: "1px solid #A5864A",
              background: "#F1EBDF",
            }}
          >
            <img
              src="/assets/bareilly-city-map.jpg"
              alt="Bareilly city map showing the SVAVASS location on Bisalpur Road, Uttar Pradesh"
              title="SVAVASS location, Bareilly"
              width="1573"
              height="1000"
              loading="lazy"
              style={{ display: "block", width: "100%", height: "auto" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
