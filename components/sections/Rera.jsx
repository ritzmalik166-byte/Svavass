export const RERA_URL =
  "https://www.up-rera.in/Projectsummary?IRSAHEB=D6PY3lyims8%3D&NPJ6RAme=EusSIsJ3LWlYWJ0PurBGfw%3D%3D&PaURJEMAN4=ZL9MNERkNdahd4b2pG%2FFpiFivl1nFcOC&UI0aPA1ISD=JwgseQAawlE%3D&hfFlag=l6PcCWcVUkHesJ6Vd+wf+Q%3D%3D";

const RERA_FACTS = [
  ["Registered project", "Senior Living"],
  ["RERA No.", "UPRERAPRJ151100/04/2026"],
  ["Registered promoter", "CIPL Services Private Limited"],
  ["RERA proposed completion", "20 March 2028"],
];

export default function Rera() {
  return (
    <section
      id="rera"
      aria-label="RERA and project disclosure"
      style={{
        background: "#F7F2E8",
        padding: "40px 0 41.6px",
        borderTop: "1px solid #E8E0CF",
        borderBottom: "1px solid #E8E0CF",
      }}
    >
      <div
        className="wrap"
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "18px 40px",
        }}
      >
        <p
          style={{
            margin: "0",
            fontFamily: "var(--font-heading), Georgia, serif",
            fontSize: "23.5px",
            lineHeight: "41px",
          }}
        >
          RERA &amp; Project Disclosure
        </p>
        {/* QR code from the approved RERA Form C goes beside this list once supplied by the client. */}
        <dl
          style={{
            margin: "0",
            display: "flex",
            flexWrap: "wrap",
            gap: "10px 76px",
          }}
        >
          {RERA_FACTS.map(([label, value]) => (
            <div key={label}>
              <dt
                style={{
                  fontSize: "12.5px",
                  fontWeight: "700",
                  letterSpacing: "1.86px",
                  textTransform: "uppercase",
                  color: "#7A6232",
                }}
              >
                {label}
              </dt>
              <dd style={{ margin: "3px 0 0", fontWeight: "700", fontSize: "17.5px", lineHeight: "30.4px" }}>{value}</dd>
            </div>
          ))}
        </dl>
        <a
          className="btn-line"
          href={RERA_URL}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "15.7px",
            minHeight: "52px",
            padding: "0 28px",
            border: "2px solid #194339",
            color: "#194339",
            fontSize: "16.5px",
            fontWeight: "700",
            textDecoration: "none",
            borderRadius: "999px",
          }}
        >
          View RERA Registration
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
    </section>
  );
}
