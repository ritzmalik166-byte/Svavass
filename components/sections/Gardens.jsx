import ImageNote from "@/components/ImageNote";
import { Fragment } from "react";
import { sx } from "@/lib/sx";

export default function Gardens({ v }) {
  return (
    <section
      id="gardens"
      className="pattern-cream"
      style={{
        background: "#FFFFFF",
        padding: "clamp(72px, 8vw, 120px) 0",
        overflow: "hidden",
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
              color: "#7A6232",
            }}
          >
            The gardens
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
            Take the Longer Way Home
          </h2>
        </div>
        <p
          style={{
            gridColumn: "9 / span 4",
            alignSelf: "end",
            margin: "0",
            fontSize: "0.95em",
            color: "#56625E",
          }}
        >
          Green spaces, walking paths, gardens and places to pause outdoors.
          Make time for nature, movement or a quiet moment of your own.
        </p>
        <div style={{ gridColumn: "1 / -1" }}>
          <div
            className="g-scene"
            onMouseMove={v.gMove}
            onMouseLeave={v.gLeave}
            aria-roledescription="carousel"
            aria-label="A walk through the gardens"
          >
            <div className="g-tilt" ref={v.bindGStage}>
              {v.gStops.map((g, i) => (
                <Fragment key={i}>
                  <div
                    className="g-card"
                    aria-hidden={g.hidden}
                    style={sx(g.cardStyle)}
                  >
                    <div className="g-photo">
                      <img src={g.img} alt={g.alt} style={sx(g.imgStyle)} />
                    </div>
                    <div style={sx(g.labelStyle)}>
                      <p
                        style={{
                          margin: "0",
                          fontSize: "0.68em",
                          fontWeight: "700",
                          letterSpacing: "0.16em",
                          textTransform: "uppercase",
                          color: "#7A6232",
                        }}
                      >
                        Stop {g.num}
                      </p>
                      <p
                        style={{
                          margin: "6px 0 0",
                          fontFamily: "var(--font-heading), Georgia, serif",
                          fontSize: "1.5em",
                          lineHeight: "1.1",
                          color: "#194339",
                        }}
                      >
                        {g.name}
                      </p>
                      <p
                        style={{
                          margin: "6px 0 0",
                          fontSize: "0.86em",
                          lineHeight: "1.4",
                          color: "#56625E",
                        }}
                      >
                        {g.line}
                      </p>
                    </div>
                  </div>
                </Fragment>
              ))}
            </div>
          </div>
        </div>
        <div
          style={{
            gridColumn: "1 / -1",
            display: "flex",
            alignItems: "flex-start",
            gap: "16px",
            marginTop: "24px",
          }}
        >
          <button
            type="button"
            aria-label={v.gPauseLabel}
            onClick={v.toggleG}
            style={{
              flex: "0 0 44px",
              width: "44px",
              height: "44px",
              borderRadius: "50%",
              border: "2px solid #194339",
              background: "transparent",
              color: "#194339",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg
              aria-hidden="true"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d={v.gPauseIcon} />
            </svg>
          </button>
          <div
            className="g-stops"
            role="group"
            aria-label="Choose a stop"
            style={{
              flex: "1 1 auto",
              position: "relative",
              display: "grid",
              gridTemplateColumns: "repeat(5, minmax(0, 1fr))",
            }}
          >
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                left: "10%",
                right: "10%",
                top: "21px",
                height: "2px",
                background:
                  "repeating-linear-gradient(90deg, #D5C7A8 0 6px, transparent 6px 12px)",
              }}
            />
            {v.gStops.map((g, i) => (
              <Fragment key={i}>
                <button
                  type="button"
                  aria-pressed={g.pressed}
                  onClick={g.go}
                  style={sx(g.dotBtn)}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      height: "20px",
                    }}
                  >
                    <span style={sx(g.dot)} />
                  </span>
                  <span
                    className="g-stop-label"
                    style={{ display: "block", marginTop: "10px" }}
                  >
                    {g.name}
                  </span>
                </button>
              </Fragment>
            ))}
          </div>
        </div>
        <p
          style={{
            gridColumn: "1 / -1",
            margin: "0",
            fontSize: "0.88em",
            color: "#3C4A45",
          }}
        >
          <span
            style={{
              fontSize: "0.8em",
              fontWeight: "700",
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "#7A6232",
            }}
          >
            Along the way
          </span>
          <span style={{ marginLeft: "16px" }}>
            Herbal Garden · Aromatic Garden · Reflexology Path · Outdoor Swings
            · Golf Putting Green
          </span>
        </p>
        <ImageNote kind="both" style={{ gridColumn: "1 / -1", textAlign: "center" }} />
      </div>
    </section>
  );
}
