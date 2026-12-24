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
            {s.mimg ? (
              <picture>
                <source media="(max-width: 700px)" srcSet={s.mimg} />
                <img className="slide-img" src={s.img} alt="" style={sx(s.imgStyle)} />
              </picture>
            ) : (
              <img className="slide-img" src={s.img} alt="" style={sx(s.imgStyle)} />
            )}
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
          justifyContent: "flex-end",
          gap: "20px",
          paddingBottom: "clamp(40px, 5vw, 72px)",
        }}
      >
        <div aria-live="polite" style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <span style={{ width: "36px", height: "1.5px", background: "#CDB27A" }} />
          <span
            style={{
              fontSize: "13px",
              fontFamily: "'Gohdtail', Georgia, serif",
              fontWeight: "400",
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
            fontFamily: "'Gohdtail', Georgia, serif",
            fontWeight: "400",
            fontSize: "clamp(2.6rem, 4.6vw, 68px)",
            lineHeight: "1.1",
            textTransform: "capitalize",
            color: "#FFFFFF",
          }}
        >
          Ab Zindagi Aur Bhi Apni
        </h1>
      </div>

    </section>
  );
}
