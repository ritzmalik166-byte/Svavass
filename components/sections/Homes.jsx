import { Fragment } from "react";
import { sx } from "@/lib/sx";

export default function Homes({ v }) {
  return (
    <section
      id="homes"
      className="pattern light"
      style={{
        backgroundColor: "#194339",
        color: "#FFFFFF",
        padding: "56px 0",
      }}
    >
      <div className="wrap g" style={{ alignItems: "start", rowGap: "48px" }}>
        <div style={{ gridColumn: "1 / span 6", maxWidth: "600px" }}>
          <p
            style={{
              margin: "0",
              fontSize: "13px",
              lineHeight: "21.89px",
              fontWeight: "700",
              letterSpacing: "2.19px",
              textTransform: "uppercase",
              color: "#CDB27A",
            }}
          >
            Your own home
          </p>
          <h2
            className="reveal"
            style={{
              margin: "18px 0 0",
              fontFamily: "var(--font-body), sans-serif",
              fontWeight: "600",
              fontSize: "clamp(28px, 2.5vw, 36px)",
              lineHeight: "1.28",
              color: "#FFFFFF",
            }}
          >
            A Home of Your Own
          </h2>
          <p
            style={{
              margin: "18px 0 0",
              maxWidth: "600px",
              fontSize: "17.5px",
              lineHeight: "30.4px",
              color: "#D6E2DE",
            }}
          >
            Private 1, 2 and 3 BHK residences in a low-rise planned community.
            Explore the home that suits your plans.
          </p>
        </div>
        <div style={{ gridColumn: "8 / span 5" }}>
          <div
            className="homes-dots"
            ref={v.bindHomes}
            role="img"
            aria-label="One hundred dots, one for each home: 40 one-bedroom, 40 two-bedroom and 20 three-bedroom"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(10, minmax(0, 1fr))",
              gap: "10px",
              maxWidth: "476px",
              marginLeft: "auto",
            }}
          >
            {v.dots.map((d, i) => (
              <Fragment key={i}>
                <span style={sx(d.s)} />
              </Fragment>
            ))}
          </div>
          <ul
            className="homes-dots"
            style={{
              listStyle: "none",
              margin: "24px 0 0 auto",
              padding: "0",
              maxWidth: "476px",
              display: "flex",
              flexWrap: "wrap",
              gap: "10px 24px",
            }}
          >
            <li
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                fontSize: "15px",
                lineHeight: "26px",
                color: "#D6E2DE",
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  width: "16px",
                  height: "16px",
                  borderRadius: "50%",
                  boxSizing: "border-box",
                  background: "#BB9A58",
                }}
              />
              1 BHK
            </li>
            <li
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                fontSize: "15px",
                lineHeight: "26px",
                color: "#D6E2DE",
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  width: "16px",
                  height: "16px",
                  borderRadius: "50%",
                  boxSizing: "border-box",
                  background: "#FFFFFF",
                }}
              />
              2 BHK
            </li>
            <li
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                fontSize: "15px",
                lineHeight: "26px",
                color: "#D6E2DE",
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  width: "16px",
                  height: "16px",
                  borderRadius: "50%",
                  boxSizing: "border-box",
                  border: "3px solid #BB9A58",
                }}
              />
              3 BHK
            </li>
          </ul>
        </div>
        <div
          style={{
            gridColumn: "1 / -1",
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(320px, 100%), 1fr))",
            gap: "24px",
          }}
        >
          {v.homeTypes.map((k, i) => (
            <Fragment key={i}>
              <article
                onMouseEnter={k.show}
                onMouseLeave={v.clearType}
                style={{
                  ...sx(k.cardStyle),
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  minHeight: "340px",
                  padding: "28px 28px 26px",
                }}
              >
                <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "12px",
                  }}
                >
                  <p
                    style={{
                      margin: "0",
                      fontSize: "14px",
                      lineHeight: "24px",
                      fontWeight: "700",
                      letterSpacing: "2.07px",
                      textTransform: "uppercase",
                      color: "#7A6232",
                    }}
                  >
                    {k.name}
                  </p>
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "8px",
                      padding: "6px 12px 6px 8px",
                      borderRadius: "999px",
                      background: "#194339",
                      color: "#FFFFFF",
                      fontSize: "13px",
                      lineHeight: "20px",
                      fontWeight: "600",
                    }}
                  >
                    <span aria-hidden="true" style={sx(k.swatch)} />
                    {k.count}
                  </span>
                </div>
                <h3
                  style={{
                    margin: "22px 0 0",
                    fontFamily: "var(--font-body), sans-serif",
                    fontWeight: "600",
                    fontSize: "20px",
                    lineHeight: "28px",
                    color: "#194339",
                  }}
                >
                  {k.headline}
                </h3>
                <p
                  style={{
                    margin: "10px 0 0",
                    fontSize: "16px",
                    lineHeight: "26px",
                    color: "#3C4A45",
                  }}
                >
                  {k.desc}
                </p>
                </div>
                <dl
                  style={{
                    margin: "24px 0 0",
                    display: "grid",
                    gridTemplateColumns: k.size ? "repeat(2, minmax(0, 1fr))" : "1fr",
                    gap: "0 24px",
                    borderTop: "1px solid #E8E0CF",
                  }}
                >
                  {k.size && (<div style={{ paddingTop: "16px" }}>
                    <dt
                      style={{
                        fontSize: "12.5px",
                        lineHeight: "20px",
                        fontWeight: "700",
                        letterSpacing: "1.33px",
                        textTransform: "uppercase",
                        color: "#7A6232",
                      }}
                    >
                      Area
                    </dt>
                    <dd
                      style={{
                        margin: "4px 0 0",
                        fontSize: "16.5px",
                        lineHeight: "26px",
                        fontWeight: "700",
                      }}
                    >
                      {k.size}
                    </dd>
                  </div>)}
                  <div style={{ paddingTop: "16px" }}>
                    <dt
                      style={{
                        fontSize: "12.5px",
                        lineHeight: "20px",
                        fontWeight: "700",
                        letterSpacing: "1.33px",
                        textTransform: "uppercase",
                        color: "#7A6232",
                      }}
                    >
                      Price
                    </dt>
                    <dd
                      style={{
                        margin: "4px 0 0",
                        fontSize: "16.5px",
                        lineHeight: "26px",
                        fontWeight: "700",
                      }}
                    >
                      {k.price}
                    </dd>
                  </div>
                </dl>
              </article>
            </Fragment>
          ))}
        </div>
        <div
          style={{
            gridColumn: "1 / -1",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "14px 16px",
          }}
        >
          <a
            className="btn-line-light"
            href="#residences"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
              minHeight: "48px",
              padding: "0 24px",
              gap: "8px",
              border: "1.5px solid rgba(255, 255, 255, 0.85)",
              color: "#FFFFFF",
              fontSize: "15px",
              lineHeight: "24px",
              fontWeight: "600",
              textDecoration: "none",
              borderRadius: "999px",
            }}
          >
            Explore Residences
            <svg
              aria-hidden="true"
              width="18"
              height="18"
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
          <a
            className="btn-gold"
            href="#contact"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
              minHeight: "48px",
              padding: "0 24px",
              background: "#BB9A58",
              color: "#231F20",
              fontSize: "15px",
              lineHeight: "24px",
              fontWeight: "600",
              textDecoration: "none",
              borderRadius: "999px",
            }}
          >
            Request Floor Plans &amp; Pricing
          </a>
        </div>
      </div>
    </section>
  );
}
