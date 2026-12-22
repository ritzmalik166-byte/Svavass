import ImageNote from "@/components/ImageNote";
import { sx } from "@/lib/sx";

export default function DayAtSvavass({ v }) {
  return (
    <section
      id="day"
      className="pattern-cream"
      style={{ background: "#FFFFFF", padding: "56px 0" }}
    >
      <div className="wrap g">
        <div style={{ gridColumn: "1 / span 4", alignSelf: "center" }}>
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
            A day here
          </p>
          <h2
            className="reveal"
            style={{
              margin: "19px 0 0",
              fontFamily: "var(--font-heading), Georgia, serif",
              fontWeight: "600",
              fontSize: "clamp(28px, 2.5vw, 36px)",
              lineHeight: "46px",
            }}
          >
            No Two Days Need to Look Alike.
          </h2>
        </div>
        <p
          style={{
            gridColumn: "7 / span 6",
            alignSelf: "center",
            margin: "0",
            fontSize: "16px",
            lineHeight: "28px",
            color: "#56625E",
          }}
        >
          Here’s one way a day at SVAVASS might unfold. Your calendar, of
          course, is yours to make.
        </p>
        <div
          ref={v.bindDay}
          aria-hidden="true"
          className="hide-sm"
          style={{
            gridColumn: "1 / -1",
            position: "relative",
            height: "104px",
            margin: "34px 0 3px",
          }}
        >
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            style={{
              position: "absolute",
              inset: "0",
              width: "100%",
              height: "100%",
              overflow: "visible",
            }}
          >
            <path
              d="M0 100 A50 100 0 0 1 100 100"
              fill="none"
              stroke="#D5C7A8"
              strokeWidth="2"
              strokeDasharray="4 8"
              vectorEffect="non-scaling-stroke"
            />
          </svg>{" "}
          <span style={sx(v.sunStyle)} />
        </div>
        <article
          className="day-card reveal"
          onMouseEnter={v.dayHover0}
          style={{ gridColumn: "span 3", textAlign: "center" }}
        >
          <div style={sx(v.dayBar0)}>
            <p
              style={{
                margin: "0",
                fontFamily: "var(--font-heading), Georgia, serif",
                fontSize: "32.5px",
                lineHeight: "1",
              }}
            >
              7:00{" "}
              <span
                style={{
                  fontFamily: "var(--font-body), sans-serif",
                  fontSize: "0.4em",
                  fontWeight: "700",
                  letterSpacing: "0.08em",
                  color: "#7A6232",
                }}
              >
                AM
              </span>
            </p>
            <svg aria-hidden="true" width="56" height="30" viewBox="0 -3 64 37">
              <path
                d="M4 30 A28 28 0 0 1 60 30"
                fill="none"
                stroke="#D5C7A8"
                strokeWidth="2"
                strokeDasharray="3 4"
              />
              <circle cx="5" cy="22.8" r="5" fill="#BB9A58" />
            </svg>
          </div>
          <div
            className="zoom"
            style={{
              marginTop: "20px",
              aspectRatio: "298 / 258",
              borderRadius: "999px 999px 0 0",
              overflow: "hidden",
              background: "#F1EBDF",
            }}
          >
            <img
              src="/assets/couple-flowering-garden-path.jpg"
              alt="An older couple walking hand in hand along a flowering garden path"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
            />
          </div>
          <h3
            style={{
              margin: "19px 0 10px",
              fontFamily: "var(--font-heading), Georgia, serif",
              fontSize: "24px",
              fontWeight: "400",
              lineHeight: "1.2",
            }}
          >
            The Long Way Around
          </h3>
          <p style={{ margin: "0", fontSize: "16px", lineHeight: "24px", color: "#56625E" }}>
            Start with a garden walk. Stop by the lotus pond. Take the scenic
            route for no particular reason.
          </p>
        </article>
        <article
          className="day-card reveal"
          onMouseEnter={v.dayHover1}
          style={{ gridColumn: "span 3", textAlign: "center" }}
        >
          <div style={sx(v.dayBar1)}>
            <p
              style={{
                margin: "0",
                fontFamily: "var(--font-heading), Georgia, serif",
                fontSize: "32.5px",
                lineHeight: "1",
              }}
            >
              11:00{" "}
              <span
                style={{
                  fontFamily: "var(--font-body), sans-serif",
                  fontSize: "0.4em",
                  fontWeight: "700",
                  letterSpacing: "0.08em",
                  color: "#7A6232",
                }}
              >
                AM
              </span>
            </p>
            <svg aria-hidden="true" width="56" height="30" viewBox="0 -3 64 37">
              <path
                d="M4 30 A28 28 0 0 1 60 30"
                fill="none"
                stroke="#D5C7A8"
                strokeWidth="2"
                strokeDasharray="3 4"
              />
              <circle cx="34.4" cy="2.1" r="5" fill="#BB9A58" />
            </svg>
          </div>
          <div
            className="zoom"
            style={{
              marginTop: "20px",
              aspectRatio: "298 / 258",
              borderRadius: "999px 999px 0 0",
              overflow: "hidden",
              background: "#F1EBDF",
            }}
          >
            <img
              src="/assets/pickleball-doubles-garden.jpg"
              alt="Two residents playing a doubles game of pickleball on the garden courts"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "50% 30%",
                transformOrigin: "50% 35%",
                display: "block",
              }}
            />
          </div>
          <h3
            style={{
              margin: "19px 0 10px",
              fontFamily: "var(--font-heading), Georgia, serif",
              fontSize: "24px",
              fontWeight: "400",
              lineHeight: "1.2",
            }}
          >
            One More Round
          </h3>
          <p style={{ margin: "0", fontSize: "16px", lineHeight: "24px", color: "#56625E" }}>
            Table tennis, carrom, pickleball or a friendly challenge you won’t
            want to lose.
          </p>
        </article>
        <article
          className="day-card reveal"
          onMouseEnter={v.dayHover2}
          style={{ gridColumn: "span 3", textAlign: "center" }}
        >
          <div style={sx(v.dayBar2)}>
            <p
              style={{
                margin: "0",
                fontFamily: "var(--font-heading), Georgia, serif",
                fontSize: "32.5px",
                lineHeight: "1",
              }}
            >
              4:00{" "}
              <span
                style={{
                  fontFamily: "var(--font-body), sans-serif",
                  fontSize: "0.4em",
                  fontWeight: "700",
                  letterSpacing: "0.08em",
                  color: "#7A6232",
                }}
              >
                PM
              </span>
            </p>
            <svg aria-hidden="true" width="56" height="30" viewBox="0 -3 64 37">
              <path
                d="M4 30 A28 28 0 0 1 60 30"
                fill="none"
                stroke="#D5C7A8"
                strokeWidth="2"
                strokeDasharray="3 4"
              />
              <circle cx="53.4" cy="12" r="5" fill="#BB9A58" />
            </svg>
          </div>
          <div
            className="zoom"
            style={{
              marginTop: "20px",
              aspectRatio: "298 / 258",
              borderRadius: "999px 999px 0 0",
              overflow: "hidden",
              background: "#F1EBDF",
            }}
          >
            <img
              src="/assets/club-library-reading.jpg"
              alt="A resident reading the newspaper in the club library"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
            />
          </div>
          <h3
            style={{
              margin: "19px 0 10px",
              fontFamily: "var(--font-heading), Georgia, serif",
              fontSize: "24px",
              fontWeight: "400",
              lineHeight: "1.2",
            }}
          >
            Time Well Spent
          </h3>
          <p style={{ margin: "0", fontSize: "16px", lineHeight: "24px", color: "#56625E" }}>
            A favourite book in the library, a little music or a quiet hour of
            your own.
          </p>
        </article>
        <article
          className="day-card reveal"
          onMouseEnter={v.dayHover3}
          style={{ gridColumn: "span 3", textAlign: "center" }}
        >
          <div style={sx(v.dayBar3)}>
            <p
              style={{
                margin: "0",
                fontFamily: "var(--font-heading), Georgia, serif",
                fontSize: "32.5px",
                lineHeight: "1",
              }}
            >
              7:00{" "}
              <span
                style={{
                  fontFamily: "var(--font-body), sans-serif",
                  fontSize: "0.4em",
                  fontWeight: "700",
                  letterSpacing: "0.08em",
                  color: "#7A6232",
                }}
              >
                PM
              </span>
            </p>
            <svg aria-hidden="true" width="56" height="30" viewBox="0 -3 64 37">
              <path
                d="M4 30 A28 28 0 0 1 60 30"
                fill="none"
                stroke="#D5C7A8"
                strokeWidth="2"
                strokeDasharray="3 4"
              />
              <circle cx="59.7" cy="26.1" r="5" fill="#A5864A" />
            </svg>
          </div>
          <div
            className="zoom"
            style={{
              marginTop: "20px",
              aspectRatio: "298 / 258",
              borderRadius: "999px 999px 0 0",
              overflow: "hidden",
              background: "#F1EBDF",
            }}
          >
            <img
              src="/assets/friends-dining-table.jpg"
              alt="Four friends laughing over a meal at a round dining table"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
            />
          </div>
          <h3
            style={{
              margin: "19px 0 10px",
              fontFamily: "var(--font-heading), Georgia, serif",
              fontSize: "24px",
              fontWeight: "400",
              lineHeight: "1.2",
            }}
          >
            Good Company
          </h3>
          <p style={{ margin: "0", fontSize: "16px", lineHeight: "24px", color: "#56625E" }}>
            Meet for dinner at the community restaurant, enjoy an evening
            gathering or head home to unwind.
          </p>
        </article>
        <ImageNote kind="lifestyle" style={{ gridColumn: "1 / -1", textAlign: "center" }} />
      </div>
    </section>
  );
}
