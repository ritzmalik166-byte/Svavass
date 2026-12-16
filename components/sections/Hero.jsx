import ImageNote from "@/components/ImageNote";
import { Fragment } from "react";
import { sx } from "@/lib/sx";

export default function Hero({ v }) {
  return (
    <section
      id="top"
      aria-roledescription="carousel"
      aria-label="Life at SVAVASS"
      style={{
        position: "relative",
        background: "#10302A",
        color: "#FFFFFF",
        minHeight: "clamp(660px, 92vh, 880px)",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      <div
        aria-hidden="true"
        style={{ position: "absolute", inset: "0", zIndex: "0" }}
      >
        {v.slides.map((s, i) => (
          <Fragment key={i}>
            <img
              className="slide-img"
              src={s.img}
              alt=""
              style={sx(s.imgStyle)}
            />
          </Fragment>
        ))}
        <div
          className="hero-shade"
          style={{ position: "absolute", inset: "0", zIndex: "3" }}
        />
      </div>
      <div
        className="wrap g"
        style={{
          position: "relative",
          zIndex: "1",
          width: "100%",
          flex: "1 1 auto",
          alignItems: "center",
          paddingTop: "clamp(56px, 7vw, 104px)",
          paddingBottom: "40px",
        }}
      >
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
            SVAVASS | An Estate for Wellbeing &amp; Senior Living
          </p>
          <h1
            style={{
              margin: "22px 0 0",
              fontFamily: "var(--font-heading), Georgia, serif",
              fontWeight: "400",
              fontSize: "clamp(2.2em, 4vw, 3.6em)",
              lineHeight: "1.08",
              letterSpacing: "-0.01em",
              color: "#FFFFFF",
            }}
          >
            Your Own Home. Your Own Plans. Plenty of Life Around You.
          </h1>
          <p
            style={{
              margin: "14px 0 0",
              fontFamily: "var(--font-heading), Georgia, serif",
              fontSize: "clamp(1.3em, 2vw, 1.7em)",
              lineHeight: "1.2",
              color: "#CDB27A",
            }}
          >
            Ab Zindagi Aur Bhi Apni
          </p>
          <p
            style={{
              margin: "22px 0 0",
              maxWidth: "30em",
              fontSize: "1.05em",
              lineHeight: "1.6",
              color: "#E3EBE8",
            }}
          >
            Some days call for good company. Some for a little quiet. And some
            for plans you haven’t made yet. The choice is always yours.
          </p>
          <div
            style={{
              marginTop: "32px",
              display: "flex",
              flexWrap: "wrap",
              gap: "14px 16px",
            }}
          >
            <a
              className="btn-gold"
              href="#estate"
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
              Explore the Estate
            </a>
            <a
              className="btn-line-light"
              href="#visit"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "10px",
                minHeight: "58px",
                padding: "0 28px",
                border: "2px solid #FFFFFF",
                color: "#FFFFFF",
                fontSize: "0.95em",
                fontWeight: "700",
                textDecoration: "none",
                borderRadius: "999px",
              }}
            >
              Plan a Private Visit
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
          <p
            style={{
              margin: "26px 0 0",
              maxWidth: "34em",
              fontSize: "0.84em",
              color: "#BFD0CA",
            }}
          >
            100 planned residences in a 3.6-acre community, within a larger
            20-acre estate near Bareilly.
          </p>
        </div>
      </div>
      <div
        className="wrap light"
        style={{
          position: "relative",
          zIndex: "1",
          width: "100%",
          paddingBottom: "clamp(28px, 3vw, 40px)",
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: "20px 32px",
            paddingBottom: "22px",
            borderBottom: "1px solid rgba(255, 255, 255, 0.18)",
          }}
        >
          <div
            aria-live="polite"
            style={{ display: "grid", minWidth: "0", maxWidth: "32em" }}
          >
            {v.slides.map((s, i) => (
              <Fragment key={i}>
                <div aria-hidden={s.hidden} style={sx(s.capStyle)}>
                  <p
                    style={{
                      margin: "0",
                      fontSize: "0.7em",
                      fontWeight: "700",
                      letterSpacing: "0.16em",
                      textTransform: "uppercase",
                      color: "#CDB27A",
                    }}
                  >
                    Scene {s.num}
                  </p>
                  <p
                    style={{
                      margin: "8px 0 0",
                      fontFamily: "var(--font-heading), Georgia, serif",
                      fontSize: "1.45em",
                      lineHeight: "1.2",
                      color: "#FFFFFF",
                    }}
                  >
                    {s.line}
                  </p>
                </div>
              </Fragment>
            ))}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
            <p
              style={{
                margin: "0",
                display: "flex",
                alignItems: "baseline",
                gap: "6px",
                fontFamily: "var(--font-heading), Georgia, serif",
                color: "#FFFFFF",
              }}
            >
              <span
                style={{
                  fontSize: "1.6em",
                  lineHeight: "1",
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {v.counter}
              </span>
              <span style={{ fontSize: "0.9em", color: "#BFD0CA" }}>/ 05</span>
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <button
                type="button"
                aria-label="Previous scene"
                onClick={v.prevSlide}
                style={{
                  flex: "0 0 48px",
                  width: "48px",
                  height: "48px",
                  borderRadius: "50%",
                  border: "1.5px solid rgba(255, 255, 255, 0.55)",
                  background: "rgba(16, 48, 42, 0.25)",
                  color: "#FFFFFF",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  aria-hidden="true"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>
              <button
                type="button"
                aria-label={v.pauseLabel}
                onClick={v.togglePause}
                style={{
                  flex: "0 0 48px",
                  width: "48px",
                  height: "48px",
                  borderRadius: "50%",
                  border: "1.5px solid rgba(255, 255, 255, 0.55)",
                  background: "rgba(16, 48, 42, 0.25)",
                  color: "#FFFFFF",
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
                  <path d={v.pauseIcon} />
                </svg>
              </button>
              <button
                type="button"
                aria-label="Next scene"
                onClick={v.nextSlide}
                style={{
                  flex: "0 0 48px",
                  width: "48px",
                  height: "48px",
                  borderRadius: "50%",
                  border: "1.5px solid #BB9A58",
                  background: "#BB9A58",
                  color: "#231F20",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  aria-hidden="true"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M9 6l6 6-6 6" />
                </svg>
              </button>
            </div>
          </div>
        </div>
        <div
          className="hero-tabs"
          role="group"
          aria-label="Choose a scene"
          style={{
            marginTop: "18px",
            display: "grid",
            gridTemplateColumns: "repeat(5, minmax(0, 1fr))",
            gap: "16px",
          }}
        >
          {v.slides.map((s, i) => (
            <Fragment key={i}>
              <button
                type="button"
                aria-pressed={s.selected}
                onClick={s.go}
                style={sx(s.tabStyle)}
              >
                <span
                  style={{
                    display: "block",
                    height: "2px",
                    borderRadius: "2px",
                    background: "rgba(255, 255, 255, 0.28)",
                    overflow: "hidden",
                  }}
                >
                  <span style={sx(s.barStyle)} />
                </span>
                <span style={{ display: "block", marginTop: "10px" }}>
                  {s.tab}
                </span>
              </button>
            </Fragment>
          ))}
        </div>
        <ImageNote kind="both" light style={{ gridColumn: "1 / -1", textAlign: "center" }} />
      </div>
    </section>
  );
}
