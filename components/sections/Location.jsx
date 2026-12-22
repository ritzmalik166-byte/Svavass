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
            role="img"
            aria-label="SVAVASS, Bareilly Region, Uttar Pradesh"
            style={{
              position: "relative",
              minHeight: "405px",
              borderRadius: "40px 40px 0 0",
              overflow: "hidden",
              background: "#F1EBDF",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "14px",
              padding: "32px",
              textAlign: "center",
              border: "1px solid #A5864A",
            }}
          >
            <span
              aria-hidden="true"
              style={{
                width: "64px",
                height: "64px",
                borderRadius: "50%",
                background: "#194339",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#BB9A58"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 21s-7-6.1-7-11.5A7 7 0 0 1 19 9.5C19 14.9 12 21 12 21z" />
                <circle cx="12" cy="9.5" r="2.5" />
              </svg>
            </span>
            <p
              style={{
                margin: "0",
                fontFamily: "var(--font-body), sans-serif",
                fontSize: "21px",
                lineHeight: "39.5px",
                color: "#231F20",
              }}
            >
              Bareilly Region, Uttar Pradesh
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
