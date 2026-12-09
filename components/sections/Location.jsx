export default function Location() {
  return (
    <section
      id="location"
      className="pattern-cream"
      style={{ background: "#F7F2E8", padding: "clamp(72px, 8vw, 120px) 0" }}
    >
      <div className="wrap g" style={{ alignItems: "center" }}>
        <div style={{ gridColumn: "1 / span 5" }}>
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
            Location
          </p>
          <h2
            className="reveal"
            style={{
              margin: "18px 0 0",
              fontFamily: "'Gohdtail', 'Gloock', Georgia, serif",
              fontWeight: "400",
              fontSize: "clamp(2em, 3.2vw, 3em)",
              lineHeight: "1.1",
            }}
          >
            Green Around You. The World Within Reach
          </h2>
          <p
            style={{
              margin: "18px 0 0",
              maxWidth: "38em",
              fontSize: "1em",
              color: "#3C4A45",
            }}
          >
            Set in the Bareilly region of Uttar Pradesh, SVAVASS brings homes,
            gardens and leisure spaces together in a larger estate setting.
          </p>
          <div style={{ marginTop: "28px" }}>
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
              Request Location Information
            </a>
          </div>
        </div>
        <div style={{ gridColumn: "7 / span 6" }}>
          <div
            role="img"
            aria-label="Location map placeholder, to be supplied"
            style={{
              position: "relative",
              aspectRatio: "4 / 3",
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
              border: "1px dashed #A5864A",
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
                fontFamily: "'Gohdtail', 'Gloock', Georgia, serif",
                fontSize: "1.3em",
              }}
            >
              Bareilly Region, Uttar Pradesh
            </p>
            <p
              style={{
                margin: "0",
                maxWidth: "24em",
                fontSize: "0.86em",
                color: "#56625E",
              }}
            >
              [Location map, exact address and landmark distances to be supplied
              by DFPL Group]
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
