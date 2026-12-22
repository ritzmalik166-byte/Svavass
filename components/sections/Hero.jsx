import { Fragment } from "react";
import { sx } from "@/lib/sx";

const arrowBtn = {
  width: "52px",
  height: "52px",
  borderRadius: "999px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
  padding: "0",
};

export default function Hero({ v }) {
  const active = v.slides.find((s) => s.selected === "true") || v.slides[0];
  return (
    <section
      id="top"
      aria-roledescription="carousel"
      aria-label="Life at SVAVASS"
      style={{
        position: "relative",
        background: "#10302A",
        color: "#FFFFFF",
        height: "clamp(560px, calc(100svh - 80px), 680px)",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      <div aria-hidden="true" style={{ position: "absolute", inset: "0", zIndex: "0" }}>
        {v.slides.map((s, i) => (
          <Fragment key={i}>
            <img className="slide-img" src={s.img} alt="" style={sx(s.imgStyle)} />
          </Fragment>
        ))}
        <div className="hero-shade" style={{ position: "absolute", inset: "0", zIndex: "3" }} />
      </div>

      <div
        className="wrap"
        style={{
          position: "relative",
          zIndex: "1",
          width: "100%",
          flex: "1 1 auto",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: "28px",
          paddingTop: "clamp(64px, 7.8vw, 112px)",
        }}
      >
        <div aria-live="polite" style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <span style={{ width: "36px", height: "1.5px", background: "#CDB27A" }} />
          <span
            style={{
              fontSize: "13px",
              fontWeight: "700",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#CDB27A",
            }}
          >
            {active.tab}
          </span>
        </div>
        <h1
          style={{
            margin: "0",
            fontWeight: "600",
            fontSize: "clamp(2.2rem, 3.9vw, 56px)",
            lineHeight: "1.1",
            textTransform: "capitalize",
            color: "#FFFFFF",
          }}
        >
          Ab Zindagi Aur Bhi Apni
        </h1>
        <a
          className="btn-gold"
          href="#visit"
          style={{
            display: "inline-flex",
            alignItems: "center",
            padding: "17px 30px",
            background: "#BB9A58",
            color: "#231F20",
            fontSize: "16px",
            fontWeight: "700",
            textDecoration: "none",
            borderRadius: "999px",
          }}
        >
          Plan a private visit
        </a>
      </div>

      <div
        style={{
          position: "relative",
          zIndex: "1",
          width: "100%",
          paddingBottom: "20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "20px",
        }}
        className="wrap hero-ctrl"
      >
        <div className="hero-progress" style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <span style={{ fontSize: "15px", fontWeight: "600", fontVariantNumeric: "tabular-nums" }}>
            {v.counter}
          </span>
          <div role="group" aria-label="Choose a scene" style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            {v.slides.map((s, i) => {
              const on = s.selected === "true";
              return (
                <button
                  key={i}
                  type="button"
                  aria-label={`Scene ${s.num}: ${s.tab}`}
                  aria-pressed={s.selected}
                  onClick={s.go}
                  style={{
                    padding: "10px 0",
                    background: "none",
                    border: "0",
                    cursor: "pointer",
                  }}
                >
                  <span
                    className={"hero-bar" + (on ? " is-on" : "")}
                    style={{
                      display: "block",
                      width: on ? "72px" : "40px",
                      height: on ? "3px" : "2px",
                      borderRadius: "2px",
                      background: on ? "#BB9A58" : "rgba(255, 255, 255, 0.35)",
                      transition: "width .4s ease, background .4s ease",
                    }}
                  />
                </button>
              );
            })}
          </div>
          <span style={{ fontSize: "15px", fontWeight: "500", color: "rgba(255, 255, 255, 0.6)" }}>
            0{v.slides.length}
          </span>
        </div>
        <div className="hero-arrows" style={{ display: "flex", gap: "12px" }}>
          <button
            type="button"
            aria-label="Previous scene"
            onClick={v.prevSlide}
            style={{ ...arrowBtn, background: "transparent", border: "1px solid rgba(255, 255, 255, 0.45)", color: "#FFFFFF" }}
          >
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Next scene"
            onClick={v.nextSlide}
            style={{ ...arrowBtn, background: "#BB9A58", border: "0", color: "#231F20" }}
          >
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
