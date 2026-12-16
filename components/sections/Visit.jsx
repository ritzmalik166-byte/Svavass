import ImageNote from "@/components/ImageNote";
export default function Visit() {
  return (
    <section
      id="visit"
      className="pattern-cream"
      style={{ background: "#F7F2E8", padding: "clamp(72px, 8vw, 120px) 0" }}
    >
      <div className="wrap g" style={{ alignItems: "center" }}>
        <div className="bleed-l" style={{ gridColumn: "1 / span 6" }}>
          <div
            className="zoom"
            style={{
              aspectRatio: "4 / 3",
              borderRadius: "999px 999px 0 0",
              overflow: "hidden",
            }}
          >
            <img
              src="/assets/family-arrival.jpg"
              alt="A grandmother greeting her granddaughter as the family arrives"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "55% 50%",
                display: "block",
              }}
            />
          </div>
        </div>
        <div style={{ gridColumn: "8 / span 5" }}>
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
            Private visits
          </p>
          <h2
            className="reveal"
            style={{
              margin: "18px 0 0",
              fontFamily: "var(--font-heading), Georgia, serif",
              fontWeight: "400",
              fontSize: "clamp(2em, 3.4vw, 3.2em)",
              lineHeight: "1.06",
            }}
          >
            Picture a Day That Feels Entirely Yours.
          </h2>
          <p
            style={{
              margin: "18px 0 0",
              maxWidth: "38em",
              fontSize: "1em",
              color: "#3C4A45",
            }}
          >
            Explore the plans, ask about the amenities and see what a home at
            SVAVASS could make possible.
          </p>
          <div style={{ marginTop: "30px" }}>
            <a
              className="btn-gold"
              href="#contact"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "10px",
                minHeight: "58px",
                padding: "0 32px",
                background: "#BB9A58",
                color: "#231F20",
                fontSize: "0.95em",
                fontWeight: "700",
                textDecoration: "none",
                borderRadius: "999px",
              }}
            >
              Plan a Private Visit
            </a>
          </div>
        </div>
        <ImageNote kind="lifestyle" style={{ gridColumn: "1 / -1", textAlign: "center" }} />
      </div>
    </section>
  );
}
