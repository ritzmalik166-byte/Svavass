import ImageNote from "@/components/ImageNote";
import { Fragment } from "react";
import { sx } from "@/lib/sx";

export default function Clubhouse({ v }) {
  return (
    <section
      id="club"
      className="pattern-cream"
      style={{ background: "#F7F2E8", padding: "clamp(72px, 8vw, 120px) 0" }}
    >
      <div className="wrap g facilities-layout">
        <div style={{ gridColumn: "1 / span 7" }}>
          <p className="hs-eyebrow">The clubhouse</p>
          <h2>One Clubhouse. Plenty of Reasons to Come Back</h2>
        </div>
        <p className="facilities-intro">
          Approximately 68,700 sq. ft. of spaces made for favourite routines,
          unexpected interests and the simple pleasure of being together.
        </p>
        <div style={{ gridColumn: "1 / span 7" }}>
          <div
            style={{
              position: "relative",
              aspectRatio: "726 / 475",
              overflow: "hidden",
              borderRadius: "40px 40px 0 0",
              background: "#F1EBDF",
              boxShadow: "0 24px 50px rgba(16, 48, 42, 0.18)",
            }}
          >
            {v.clubCats.map((c, i) => (
              <Fragment key={i}>
                <img
                  src={c.img}
                  alt={c.alt}
                  aria-hidden={c.hidden}
                  style={sx(c.imgStyle)}
                />
              </Fragment>
            ))}
          </div>
          <ImageNote kind="render" />
        </div>
        <div style={{ gridColumn: "8 / span 5" }}>
          <div
            role="group"
            aria-label="Clubhouse spaces"
            style={{ borderBottom: "1px solid #D5C7A8" }}
          >
            {v.clubCats.map((c, i) => (
              <Fragment key={i}>
                <button
                  type="button"
                  aria-pressed={c.pressed}
                  onMouseEnter={c.show}
                  onFocus={c.show}
                  onClick={c.show}
                  style={sx(c.tabStyle)}
                >
                  <span
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                    }}
                  >
                    <span aria-hidden="true" style={sx(c.dotStyle)} />
                    <span
                      style={{
                        fontSize: "17px",
                        lineHeight: "20.53px",
                      }}
                    >
                      {c.name}
                    </span>
                  </span>
                  <span
                    style={{
                      fontSize: "13.33px",
                      lineHeight: "16px",
                      color: "#7A6232",
                    }}
                  >
                    {c.count}
                  </span>
                </button>
              </Fragment>
            ))}
          </div>
          <p
            style={{
              margin: "25px 0 0",
              fontSize: "12.5px",
              lineHeight: "21.28px",
              fontWeight: "700",
              letterSpacing: "2.13px",
              textTransform: "uppercase",
              color: "#7A6232",
            }}
          >
            What’s inside
          </p>
          <ul
            aria-live="polite"
            style={{
              listStyle: "none",
              margin: "10px 0 0",
              padding: "0",
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(190px, 100%), 1fr))",
              columnGap: "32px",
            }}
          >
            {v.clubItems.map((it, i) => (
              <Fragment key={i}>
                <li
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    padding: "13px 0",
                    minHeight: "50px",
                    borderBottom: "1px solid #E8E0CF",
                    fontSize: "15.5px",
                    lineHeight: "23.09px",
                    color: "#194339",
                    animation: "fadein .45s ease",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#A5864A"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flex: "0 0 16px" }}
                  >
                    <path d="M5 19c0-8.3 5.7-14 14-14 0 8.3-5.7 14-14 14z" />
                    <path d="M5 19l8-8" />
                  </svg>
                  {it.t}
                </li>
              </Fragment>
            ))}
          </ul>
          <div style={{ marginTop: "26px" }}>
            <a
              className="btn-line"
              href="#amenities"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "10px",
                minHeight: "52px",
                padding: "0 28px",
                gap: "15.8px",
                marginLeft: "clamp(0px, 100% - 360px, 24px)",
                border: "2px solid #194339",
                color: "#194339",
                fontSize: "16.5px",
                fontWeight: "700",
                textDecoration: "none",
                borderRadius: "999px",
              }}
            >
              View All Clubhouse Amenities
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
        </div>
      </div>
    </section>
  );
}
