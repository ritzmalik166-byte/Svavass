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
        padding: "clamp(72px, 8vw, 120px) 0",
      }}
    >
      <div className="wrap g" style={{ alignItems: "center" }}>
        <div style={{ gridColumn: "1 / span 6" }}>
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
            Your own home
          </p>
          <h2
            className="reveal"
            style={{
              margin: "18px 0 0",
              fontFamily: "'Gohdtail', 'Gloock', Georgia, serif",
              fontWeight: "400",
              fontSize: "clamp(2em, 3.2vw, 3em)",
              lineHeight: "1.1",
              color: "#FFFFFF",
            }}
          >
            One Hundred Homes. A Hundred Different Ways to Live
          </h2>
          <p
            style={{
              margin: "20px 0 0",
              maxWidth: "32em",
              fontSize: "1em",
              color: "#D6E2DE",
            }}
          >
            Three low-rise towers. One-, two- and three-bedroom residences.
            Choose the space that feels right for the life you want to make.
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
              maxWidth: "440px",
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
              margin: "18px 0 0 auto",
              padding: "0",
              maxWidth: "440px",
              display: "flex",
              flexWrap: "wrap",
              gap: "8px 20px",
            }}
          >
            <li
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                fontSize: "0.86em",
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
              40 one-bedroom homes
            </li>
            <li
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                fontSize: "0.86em",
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
              40 two-bedroom homes
            </li>
            <li
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                fontSize: "0.86em",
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
              20 three-bedroom homes
            </li>
          </ul>
        </div>
        <div
          style={{
            gridColumn: "1 / -1",
            marginTop: "16px",
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(280px, 100%), 1fr))",
            gap: "24px",
          }}
        >
          {v.homeTypes.map((k, i) => (
            <Fragment key={i}>
              <article
                onMouseEnter={k.show}
                onMouseLeave={v.clearType}
                style={sx(k.cardStyle)}
              >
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
                      fontSize: "0.78em",
                      fontWeight: "700",
                      letterSpacing: "0.14em",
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
                      padding: "7px 14px",
                      borderRadius: "999px",
                      background: "#194339",
                      color: "#FFFFFF",
                      fontSize: "0.76em",
                      fontWeight: "700",
                    }}
                  >
                    <span aria-hidden="true" style={sx(k.swatch)} />
                    {k.count}
                  </span>
                </div>
                <h3
                  style={{
                    margin: "16px 0 0",
                    fontFamily: "'Gohdtail', 'Gloock', Georgia, serif",
                    fontWeight: "400",
                    fontSize: "1.55em",
                    lineHeight: "1.15",
                  }}
                >
                  {k.headline}
                </h3>
                <p
                  style={{
                    margin: "10px 0 0",
                    fontSize: "0.92em",
                    color: "#3C4A45",
                  }}
                >
                  {k.desc}
                </p>
                <dl
                  style={{
                    margin: "20px 0 0",
                    display: "grid",
                    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                    gap: "0 16px",
                    borderTop: "1px solid #E8E0CF",
                  }}
                >
                  <div style={{ paddingTop: "14px" }}>
                    <dt
                      style={{
                        fontSize: "0.7em",
                        fontWeight: "700",
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        color: "#7A6232",
                      }}
                    >
                      Area
                    </dt>
                    <dd
                      style={{
                        margin: "6px 0 0",
                        fontSize: "0.98em",
                        fontWeight: "700",
                      }}
                    >
                      {k.size}
                    </dd>
                  </div>
                  <div style={{ paddingTop: "14px" }}>
                    <dt
                      style={{
                        fontSize: "0.7em",
                        fontWeight: "700",
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        color: "#7A6232",
                      }}
                    >
                      Price
                    </dt>
                    <dd
                      style={{
                        margin: "6px 0 0",
                        fontSize: "0.98em",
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
            href="#pricing"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
              minHeight: "52px",
              padding: "0 28px",
              border: "2px solid #FFFFFF",
              color: "#FFFFFF",
              fontSize: "0.95em",
              fontWeight: "700",
              textDecoration: "none",
              borderRadius: "999px",
            }}
          >
            Explore Floor Plans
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
          <a
            className="btn-gold"
            href="#contact"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
              minHeight: "52px",
              padding: "0 26px",
              background: "#BB9A58",
              color: "#231F20",
              fontSize: "0.95em",
              fontWeight: "700",
              textDecoration: "none",
              borderRadius: "999px",
            }}
          >
            Request a Call Back
          </a>
        </div>
      </div>
    </section>
  );
}
