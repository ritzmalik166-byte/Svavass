import ImageNote from "@/components/ImageNote";
import { Fragment } from "react";
import { sx } from "@/lib/sx";

export default function Gallery({ v }) {
  return (
    <section
      id="gallery"
      className="pattern light"
      style={{
        backgroundColor: "#194339",
        color: "#FFFFFF",
        padding: "clamp(72px, 8vw, 120px) 0",
      }}
    >
      <div className="wrap g">
        <div style={{ gridColumn: "1 / span 7" }}>
          <p
            style={{
              margin: "0",
              fontSize: "0.72em",
              fontWeight: "700",
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "#CDB27A",
            }}
          >
            Location &amp; gallery
          </p>
          <h2
            className="reveal"
            style={{
              margin: "18px 0 0",
              fontFamily: "var(--font-heading), Georgia, serif",
              fontWeight: "400",
              fontSize: "clamp(2em, 3.2vw, 3em)",
              lineHeight: "1.1",
              color: "#FFFFFF",
            }}
          >
            A Closer Look at Life Here
          </h2>
          <p
            style={{
              margin: "20px 0 0",
              maxWidth: "38em",
              fontSize: "1em",
              color: "#D6E2DE",
            }}
          >
            Discover SVAVASS in the Bareilly region of Uttar Pradesh. Explore
            the architecture, landscapes and spaces envisioned for everyday
            living.
          </p>
        </div>
        <div
          role="group"
          aria-label="Filter the gallery"
          style={{
            gridColumn: "1 / -1",
            display: "flex",
            flexWrap: "wrap",
            gap: "10px",
          }}
        >
          {v.galFilters.map((f, i) => (
            <Fragment key={i}>
              <button
                type="button"
                aria-pressed={f.pressed}
                onClick={f.go}
                style={sx(f.style)}
              >
                {f.name}
              </button>
            </Fragment>
          ))}
        </div>
        <div
          className="gal-grid"
          aria-live="polite"
          style={{
            gridColumn: "1 / -1",
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fill, minmax(min(300px, 100%), 1fr))",
            gap: "24px",
          }}
        >
          {v.galItems.map((gi, i) => (
            <Fragment key={i}>
              <figure style={{ margin: "0", animation: "fadein .45s ease" }}>
                <div
                  className="zoom"
                  style={{
                    aspectRatio: "4 / 3",
                    overflow: "hidden",
                    borderRadius: "28px 28px 0 0",
                    background: "#3C4A45",
                  }}
                >
                  <img src={gi.img} alt={gi.alt} style={sx(gi.imgStyle)} />
                </div>
                <figcaption
                  style={{
                    marginTop: "10px",
                    fontSize: "0.78em",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "#CDB27A",
                  }}
                >
                  {gi.cat}
                </figcaption>
              </figure>
            </Fragment>
          ))}
        </div>
        <ImageNote kind="both" light style={{ gridColumn: "1 / -1", textAlign: "center" }} />
      </div>
    </section>
  );
}
