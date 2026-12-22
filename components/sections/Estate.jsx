import { Fragment } from "react";
import { sx } from "@/lib/sx";

export default function Estate({ v }) {
  return (
    <section
      id="estate"
      className="pattern light"
      style={{
        backgroundColor: "#194339",
        color: "#FFFFFF",
        padding: "clamp(48px, 4vw, 56px) 0",
      }}
    >
      <div className="wrap g" style={{ alignItems: "center", rowGap: "clamp(28px, 2.5vw, 36px)" }}>
        <header style={{ gridColumn: "1 / -1" }}>
          <p
            style={{
              margin: "0",
              fontSize: "0.684em",
              fontWeight: "700",
              lineHeight: "1.68",
              letterSpacing: "0.168em",
              textTransform: "uppercase",
              color: "#CDB27A",
            }}
          >
            The estate
          </p>
          <h2
            className="reveal"
            style={{
              margin: "14px 0 0",
              fontFamily: "var(--font-heading), Georgia, serif",
              fontWeight: "500",
              fontSize: "clamp(1.5em, 2.5vw, 1.895em)",
              lineHeight: "1.28",
              color: "#FFFFFF",
            }}
          >
            So Much Around You. All Yours to Explore.
          </h2>
        </header>
        <div style={{ gridColumn: "1 / span 5", maxWidth: "471px" }}>
          <p
            style={{
              margin: "0",
              maxWidth: "442px",
              fontSize: "0.842em",
              lineHeight: "1.9",
              color: "#D6E2DE",
            }}
          >
            A walk, a swim, a moment in the gardens or an evening with friends.
            Different plans. One thoughtfully connected setting.
          </p>
          <p
            style={{
              margin: "24px 0 0",
              padding: "11px 0 10px",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              fontSize: "0.763em",
              fontWeight: "600",
              color: "#CDB27A",
            }}
          >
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
              <path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V11m0-1.5a1.5 1.5 0 0 1 3 0V11m0-.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-1.2a6 6 0 0 1-4.6-2.2L4 15.5a1.6 1.6 0 0 1 2.4-2.1L9 16" />
            </svg>
            Select a space to explore
          </p>
          <ol style={{ listStyle: "none", margin: "0", padding: "0" }}>
            {v.places.map((p, i) => (
              <Fragment key={i}>
                <li style={{ borderTop: "1px solid rgba(187, 154, 88, 0.3)" }}>
                  <button
                    type="button"
                    aria-pressed={p.pressed}
                    onMouseEnter={p.hover}
                    onFocus={p.show}
                    onClick={p.show}
                    style={sx(p.rowStyle)}
                  >
                    <span aria-hidden="true" style={sx(p.numStyle)}>
                      {p.n}
                    </span>
                    {p.title}
                  </button>
                </li>
              </Fragment>
            ))}
          </ol>
        </div>
        <figure
          onMouseLeave={v.clearPlace}
          style={{
            gridColumn: "6 / span 7",
            margin: "0",
            position: "relative",
          }}
        >
          <div style={{ position: "relative" }}>
            <div
              style={{
                position: "relative",
                aspectRatio: "1448 / 1086",
                borderRadius: "18px",
                overflow: "hidden",
                boxShadow: "0 18px 20px rgba(0, 0, 0, 0.28)",
              }}
            >
              <div className="zoomwrap" style={sx(v.zoomStyle)}>
                <img
                  src="/assets/estate-map.jpg"
                  alt="Illustrated bird’s-eye map of the estate: the clubhouse and pool, three low-rise towers, the lotus pond with a yoga pavilion, flower and herb gardens, the amphitheatre and lawn, the temple, sports courts with a putting green, and a water body lined with cabanas, all ringed by a walking path inside a gated wall"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
                {v.places.map((p, i) => (
                  <Fragment key={i}>
                    <button
                      type="button"
                      aria-label={p.label}
                      aria-pressed={p.pressed}
                      onMouseEnter={p.hover}
                      onFocus={p.show}
                      onClick={p.show}
                      className="pin"
                      style={sx(p.pinStyle)}
                    >
                      {p.n}
                    </button>
                  </Fragment>
                ))}
              </div>
            </div>
            {v.hasShown && (
              <>
                <div
                  key={v.cardKey}
                  className="map-card"
                  role="region"
                  aria-label={v.active.label}
                  aria-hidden={v.hasActive ? undefined : "true"}
                  data-open={v.hasActive ? "true" : "false"}
                  style={sx(v.cardStyle)}
                >
                  <div
                    style={{
                      position: "relative",
                      aspectRatio: "4 / 3",
                      overflow: "hidden",
                      borderRadius: "10px",
                      background: "#E9E2D2",
                    }}
                  >
                    {v.places.map((p) => (
                      <img
                        key={p.n}
                        src={p.img}
                        alt={p.n === v.shownN ? p.alt : ""}
                        aria-hidden={p.n === v.shownN ? undefined : "true"}
                        decoding="async"
                        style={sx(p.imgStyle)}
                      />
                    ))}
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "8px",
                      marginTop: "12px",
                    }}
                  >
                    <p
                      key={v.shownN}
                      className="map-card-text"
                      style={{
                        margin: "0",
                        fontFamily: "var(--font-heading), Georgia, serif",
                        fontSize: "1.1em",
                        lineHeight: "1.2",
                        color: "#194339",
                      }}
                    >
                      {v.active.title}
                    </p>
                    <button
                      type="button"
                      aria-label="Close preview"
                      onClick={v.clearPlace}
                      style={{
                        flex: "0 0 36px",
                        width: "36px",
                        height: "36px",
                        margin: "-6px -6px 0 0",
                        border: "0",
                        borderRadius: "50%",
                        background: "#F1EBDF",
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
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      >
                        <path d="M6 6l12 12M18 6L6 18" />
                      </svg>
                    </button>
                  </div>
                  <p
                    key={v.shownN}
                    className="map-card-text"
                    style={{
                      margin: "6px 0 0",
                      fontSize: "0.8em",
                      lineHeight: "1.45",
                      color: "#3C4A45",
                    }}
                  >
                    {v.active.caption}
                  </p>
                </div>
              </>
            )}
          </div>
          <figcaption
            style={{ marginTop: "11px", fontSize: "0.684em", lineHeight: "1.73", color: "#BFD0CA" }}
          >
            <strong style={{ display: "block", fontSize: "1.25em", color: "#FFFFFF" }}>
              Discover the Estate
            </strong>
            Thoughtfully planned to bring residences, wellness spaces,
            recreation and community experiences together.
            <span style={{ display: "block", marginTop: "6px" }}>
              Artist’s impression. Subject to change as per approved plans.
            </span>
          </figcaption>
        </figure>
        <h3
          style={{
            gridColumn: "1 / -1",
            margin: "clamp(28px, 3.5vw, 44px) 0 -16px",
            fontFamily: "var(--font-heading), Georgia, serif",
            fontWeight: "600",
            fontSize: "clamp(1.3em, 1.8vw, 1.5em)",
            lineHeight: "1.15",
            color: "#FFFFFF",
          }}
        >
          The Estate in Numbers
        </h3>
        <div
          className="stats-grid"
          ref={v.bindStats}
          style={{
            gridColumn: "1 / -1",
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(150px, 100%), max-content))",
            justifyContent: "center",
            gap: "24px clamp(32px, 6.8vw, 98px)",
            paddingTop: "20px",
            borderTop: "1px solid rgba(187, 154, 88, 0.45)",
          }}
        >
          {v.stats.map((t, i) => (
            <Fragment key={i}>
              <div style={{ maxWidth: "200px" }}>
                <p
                  style={{
                    margin: "0",
                    fontFamily: "var(--font-heading), Georgia, serif",
                    fontSize: "1.895em",
                    fontWeight: "700",
                    lineHeight: "1.11",
                    color: "#CDB27A",
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {t.pre && (
                    <span
                      style={{
                        display: "block",
                        marginBottom: "6px",
                        fontFamily: "var(--font-body), sans-serif",
                        fontSize: "0.34em",
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        color: "#D6E2DE",
                      }}
                    >
                      {t.pre}
                    </span>
                  )}
                  {t.v}
                  <span style={{ marginLeft: "5px", fontSize: "0.5em", fontWeight: "500" }}>
                    {t.unit}
                  </span>
                </p>
                <p
                  style={{
                    margin: "9px 0 0",
                    fontSize: "0.737em",
                    lineHeight: "1.74",
                    color: "#D6E2DE",
                  }}
                >
                  {t.label}
                </p>
              </div>
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
