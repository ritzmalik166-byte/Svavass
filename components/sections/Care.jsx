import ImageNote from "@/components/ImageNote";
import { sx } from "@/lib/sx";

export default function Care({ v }) {
  return (
    <section
      id="care"
      className="pattern-cream"
      style={{ background: "#F7F2E8", padding: "clamp(72px, 8vw, 120px) 0" }}
    >
      <div className="wrap g">
        <div style={{ gridColumn: "1 / span 8" }}>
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
            Wellness &amp; care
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
            Wellness That Fits Into Life. Not the Other Way Around.
          </h2>
          <p
            style={{
              margin: "18px 0 0",
              maxWidth: "38em",
              fontSize: "1em",
              color: "#3C4A45",
            }}
          >
            Whether it’s a little movement, a quiet moment or a day of complete
            rest, the choice remains personal. SVAVASS brings wellness spaces
            into everyday life while keeping useful care and emergency support
            within the planned estate offering.
          </p>
        </div>
        <div style={{ gridColumn: "1 / -1" }}>
          <ul
            style={{
              listStyle: "none",
              margin: "0",
              padding: "0",
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(220px, 100%), 1fr))",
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
                fontSize: "0.92em",
                lineHeight: "1.4",
                color: "#194339",
              }}
            >
              <img
                src="/assets/icon-yoga.png"
                alt=""
                aria-hidden="true"
                style={{
                  flex: "0 0 24px",
                  width: "24px",
                  height: "24px",
                  marginTop: "-1px",
                  display: "block",
                }}
              />
              <span>Yoga &amp; Meditation</span>
            </li>
            <li
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "12px",
                padding: "12px 0",
                borderBottom: "1px solid #E8E0CF",
                fontSize: "0.92em",
                lineHeight: "1.4",
                color: "#194339",
              }}
            >
              <img
                src="/assets/icon-ayurveda.jpg"
                alt=""
                aria-hidden="true"
                style={{
                  flex: "0 0 24px",
                  width: "24px",
                  height: "24px",
                  marginTop: "-1px",
                  display: "block",
                }}
              />
              <span>Ayurveda Wellness &amp; Spa</span>
            </li>
            <li
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "12px",
                padding: "12px 0",
                borderBottom: "1px solid #E8E0CF",
                fontSize: "0.92em",
                lineHeight: "1.4",
                color: "#194339",
              }}
            >
              <img
                src="/assets/icon-panchakarma.jpg"
                alt=""
                aria-hidden="true"
                style={{
                  flex: "0 0 24px",
                  width: "24px",
                  height: "24px",
                  marginTop: "-1px",
                  display: "block",
                }}
              />
              <span>Panchakarma</span>
            </li>
            <li
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "12px",
                padding: "12px 0",
                borderBottom: "1px solid #E8E0CF",
                fontSize: "0.92em",
                lineHeight: "1.4",
                color: "#194339",
              }}
            >
              <img
                src="/assets/icon-naturopathy.jpg"
                alt=""
                aria-hidden="true"
                style={{
                  flex: "0 0 24px",
                  width: "24px",
                  height: "24px",
                  marginTop: "-1px",
                  display: "block",
                }}
              />
              <span>Naturopathy</span>
            </li>
            <li
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "12px",
                padding: "12px 0",
                borderBottom: "1px solid #E8E0CF",
                fontSize: "0.92em",
                lineHeight: "1.4",
                color: "#194339",
              }}
            >
              <img
                src="/assets/icon-swimming.png"
                alt=""
                aria-hidden="true"
                style={{
                  flex: "0 0 24px",
                  width: "24px",
                  height: "24px",
                  marginTop: "-1px",
                  display: "block",
                }}
              />
              <span>Swimming &amp; Fitness</span>
            </li>
            <li
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "12px",
                padding: "12px 0",
                borderBottom: "1px solid #E8E0CF",
                fontSize: "0.92em",
                lineHeight: "1.4",
                color: "#194339",
              }}
            >
              <img
                src="/assets/icon-physiotherapy.jpg"
                alt=""
                aria-hidden="true"
                style={{
                  flex: "0 0 24px",
                  width: "24px",
                  height: "24px",
                  marginTop: "-1px",
                  display: "block",
                }}
              />
              <span>Physiotherapy &amp; Health Counselling</span>
            </li>
          </ul>
        </div>
        <div style={{ gridColumn: "1 / span 6", alignSelf: "center" }}>
          <div
            className="photo-tall"
            style={{
              aspectRatio: "4 / 5",
              overflow: "hidden",
              borderRadius: "40px 40px 0 0",
            }}
          >
            <img
              src="/assets/doctor-resident-poolside.jpg"
              alt="A doctor chatting with a resident beside the pool"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
            />
          </div>
        </div>
        <div style={{ gridColumn: "8 / span 5", alignSelf: "center" }}>
          <h3
            style={{
              margin: "0",
              fontFamily: "var(--font-heading), Georgia, serif",
              fontWeight: "400",
              fontSize: "1.5em",
              lineHeight: "1.2",
            }}
          >
            Here When It Matters.
          </h3>
          <ol
            ref={v.bindCare}
            style={{
              listStyle: "none",
              margin: "28px 0 0",
              padding: "0",
              position: "relative",
            }}
          >
            <li
              style={{
                position: "relative",
                display: "grid",
                gridTemplateColumns: "56px minmax(0, 1fr)",
                columnGap: "20px",
                paddingBottom: "30px",
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  left: "27px",
                  top: "56px",
                  bottom: "0",
                  width: "2px",
                  background: "#D5C7A8",
                  overflow: "hidden",
                }}
              >
                <span style={sx(v.cl1)} />
              </span>
              <span style={sx(v.cs1)}>1</span>
              <div style={{ paddingTop: "8px" }}>
                <p
                  style={{ margin: "0", fontSize: "1.05em", fontWeight: "700" }}
                >
                  Reach Out
                </p>
                <p
                  style={{
                    margin: "4px 0 0",
                    fontSize: "0.92em",
                    color: "#3C4A45",
                  }}
                >
                  Planned panic buttons in homes offer a way to seek help.
                </p>
              </div>
            </li>
            <li
              style={{
                position: "relative",
                display: "grid",
                gridTemplateColumns: "56px minmax(0, 1fr)",
                columnGap: "20px",
                paddingBottom: "30px",
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  left: "27px",
                  top: "56px",
                  bottom: "0",
                  width: "2px",
                  background: "#D5C7A8",
                  overflow: "hidden",
                }}
              >
                <span style={sx(v.cl2)} />
              </span>
              <span style={sx(v.cs2)}>2</span>
              <div style={{ paddingTop: "8px" }}>
                <p
                  style={{ margin: "0", fontSize: "1.05em", fontWeight: "700" }}
                >
                  Coordinated Response
                </p>
                <p
                  style={{
                    margin: "4px 0 0",
                    fontSize: "0.92em",
                    color: "#3C4A45",
                  }}
                >
                  An estate control room is included to monitor
                  emergency-response systems.
                </p>
              </div>
            </li>
            <li
              style={{
                position: "relative",
                display: "grid",
                gridTemplateColumns: "56px minmax(0, 1fr)",
                columnGap: "20px",
                paddingBottom: "30px",
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  left: "27px",
                  top: "56px",
                  bottom: "0",
                  width: "2px",
                  background: "#D5C7A8",
                  overflow: "hidden",
                }}
              >
                <span style={sx(v.cl3)} />
              </span>
              <span style={sx(v.cs3)}>3</span>
              <div style={{ paddingTop: "8px" }}>
                <p
                  style={{ margin: "0", fontSize: "1.05em", fontWeight: "700" }}
                >
                  Medical Access
                </p>
                <p
                  style={{
                    margin: "4px 0 0",
                    fontSize: "0.92em",
                    color: "#3C4A45",
                  }}
                >
                  The proposed medical-support facilities include an infirmary,
                  a 24/7 on-site ambulance and doctor-on-call arrangements.
                </p>
              </div>
            </li>
            <li
              style={{
                position: "relative",
                display: "grid",
                gridTemplateColumns: "56px minmax(0, 1fr)",
                columnGap: "20px",
              }}
            >
              <span style={sx(v.cs4)}>4</span>
              <div style={{ paddingTop: "8px" }}>
                <p
                  style={{ margin: "0", fontSize: "1.05em", fontWeight: "700" }}
                >
                  Continued Support
                </p>
                <p
                  style={{
                    margin: "4px 0 0",
                    fontSize: "0.92em",
                    color: "#3C4A45",
                  }}
                >
                  Physiotherapy and health counselling are included in the
                  wellness and care offering.
                </p>
              </div>
            </li>
          </ol>
          <div
            style={{
              marginTop: "24px",
              display: "flex",
              flexWrap: "wrap",
              gap: "12px",
            }}
          >
            <button
              type="button"
              onClick={v.replayCare}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                minHeight: "52px",
                padding: "0 22px",
                border: "2px solid #194339",
                borderRadius: "999px",
                background: "transparent",
                color: "#194339",
                fontFamily: "inherit",
                fontSize: "0.86em",
                fontWeight: "700",
                cursor: "pointer",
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
                <path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5" />
              </svg>
              Show the steps again
            </button>
            <a
              className="btn-gold"
              href="#amenities"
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
              Explore Wellbeing &amp; Care
            </a>
          </div>
        </div>
        <ImageNote kind="lifestyle" style={{ gridColumn: "1 / -1", textAlign: "center" }} />
      </div>
    </section>
  );
}
