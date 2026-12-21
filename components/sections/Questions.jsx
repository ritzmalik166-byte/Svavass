const FAQS = [
  ["What is SVAVASS?", "SVAVASS is a planned estate for wellbeing and senior living near Bareilly, bringing together private residences, shared lifestyle spaces and wellness-focused amenities."],
  ["Where is SVAVASS located?", "The RERA-registered project is located at Khasra Nos. 1263, 1264, 1266, 1267 and 1268, Village Meuri Khurd Kalan, Bisalpur Road, Bareilly, Uttar Pradesh."],
  ["What homes are planned?", "SVAVASS is planned with 1, 2 and 3 BHK residences across three G+4 residential towers."],
  ["What wellness and medical-support facilities are planned?", "The proposed offering includes wellness and fitness spaces, physiotherapy and health counselling, an infirmary, doctor-on-call arrangements and a 24/7 on-site ambulance."],
  ["Can family and friends visit?", "The planned estate includes guest accommodation and gathering spaces. Please contact the team to discuss family visits and applicable arrangements."],
  ["How can I request floor plans and pricing?", "Use the \u201cRequest Floor Plans & Pricing\u201d enquiry option. The team will contact you with the available approved residence information."],
  ["What are the RERA registration and completion details?", "The registered project name is Senior Living, with RERA No. UPRERAPRJ151100/04/2026. The RERA-proposed completion date is 20 March 2028; this should not be represented as a confirmed possession date."],
];

export default function Questions() {
  return (
    <section
      id="questions"
      className="pattern light"
      style={{
        backgroundColor: "#194339",
        color: "#FFFFFF",
        padding: "clamp(72px, 8vw, 120px) 0",
      }}
    >
      <div className="wrap g" style={{ alignItems: "start" }}>
        <div style={{ gridColumn: "1 / span 4" }}>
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
            FAQs
          </p>
          <h2
            className="reveal"
            style={{
              margin: "18px 0 0",
              fontFamily: "var(--font-heading), Georgia, serif",
              fontWeight: "400",
              fontSize: "clamp(2em, 3.2vw, 3em)",
              lineHeight: "1.1",
              color: "#FFFFFF",
            }}
          >
            Good Questions. Thoughtful Answers.
          </h2>
          <p
            style={{
              margin: "20px 0 0",
              maxWidth: "38em",
              fontSize: "1em",
              color: "#D6E2DE",
            }}
          >
            Here are a few useful things to know as you get to know SVAVASS.
          </p>
        </div>
        <div
          style={{ gridColumn: "6 / span 7", borderTop: "2px solid #BB9A58" }}
        >
          {FAQS.map(([q, a], i) => (
            <details
              key={q}
              open={i === 0}
              style={{ borderBottom: "1px solid rgba(187, 154, 88, 0.3)" }}
            >
              <summary
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "20px",
                  minHeight: "68px",
                  padding: "14px 0",
                  fontSize: "1.05em",
                  fontWeight: "700",
                }}
              >
                {q}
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
              <p
                style={{
                  margin: "0 0 22px",
                  maxWidth: "36em",
                  fontSize: "0.96em",
                  color: "#D6E2DE",
                }}
              >
                {a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
