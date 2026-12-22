import { Fragment } from "react";
import { sx } from "@/lib/sx";

export default function Residences({ v }) {
  return (
    <section
      id="residences"
      className="pattern-cream"
      style={{
        background: "#FFFFFF",
        padding: "clamp(72px, 8.3vw, 119px) 0 clamp(48px, 5vw, 72px)",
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
              maxWidth: "445px",
              fontFamily: "var(--font-heading), Georgia, serif",
              fontWeight: "600",
              fontSize: "clamp(28px, 2.5vw, 36px)",
              lineHeight: "46px",
            }}
          >
            A Home That Lets Life Feel Easier
          </h2>
          <p
            style={{
              margin: "30px 0 0",
              maxWidth: "474px",
              fontSize: "17.5px",
              lineHeight: "30.4px",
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
              margin: "28px 0 14px",
              fontSize: "12.5px",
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
              display: "flex",
              flexWrap: "wrap",
              gap: "10px",
            }}
          >
            <li
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "11px 18px 11px 16px",
                border: "1px solid #E8E0CF",
                borderRadius: "999px",
                fontSize: "15px",
                lineHeight: "22px",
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
                style={{ flex: "0 0 16px" }}
              >
                <path d="M5 19c0-8.3 5.7-14 14-14 0 8.3-5.7 14-14 14z" />
                <path d="M5 19l8-8" />
              </svg>
              <span>Modular kitchen with chimney and hob</span>
            </li>
            <li
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "11px 18px 11px 16px",
                border: "1px solid #E8E0CF",
                borderRadius: "999px",
                fontSize: "15px",
                lineHeight: "22px",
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
                style={{ flex: "0 0 16px" }}
              >
                <path d="M5 19c0-8.3 5.7-14 14-14 0 8.3-5.7 14-14 14z" />
                <path d="M5 19l8-8" />
              </svg>
              <span>Wardrobes</span>
            </li>
            <li
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "11px 18px 11px 16px",
                border: "1px solid #E8E0CF",
                borderRadius: "999px",
                fontSize: "15px",
                lineHeight: "22px",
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
                style={{ flex: "0 0 16px" }}
              >
                <path d="M5 19c0-8.3 5.7-14 14-14 0 8.3-5.7 14-14 14z" />
                <path d="M5 19l8-8" />
              </svg>
              <span>Lift-lobby seating</span>
            </li>
            <li
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "11px 18px 11px 16px",
                border: "1px solid #E8E0CF",
                borderRadius: "999px",
                fontSize: "15px",
                lineHeight: "22px",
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
                style={{ flex: "0 0 16px" }}
              >
                <path d="M5 19c0-8.3 5.7-14 14-14 0 8.3-5.7 14-14 14z" />
                <path d="M5 19l8-8" />
              </svg>
              <span>Panic buttons</span>
            </li>
            <li
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "11px 18px 11px 16px",
                border: "1px solid #E8E0CF",
                borderRadius: "999px",
                fontSize: "15px",
                lineHeight: "22px",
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
                style={{ flex: "0 0 16px" }}
              >
                <path d="M5 19c0-8.3 5.7-14 14-14 0 8.3-5.7 14-14 14z" />
                <path d="M5 19l8-8" />
              </svg>
              <span>Selected study/attendant rooms</span>
            </li>
          </ul>
        </div>
        <figure
          style={{ gridColumn: "7 / span 6", margin: "0", alignSelf: "start" }}
        >
          <div
            className="photo-tall"
            style={{
              position: "relative",
              aspectRatio: "618 / 675",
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
            style={{ marginTop: "9px", fontSize: "13px", lineHeight: "22.5px", color: "#566260" }}
          >
            Artist’s impression. Subject to change as per approved plans.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
