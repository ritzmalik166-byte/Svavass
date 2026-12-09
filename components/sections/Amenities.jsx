export default function Amenities() {
  return (
    <section
      id="amenities"
      className="pattern light"
      style={{
        backgroundColor: "#194339",
        color: "#FFFFFF",
        padding: "clamp(72px, 8vw, 120px) 0",
      }}
    >
      <div className="wrap g" style={{ alignItems: "start" }}>
        <div style={{ gridColumn: "1 / span 7" }}>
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
            Amenities &amp; services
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
            Complete Amenities &amp; Services
          </h2>
        </div>
        <p
          style={{
            gridColumn: "9 / span 4",
            alignSelf: "end",
            margin: "0",
            fontSize: "0.95em",
            color: "#D6E2DE",
          }}
        >
          From the things you love doing to the details you need not think
          about, SVAVASS brings a wide variety of planned spaces and services
          together. Explore them by interest.
        </p>
        <div
          style={{ gridColumn: "1 / span 6", borderTop: "2px solid #BB9A58" }}
        >
          <details
            open
            style={{ borderBottom: "1px solid rgba(187, 154, 88, 0.3)" }}
          >
            <summary
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "16px",
                minHeight: "68px",
                padding: "14px 0",
              }}
            >
              <span
                style={{ display: "flex", alignItems: "baseline", gap: "14px" }}
              >
                <span
                  style={{
                    fontFamily: "'Gohdtail', 'Gloock', Georgia, serif",
                    fontSize: "1em",
                    color: "#CDB27A",
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  01
                </span>
                <span
                  style={{
                    fontFamily: "'Gohdtail', 'Gloock', Georgia, serif",
                    fontSize: "1.3em",
                    lineHeight: "1.2",
                    color: "#FFFFFF",
                  }}
                >
                  Health, wellness &amp; movement
                </span>
              </span>
              <svg
                aria-hidden="true"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#BB9A58"
                strokeWidth="2"
                strokeLinecap="round"
                style={{ flex: "0 0 24px" }}
              >
                <path d="M5 12h14" />
                <path className="plus-v" d="M12 5v14" />
              </svg>
            </summary>
            <div style={{ padding: "0 0 22px" }}>
              <ul
                style={{
                  listStyle: "none",
                  margin: "0",
                  padding: "0",
                  display: "grid",
                  gridTemplateColumns:
                    "repeat(auto-fit, minmax(min(320px, 100%), 1fr))",
                  columnGap: "28px",
                }}
              >
                <li
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "12px",
                    padding: "12px 0",
                    borderBottom: "1px solid rgba(187, 154, 88, 0.25)",
                    fontSize: "0.9em",
                    lineHeight: "1.4",
                    color: "#FFFFFF",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#BB9A58"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flex: "0 0 16px", marginTop: "3px" }}
                  >
                    <path d="M5 19c0-8.3 5.7-14 14-14 0 8.3-5.7 14-14 14z" />
                    <path d="M5 19l8-8" />
                  </svg>
                  <span>Naturopathy; Ayurveda wellness; spa; Panchakarma</span>
                </li>
                <li
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "12px",
                    padding: "12px 0",
                    borderBottom: "1px solid rgba(187, 154, 88, 0.25)",
                    fontSize: "0.9em",
                    lineHeight: "1.4",
                    color: "#FFFFFF",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#BB9A58"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flex: "0 0 16px", marginTop: "3px" }}
                  >
                    <path d="M5 19c0-8.3 5.7-14 14-14 0 8.3-5.7 14-14 14z" />
                    <path d="M5 19l8-8" />
                  </svg>
                  <span>Physiotherapy and health counselling</span>
                </li>
                <li
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "12px",
                    padding: "12px 0",
                    borderBottom: "1px solid rgba(187, 154, 88, 0.25)",
                    fontSize: "0.9em",
                    lineHeight: "1.4",
                    color: "#FFFFFF",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#BB9A58"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flex: "0 0 16px", marginTop: "3px" }}
                  >
                    <path d="M5 19c0-8.3 5.7-14 14-14 0 8.3-5.7 14-14 14z" />
                    <path d="M5 19l8-8" />
                  </svg>
                  <span>
                    Yoga, meditation, pranayama, dance, Pilates and aerobics
                    hall
                  </span>
                </li>
                <li
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "12px",
                    padding: "12px 0",
                    borderBottom: "1px solid rgba(187, 154, 88, 0.25)",
                    fontSize: "0.9em",
                    lineHeight: "1.4",
                    color: "#FFFFFF",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#BB9A58"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flex: "0 0 16px", marginTop: "3px" }}
                  >
                    <path d="M5 19c0-8.3 5.7-14 14-14 0 8.3-5.7 14-14 14z" />
                    <path d="M5 19l8-8" />
                  </svg>
                  <span>Outdoor yoga pavilion and meditation zone</span>
                </li>
                <li
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "12px",
                    padding: "12px 0",
                    borderBottom: "1px solid rgba(187, 154, 88, 0.25)",
                    fontSize: "0.9em",
                    lineHeight: "1.4",
                    color: "#FFFFFF",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#BB9A58"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flex: "0 0 16px", marginTop: "3px" }}
                  >
                    <path d="M5 19c0-8.3 5.7-14 14-14 0 8.3-5.7 14-14 14z" />
                    <path d="M5 19l8-8" />
                  </svg>
                  <span>Gymnasium, swimming pool, kids’ pool and Jacuzzi</span>
                </li>
                <li
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "12px",
                    padding: "12px 0",
                    borderBottom: "1px solid rgba(187, 154, 88, 0.25)",
                    fontSize: "0.9em",
                    lineHeight: "1.4",
                    color: "#FFFFFF",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#BB9A58"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flex: "0 0 16px", marginTop: "3px" }}
                  >
                    <path d="M5 19c0-8.3 5.7-14 14-14 0 8.3-5.7 14-14 14z" />
                    <path d="M5 19l8-8" />
                  </svg>
                  <span>
                    Walking track, lawn walk, reflexology path and outdoor
                    fitness zone
                  </span>
                </li>
              </ul>
            </div>
          </details>
          <details
            style={{ borderBottom: "1px solid rgba(187, 154, 88, 0.3)" }}
          >
            <summary
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "16px",
                minHeight: "68px",
                padding: "14px 0",
              }}
            >
              <span
                style={{ display: "flex", alignItems: "baseline", gap: "14px" }}
              >
                <span
                  style={{
                    fontFamily: "'Gohdtail', 'Gloock', Georgia, serif",
                    fontSize: "1em",
                    color: "#CDB27A",
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  02
                </span>
                <span
                  style={{
                    fontFamily: "'Gohdtail', 'Gloock', Georgia, serif",
                    fontSize: "1.3em",
                    lineHeight: "1.2",
                    color: "#FFFFFF",
                  }}
                >
                  Sports &amp; games
                </span>
              </span>
              <svg
                aria-hidden="true"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#BB9A58"
                strokeWidth="2"
                strokeLinecap="round"
                style={{ flex: "0 0 24px" }}
              >
                <path d="M5 12h14" />
                <path className="plus-v" d="M12 5v14" />
              </svg>
            </summary>
            <div style={{ padding: "0 0 22px" }}>
              <ul
                style={{
                  listStyle: "none",
                  margin: "0",
                  padding: "0",
                  display: "grid",
                  gridTemplateColumns:
                    "repeat(auto-fit, minmax(min(320px, 100%), 1fr))",
                  columnGap: "28px",
                }}
              >
                <li
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "12px",
                    padding: "12px 0",
                    borderBottom: "1px solid rgba(187, 154, 88, 0.25)",
                    fontSize: "0.9em",
                    lineHeight: "1.4",
                    color: "#FFFFFF",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#BB9A58"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flex: "0 0 16px", marginTop: "3px" }}
                  >
                    <path d="M5 19c0-8.3 5.7-14 14-14 0 8.3-5.7 14-14 14z" />
                    <path d="M5 19l8-8" />
                  </svg>
                  <span>
                    Squash, box cricket, pickleball and badminton court
                  </span>
                </li>
                <li
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "12px",
                    padding: "12px 0",
                    borderBottom: "1px solid rgba(187, 154, 88, 0.25)",
                    fontSize: "0.9em",
                    lineHeight: "1.4",
                    color: "#FFFFFF",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#BB9A58"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flex: "0 0 16px", marginTop: "3px" }}
                  >
                    <path d="M5 19c0-8.3 5.7-14 14-14 0 8.3-5.7 14-14 14z" />
                    <path d="M5 19l8-8" />
                  </svg>
                  <span>Golf putting green</span>
                </li>
                <li
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "12px",
                    padding: "12px 0",
                    borderBottom: "1px solid rgba(187, 154, 88, 0.25)",
                    fontSize: "0.9em",
                    lineHeight: "1.4",
                    color: "#FFFFFF",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#BB9A58"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flex: "0 0 16px", marginTop: "3px" }}
                  >
                    <path d="M5 19c0-8.3 5.7-14 14-14 0 8.3-5.7 14-14 14z" />
                    <path d="M5 19l8-8" />
                  </svg>
                  <span>Billiards and pool tables</span>
                </li>
                <li
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "12px",
                    padding: "12px 0",
                    borderBottom: "1px solid rgba(187, 154, 88, 0.25)",
                    fontSize: "0.9em",
                    lineHeight: "1.4",
                    color: "#FFFFFF",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#BB9A58"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flex: "0 0 16px", marginTop: "3px" }}
                  >
                    <path d="M5 19c0-8.3 5.7-14 14-14 0 8.3-5.7 14-14 14z" />
                    <path d="M5 19l8-8" />
                  </svg>
                  <span>
                    Cards room; carrom; table tennis and other indoor games
                  </span>
                </li>
              </ul>
            </div>
          </details>
          <details
            style={{ borderBottom: "1px solid rgba(187, 154, 88, 0.3)" }}
          >
            <summary
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "16px",
                minHeight: "68px",
                padding: "14px 0",
              }}
            >
              <span
                style={{ display: "flex", alignItems: "baseline", gap: "14px" }}
              >
                <span
                  style={{
                    fontFamily: "'Gohdtail', 'Gloock', Georgia, serif",
                    fontSize: "1em",
                    color: "#CDB27A",
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  03
                </span>
                <span
                  style={{
                    fontFamily: "'Gohdtail', 'Gloock', Georgia, serif",
                    fontSize: "1.3em",
                    lineHeight: "1.2",
                    color: "#FFFFFF",
                  }}
                >
                  Nature &amp; outdoor life
                </span>
              </span>
              <svg
                aria-hidden="true"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#BB9A58"
                strokeWidth="2"
                strokeLinecap="round"
                style={{ flex: "0 0 24px" }}
              >
                <path d="M5 12h14" />
                <path className="plus-v" d="M12 5v14" />
              </svg>
            </summary>
            <div style={{ padding: "0 0 22px" }}>
              <ul
                style={{
                  listStyle: "none",
                  margin: "0",
                  padding: "0",
                  display: "grid",
                  gridTemplateColumns:
                    "repeat(auto-fit, minmax(min(320px, 100%), 1fr))",
                  columnGap: "28px",
                }}
              >
                <li
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "12px",
                    padding: "12px 0",
                    borderBottom: "1px solid rgba(187, 154, 88, 0.25)",
                    fontSize: "0.9em",
                    lineHeight: "1.4",
                    color: "#FFFFFF",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#BB9A58"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flex: "0 0 16px", marginTop: "3px" }}
                  >
                    <path d="M5 19c0-8.3 5.7-14 14-14 0 8.3-5.7 14-14 14z" />
                    <path d="M5 19l8-8" />
                  </svg>
                  <span>
                    Landscaped green and open gardens; outdoor seating and
                    benches
                  </span>
                </li>
                <li
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "12px",
                    padding: "12px 0",
                    borderBottom: "1px solid rgba(187, 154, 88, 0.25)",
                    fontSize: "0.9em",
                    lineHeight: "1.4",
                    color: "#FFFFFF",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#BB9A58"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flex: "0 0 16px", marginTop: "3px" }}
                  >
                    <path d="M5 19c0-8.3 5.7-14 14-14 0 8.3-5.7 14-14 14z" />
                    <path d="M5 19l8-8" />
                  </svg>
                  <span>Water body with cabanas and lotus pond</span>
                </li>
                <li
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "12px",
                    padding: "12px 0",
                    borderBottom: "1px solid rgba(187, 154, 88, 0.25)",
                    fontSize: "0.9em",
                    lineHeight: "1.4",
                    color: "#FFFFFF",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#BB9A58"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flex: "0 0 16px", marginTop: "3px" }}
                  >
                    <path d="M5 19c0-8.3 5.7-14 14-14 0 8.3-5.7 14-14 14z" />
                    <path d="M5 19l8-8" />
                  </svg>
                  <span>Herbal and aromatic gardens</span>
                </li>
                <li
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "12px",
                    padding: "12px 0",
                    borderBottom: "1px solid rgba(187, 154, 88, 0.25)",
                    fontSize: "0.9em",
                    lineHeight: "1.4",
                    color: "#FFFFFF",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#BB9A58"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flex: "0 0 16px", marginTop: "3px" }}
                  >
                    <path d="M5 19c0-8.3 5.7-14 14-14 0 8.3-5.7 14-14 14z" />
                    <path d="M5 19l8-8" />
                  </svg>
                  <span>
                    Gazebos and pergolas; outdoor swings; bonfire area
                  </span>
                </li>
                <li
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "12px",
                    padding: "12px 0",
                    borderBottom: "1px solid rgba(187, 154, 88, 0.25)",
                    fontSize: "0.9em",
                    lineHeight: "1.4",
                    color: "#FFFFFF",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#BB9A58"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flex: "0 0 16px", marginTop: "3px" }}
                  >
                    <path d="M5 19c0-8.3 5.7-14 14-14 0 8.3-5.7 14-14 14z" />
                    <path d="M5 19l8-8" />
                  </svg>
                  <span>Children’s play area; grand temple</span>
                </li>
                <li
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "12px",
                    padding: "12px 0",
                    borderBottom: "1px solid rgba(187, 154, 88, 0.25)",
                    fontSize: "0.9em",
                    lineHeight: "1.4",
                    color: "#FFFFFF",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#BB9A58"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flex: "0 0 16px", marginTop: "3px" }}
                  >
                    <path d="M5 19c0-8.3 5.7-14 14-14 0 8.3-5.7 14-14 14z" />
                    <path d="M5 19l8-8" />
                  </svg>
                  <span>Amphitheatre and outdoor banquet party lawn</span>
                </li>
              </ul>
            </div>
          </details>
          <details
            style={{ borderBottom: "1px solid rgba(187, 154, 88, 0.3)" }}
          >
            <summary
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "16px",
                minHeight: "68px",
                padding: "14px 0",
              }}
            >
              <span
                style={{ display: "flex", alignItems: "baseline", gap: "14px" }}
              >
                <span
                  style={{
                    fontFamily: "'Gohdtail', 'Gloock', Georgia, serif",
                    fontSize: "1em",
                    color: "#CDB27A",
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  04
                </span>
                <span
                  style={{
                    fontFamily: "'Gohdtail', 'Gloock', Georgia, serif",
                    fontSize: "1.3em",
                    lineHeight: "1.2",
                    color: "#FFFFFF",
                  }}
                >
                  Culture, leisure &amp; gatherings
                </span>
              </span>
              <svg
                aria-hidden="true"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#BB9A58"
                strokeWidth="2"
                strokeLinecap="round"
                style={{ flex: "0 0 24px" }}
              >
                <path d="M5 12h14" />
                <path className="plus-v" d="M12 5v14" />
              </svg>
            </summary>
            <div style={{ padding: "0 0 22px" }}>
              <ul
                style={{
                  listStyle: "none",
                  margin: "0",
                  padding: "0",
                  display: "grid",
                  gridTemplateColumns:
                    "repeat(auto-fit, minmax(min(320px, 100%), 1fr))",
                  columnGap: "28px",
                }}
              >
                <li
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "12px",
                    padding: "12px 0",
                    borderBottom: "1px solid rgba(187, 154, 88, 0.25)",
                    fontSize: "0.9em",
                    lineHeight: "1.4",
                    color: "#FFFFFF",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#BB9A58"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flex: "0 0 16px", marginTop: "3px" }}
                  >
                    <path d="M5 19c0-8.3 5.7-14 14-14 0 8.3-5.7 14-14 14z" />
                    <path d="M5 19l8-8" />
                  </svg>
                  <span>Music room, library and art-and-craft room</span>
                </li>
                <li
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "12px",
                    padding: "12px 0",
                    borderBottom: "1px solid rgba(187, 154, 88, 0.25)",
                    fontSize: "0.9em",
                    lineHeight: "1.4",
                    color: "#FFFFFF",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#BB9A58"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flex: "0 0 16px", marginTop: "3px" }}
                  >
                    <path d="M5 19c0-8.3 5.7-14 14-14 0 8.3-5.7 14-14 14z" />
                    <path d="M5 19l8-8" />
                  </svg>
                  <span>
                    Multipurpose activity hall and mini-theatre lounge
                  </span>
                </li>
                <li
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "12px",
                    padding: "12px 0",
                    borderBottom: "1px solid rgba(187, 154, 88, 0.25)",
                    fontSize: "0.9em",
                    lineHeight: "1.4",
                    color: "#FFFFFF",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#BB9A58"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flex: "0 0 16px", marginTop: "3px" }}
                  >
                    <path d="M5 19c0-8.3 5.7-14 14-14 0 8.3-5.7 14-14 14z" />
                    <path d="M5 19l8-8" />
                  </svg>
                  <span>Four banquet halls; meeting room; ladies’ room</span>
                </li>
                <li
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "12px",
                    padding: "12px 0",
                    borderBottom: "1px solid rgba(187, 154, 88, 0.25)",
                    fontSize: "0.9em",
                    lineHeight: "1.4",
                    color: "#FFFFFF",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#BB9A58"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flex: "0 0 16px", marginTop: "3px" }}
                  >
                    <path d="M5 19c0-8.3 5.7-14 14-14 0 8.3-5.7 14-14 14z" />
                    <path d="M5 19l8-8" />
                  </svg>
                  <span>Alfresco patio and arrival plaza porch</span>
                </li>
              </ul>
            </div>
          </details>
        </div>
        <div
          style={{ gridColumn: "7 / span 6", borderTop: "2px solid #BB9A58" }}
        >
          <details
            style={{ borderBottom: "1px solid rgba(187, 154, 88, 0.3)" }}
          >
            <summary
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "16px",
                minHeight: "68px",
                padding: "14px 0",
              }}
            >
              <span
                style={{ display: "flex", alignItems: "baseline", gap: "14px" }}
              >
                <span
                  style={{
                    fontFamily: "'Gohdtail', 'Gloock', Georgia, serif",
                    fontSize: "1em",
                    color: "#CDB27A",
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  05
                </span>
                <span
                  style={{
                    fontFamily: "'Gohdtail', 'Gloock', Georgia, serif",
                    fontSize: "1.3em",
                    lineHeight: "1.2",
                    color: "#FFFFFF",
                  }}
                >
                  Dining, hospitality &amp; everyday convenience
                </span>
              </span>
              <svg
                aria-hidden="true"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#BB9A58"
                strokeWidth="2"
                strokeLinecap="round"
                style={{ flex: "0 0 24px" }}
              >
                <path d="M5 12h14" />
                <path className="plus-v" d="M12 5v14" />
              </svg>
            </summary>
            <div style={{ padding: "0 0 22px" }}>
              <ul
                style={{
                  listStyle: "none",
                  margin: "0",
                  padding: "0",
                  display: "grid",
                  gridTemplateColumns:
                    "repeat(auto-fit, minmax(min(320px, 100%), 1fr))",
                  columnGap: "28px",
                }}
              >
                <li
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "12px",
                    padding: "12px 0",
                    borderBottom: "1px solid rgba(187, 154, 88, 0.25)",
                    fontSize: "0.9em",
                    lineHeight: "1.4",
                    color: "#FFFFFF",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#BB9A58"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flex: "0 0 16px", marginTop: "3px" }}
                  >
                    <path d="M5 19c0-8.3 5.7-14 14-14 0 8.3-5.7 14-14 14z" />
                    <path d="M5 19l8-8" />
                  </svg>
                  <span>
                    Community dining restaurant; nutrition care; bar lounge
                  </span>
                </li>
                <li
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "12px",
                    padding: "12px 0",
                    borderBottom: "1px solid rgba(187, 154, 88, 0.25)",
                    fontSize: "0.9em",
                    lineHeight: "1.4",
                    color: "#FFFFFF",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#BB9A58"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flex: "0 0 16px", marginTop: "3px" }}
                  >
                    <path d="M5 19c0-8.3 5.7-14 14-14 0 8.3-5.7 14-14 14z" />
                    <path d="M5 19l8-8" />
                  </svg>
                  <span>
                    Guest rooms and suite rooms (36 guest rooms stated in
                    project highlights)
                  </span>
                </li>
                <li
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "12px",
                    padding: "12px 0",
                    borderBottom: "1px solid rgba(187, 154, 88, 0.25)",
                    fontSize: "0.9em",
                    lineHeight: "1.4",
                    color: "#FFFFFF",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#BB9A58"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flex: "0 0 16px", marginTop: "3px" }}
                  >
                    <path d="M5 19c0-8.3 5.7-14 14-14 0 8.3-5.7 14-14 14z" />
                    <path d="M5 19l8-8" />
                  </svg>
                  <span>Concierge services and bill-payment assistance</span>
                </li>
                <li
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "12px",
                    padding: "12px 0",
                    borderBottom: "1px solid rgba(187, 154, 88, 0.25)",
                    fontSize: "0.9em",
                    lineHeight: "1.4",
                    color: "#FFFFFF",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#BB9A58"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flex: "0 0 16px", marginTop: "3px" }}
                  >
                    <path d="M5 19c0-8.3 5.7-14 14-14 0 8.3-5.7 14-14 14z" />
                    <path d="M5 19l8-8" />
                  </svg>
                  <span>Mini mart; ladies’ and gents’ salons</span>
                </li>
                <li
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "12px",
                    padding: "12px 0",
                    borderBottom: "1px solid rgba(187, 154, 88, 0.25)",
                    fontSize: "0.9em",
                    lineHeight: "1.4",
                    color: "#FFFFFF",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#BB9A58"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flex: "0 0 16px", marginTop: "3px" }}
                  >
                    <path d="M5 19c0-8.3 5.7-14 14-14 0 8.3-5.7 14-14 14z" />
                    <path d="M5 19l8-8" />
                  </svg>
                  <span>
                    Delivery facility; in-house plumber and electrician
                  </span>
                </li>
                <li
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "12px",
                    padding: "12px 0",
                    borderBottom: "1px solid rgba(187, 154, 88, 0.25)",
                    fontSize: "0.9em",
                    lineHeight: "1.4",
                    color: "#FFFFFF",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#BB9A58"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flex: "0 0 16px", marginTop: "3px" }}
                  >
                    <path d="M5 19c0-8.3 5.7-14 14-14 0 8.3-5.7 14-14 14z" />
                    <path d="M5 19l8-8" />
                  </svg>
                  <span>
                    Sanitation and garbage disposal; well-lit streets and common
                    areas
                  </span>
                </li>
                <li
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "12px",
                    padding: "12px 0",
                    borderBottom: "1px solid rgba(187, 154, 88, 0.25)",
                    fontSize: "0.9em",
                    lineHeight: "1.4",
                    color: "#FFFFFF",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#BB9A58"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flex: "0 0 16px", marginTop: "3px" }}
                  >
                    <path d="M5 19c0-8.3 5.7-14 14-14 0 8.3-5.7 14-14 14z" />
                    <path d="M5 19l8-8" />
                  </svg>
                  <span>
                    Parking zones around the estate; 24/7 power backup
                  </span>
                </li>
              </ul>
            </div>
          </details>
          <details
            style={{ borderBottom: "1px solid rgba(187, 154, 88, 0.3)" }}
          >
            <summary
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "16px",
                minHeight: "68px",
                padding: "14px 0",
              }}
            >
              <span
                style={{ display: "flex", alignItems: "baseline", gap: "14px" }}
              >
                <span
                  style={{
                    fontFamily: "'Gohdtail', 'Gloock', Georgia, serif",
                    fontSize: "1em",
                    color: "#CDB27A",
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  06
                </span>
                <span
                  style={{
                    fontFamily: "'Gohdtail', 'Gloock', Georgia, serif",
                    fontSize: "1.3em",
                    lineHeight: "1.2",
                    color: "#FFFFFF",
                  }}
                >
                  Safety, support &amp; age-friendly residences
                </span>
              </span>
              <svg
                aria-hidden="true"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#BB9A58"
                strokeWidth="2"
                strokeLinecap="round"
                style={{ flex: "0 0 24px" }}
              >
                <path d="M5 12h14" />
                <path className="plus-v" d="M12 5v14" />
              </svg>
            </summary>
            <div style={{ padding: "0 0 22px" }}>
              <ul
                style={{
                  listStyle: "none",
                  margin: "0",
                  padding: "0",
                  display: "grid",
                  gridTemplateColumns:
                    "repeat(auto-fit, minmax(min(320px, 100%), 1fr))",
                  columnGap: "28px",
                }}
              >
                <li
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "12px",
                    padding: "12px 0",
                    borderBottom: "1px solid rgba(187, 154, 88, 0.25)",
                    fontSize: "0.9em",
                    lineHeight: "1.4",
                    color: "#FFFFFF",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#BB9A58"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flex: "0 0 16px", marginTop: "3px" }}
                  >
                    <path d="M5 19c0-8.3 5.7-14 14-14 0 8.3-5.7 14-14 14z" />
                    <path d="M5 19l8-8" />
                  </svg>
                  <span>
                    Gated entry, 24/7 security guards and CCTV monitoring
                  </span>
                </li>
                <li
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "12px",
                    padding: "12px 0",
                    borderBottom: "1px solid rgba(187, 154, 88, 0.25)",
                    fontSize: "0.9em",
                    lineHeight: "1.4",
                    color: "#FFFFFF",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#BB9A58"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flex: "0 0 16px", marginTop: "3px" }}
                  >
                    <path d="M5 19c0-8.3 5.7-14 14-14 0 8.3-5.7 14-14 14z" />
                    <path d="M5 19l8-8" />
                  </svg>
                  <span>
                    Control room to monitor the emergency-response system
                  </span>
                </li>
                <li
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "12px",
                    padding: "12px 0",
                    borderBottom: "1px solid rgba(187, 154, 88, 0.25)",
                    fontSize: "0.9em",
                    lineHeight: "1.4",
                    color: "#FFFFFF",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#BB9A58"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flex: "0 0 16px", marginTop: "3px" }}
                  >
                    <path d="M5 19c0-8.3 5.7-14 14-14 0 8.3-5.7 14-14 14z" />
                    <path d="M5 19l8-8" />
                  </svg>
                  <span>
                    24/7 on-site ambulance; doctor on call; in-home panic
                    buttons
                  </span>
                </li>
                <li
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "12px",
                    padding: "12px 0",
                    borderBottom: "1px solid rgba(187, 154, 88, 0.25)",
                    fontSize: "0.9em",
                    lineHeight: "1.4",
                    color: "#FFFFFF",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#BB9A58"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flex: "0 0 16px", marginTop: "3px" }}
                  >
                    <path d="M5 19c0-8.3 5.7-14 14-14 0 8.3-5.7 14-14 14z" />
                    <path d="M5 19l8-8" />
                  </svg>
                  <span>
                    Lift with automatic-rescue device in case of power failure
                  </span>
                </li>
                <li
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "12px",
                    padding: "12px 0",
                    borderBottom: "1px solid rgba(187, 154, 88, 0.25)",
                    fontSize: "0.9em",
                    lineHeight: "1.4",
                    color: "#FFFFFF",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#BB9A58"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flex: "0 0 16px", marginTop: "3px" }}
                  >
                    <path d="M5 19c0-8.3 5.7-14 14-14 0 8.3-5.7 14-14 14z" />
                    <path d="M5 19l8-8" />
                  </svg>
                  <span>
                    Wheelchair-friendly community planning; lift-lobby seating
                  </span>
                </li>
                <li
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "12px",
                    padding: "12px 0",
                    borderBottom: "1px solid rgba(187, 154, 88, 0.25)",
                    fontSize: "0.9em",
                    lineHeight: "1.4",
                    color: "#FFFFFF",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#BB9A58"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flex: "0 0 16px", marginTop: "3px" }}
                  >
                    <path d="M5 19c0-8.3 5.7-14 14-14 0 8.3-5.7 14-14 14z" />
                    <path d="M5 19l8-8" />
                  </svg>
                  <span>Skid-resistant tiles; grab rails for support</span>
                </li>
                <li
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "12px",
                    padding: "12px 0",
                    borderBottom: "1px solid rgba(187, 154, 88, 0.25)",
                    fontSize: "0.9em",
                    lineHeight: "1.4",
                    color: "#FFFFFF",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#BB9A58"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flex: "0 0 16px", marginTop: "3px" }}
                  >
                    <path d="M5 19c0-8.3 5.7-14 14-14 0 8.3-5.7 14-14 14z" />
                    <path d="M5 19l8-8" />
                  </svg>
                  <span>Modular kitchen with chimney and hob; wardrobes</span>
                </li>
                <li
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "12px",
                    padding: "12px 0",
                    borderBottom: "1px solid rgba(187, 154, 88, 0.25)",
                    fontSize: "0.9em",
                    lineHeight: "1.4",
                    color: "#FFFFFF",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#BB9A58"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flex: "0 0 16px", marginTop: "3px" }}
                  >
                    <path d="M5 19c0-8.3 5.7-14 14-14 0 8.3-5.7 14-14 14z" />
                    <path d="M5 19l8-8" />
                  </svg>
                  <span>
                    Attendant/study room (subject to individual layout)
                  </span>
                </li>
              </ul>
            </div>
          </details>
          <details
            style={{ borderBottom: "1px solid rgba(187, 154, 88, 0.3)" }}
          >
            <summary
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "16px",
                minHeight: "68px",
                padding: "14px 0",
              }}
            >
              <span
                style={{ display: "flex", alignItems: "baseline", gap: "14px" }}
              >
                <span
                  style={{
                    fontFamily: "'Gohdtail', 'Gloock', Georgia, serif",
                    fontSize: "1em",
                    color: "#CDB27A",
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  07
                </span>
                <span
                  style={{
                    fontFamily: "'Gohdtail', 'Gloock', Georgia, serif",
                    fontSize: "1.3em",
                    lineHeight: "1.2",
                    color: "#FFFFFF",
                  }}
                >
                  Green infrastructure
                </span>
              </span>
              <svg
                aria-hidden="true"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#BB9A58"
                strokeWidth="2"
                strokeLinecap="round"
                style={{ flex: "0 0 24px" }}
              >
                <path d="M5 12h14" />
                <path className="plus-v" d="M12 5v14" />
              </svg>
            </summary>
            <div style={{ padding: "0 0 22px" }}>
              <ul
                style={{
                  listStyle: "none",
                  margin: "0",
                  padding: "0",
                  display: "grid",
                  gridTemplateColumns:
                    "repeat(auto-fit, minmax(min(320px, 100%), 1fr))",
                  columnGap: "28px",
                }}
              >
                <li
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "12px",
                    padding: "12px 0",
                    borderBottom: "1px solid rgba(187, 154, 88, 0.25)",
                    fontSize: "0.9em",
                    lineHeight: "1.4",
                    color: "#FFFFFF",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#BB9A58"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flex: "0 0 16px", marginTop: "3px" }}
                  >
                    <path d="M5 19c0-8.3 5.7-14 14-14 0 8.3-5.7 14-14 14z" />
                    <path d="M5 19l8-8" />
                  </svg>
                  <span>Water-harvesting system</span>
                </li>
                <li
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "12px",
                    padding: "12px 0",
                    borderBottom: "1px solid rgba(187, 154, 88, 0.25)",
                    fontSize: "0.9em",
                    lineHeight: "1.4",
                    color: "#FFFFFF",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#BB9A58"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flex: "0 0 16px", marginTop: "3px" }}
                  >
                    <path d="M5 19c0-8.3 5.7-14 14-14 0 8.3-5.7 14-14 14z" />
                    <path d="M5 19l8-8" />
                  </svg>
                  <span>Sewage-treatment plant (STP)</span>
                </li>
                <li
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "12px",
                    padding: "12px 0",
                    borderBottom: "1px solid rgba(187, 154, 88, 0.25)",
                    fontSize: "0.9em",
                    lineHeight: "1.4",
                    color: "#FFFFFF",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#BB9A58"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flex: "0 0 16px", marginTop: "3px" }}
                  >
                    <path d="M5 19c0-8.3 5.7-14 14-14 0 8.3-5.7 14-14 14z" />
                    <path d="M5 19l8-8" />
                  </svg>
                  <span>Rooftop solar panels</span>
                </li>
              </ul>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
