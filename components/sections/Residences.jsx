import { Fragment } from "react";
import { sx } from "@/lib/sx";

export default function Residences({ v }) {
  return (
    <section
      id="residences"
      className="pattern-cream"
      style={{
        background: "#FFFFFF",
        padding: "clamp(72px, 8vw, 120px) 0",
        borderTop: "1px solid #E8E0CF",
      }}
    >
      <div className="wrap g">
        <div style={{ gridColumn: "1 / span 5", alignSelf: "center" }}>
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
            The homes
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
            A Home That Lets Life Feel Easier
          </h2>
          <p
            style={{
              margin: "16px 0 0",
              maxWidth: "38em",
              fontSize: "1em",
              color: "#3C4A45",
            }}
          >
            The most thoughtful features are often the ones that simply make an
            ordinary day better.
          </p>
          <ol
            style={{
              listStyle: "none",
              margin: "24px 0 0",
              padding: "0",
              borderBottom: "1px solid #D5C7A8",
            }}
          >
            {v.spots.map((h, i) => (
              <Fragment key={i}>
                <li style={{ borderTop: "1px solid #D5C7A8" }}>
                  <button
                    type="button"
                    aria-pressed={h.pressed}
                    onMouseEnter={h.show}
                    onFocus={h.show}
                    onClick={h.show}
                    onMouseLeave={v.clearSpot}
                    style={sx(h.rowStyle)}
                  >
                    <span aria-hidden="true" style={sx(h.numStyle)}>
                      {h.n}
                    </span>
                    <span>
                      <span style={{ display: "block" }}>{h.label}</span>
                      <span
                        style={{
                          display: "block",
                          marginTop: "2px",
                          fontSize: "0.86em",
                          fontWeight: "400",
                          color: "#56625E",
                        }}
                      >
                        {h.desc}
                      </span>
                    </span>
                  </button>
                </li>
              </Fragment>
            ))}
          </ol>
          <p
            style={{
              margin: "26px 0 6px",
              fontSize: "0.7em",
              fontWeight: "700",
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "#7A6232",
            }}
          >
            Additional Home &amp; Common-Area Features
          </p>
          <ul
            style={{
              listStyle: "none",
              margin: "0",
              padding: "0",
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(200px, 100%), 1fr))",
              columnGap: "28px",
            }}
          >
            <li
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "12px",
                padding: "12px 0",
                borderBottom: "1px solid #E8E0CF",
                fontSize: "0.88em",
                lineHeight: "1.4",
                color: "#194339",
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
                style={{ flex: "0 0 16px", marginTop: "3px" }}
              >
                <path d="M5 19c0-8.3 5.7-14 14-14 0 8.3-5.7 14-14 14z" />
                <path d="M5 19l8-8" />
              </svg>
              <span>Modular kitchen with chimney and hob</span>
            </li>
            <li
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "12px",
                padding: "12px 0",
                borderBottom: "1px solid #E8E0CF",
                fontSize: "0.88em",
                lineHeight: "1.4",
                color: "#194339",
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
                style={{ flex: "0 0 16px", marginTop: "3px" }}
              >
                <path d="M5 19c0-8.3 5.7-14 14-14 0 8.3-5.7 14-14 14z" />
                <path d="M5 19l8-8" />
              </svg>
              <span>Wardrobes</span>
            </li>
            <li
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "12px",
                padding: "12px 0",
                borderBottom: "1px solid #E8E0CF",
                fontSize: "0.88em",
                lineHeight: "1.4",
                color: "#194339",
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
                style={{ flex: "0 0 16px", marginTop: "3px" }}
              >
                <path d="M5 19c0-8.3 5.7-14 14-14 0 8.3-5.7 14-14 14z" />
                <path d="M5 19l8-8" />
              </svg>
              <span>Lift-lobby seating</span>
            </li>
            <li
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "12px",
                padding: "12px 0",
                borderBottom: "1px solid #E8E0CF",
                fontSize: "0.88em",
                lineHeight: "1.4",
                color: "#194339",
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
                style={{ flex: "0 0 16px", marginTop: "3px" }}
              >
                <path d="M5 19c0-8.3 5.7-14 14-14 0 8.3-5.7 14-14 14z" />
                <path d="M5 19l8-8" />
              </svg>
              <span>Panic buttons</span>
            </li>
            <li
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "12px",
                padding: "12px 0",
                borderBottom: "1px solid #E8E0CF",
                fontSize: "0.88em",
                lineHeight: "1.4",
                color: "#194339",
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
                style={{ flex: "0 0 16px", marginTop: "3px" }}
              >
                <path d="M5 19c0-8.3 5.7-14 14-14 0 8.3-5.7 14-14 14z" />
                <path d="M5 19l8-8" />
              </svg>
              <span>Selected study/attendant rooms</span>
            </li>
          </ul>
        </div>
        <figure
          style={{ gridColumn: "7 / span 6", margin: "0", alignSelf: "center" }}
        >
          <div
            className="photo-tall"
            style={{
              position: "relative",
              aspectRatio: "4 / 5",
              overflow: "hidden",
              borderRadius: "40px 40px 0 0",
            }}
          >
            <img
              src="/assets/living-room-private-garden.jpg"
              alt="A bright living room with a grab rail along the corridor and glass doors open to a private garden"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
            />
            {v.spots.map((h, i) => (
              <Fragment key={i}>
                <span aria-hidden="true" className="pin" style={sx(h.dotStyle)}>
                  {h.n}
                </span>
              </Fragment>
            ))}
            {v.hasSpot && (
              <>
                <span aria-hidden="true" style={sx(v.spotTip.style)}>
                  {v.spotTip.label}
                </span>
              </>
            )}
          </div>
          <figcaption
            style={{ marginTop: "10px", fontSize: "0.74em", color: "#56625E" }}
          >
            Artist’s impression. Subject to change as per approved plans.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
