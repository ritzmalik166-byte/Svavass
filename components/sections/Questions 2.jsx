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
              fontFamily: "'Gohdtail', 'Gloock', Georgia, serif",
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
          <details
            open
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
              What is SVAVASS?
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
              SVAVASS by DFPL Group is a planned independent senior living
              community near Bareilly, bringing together private residences,
              green spaces, recreation, wellness and everyday support within a
              larger estate setting.
            </p>
          </details>
          <details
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
              Where is SVAVASS located?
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
              SVAVASS is planned in the Bareilly region of Uttar Pradesh, within
              a larger 20-acre estate setting.
            </p>
          </details>
          <details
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
              What homes are planned?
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
              The residential community is planned with 100 homes across three
              low-rise, ground-plus-four-floor towers: 40 one-bedroom homes, 40
              two-bedroom homes and 20 three-bedroom homes.
            </p>
          </details>
          <details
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
              What is the size of the residences?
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
              The current project information gives an approximate overall
              unit-size range of 1,000–3,000 sq. ft. Configuration-wise areas
              and approved floor plans will be shared after confirmation.
            </p>
          </details>
          <details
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
              Is SVAVASS part of a larger estate?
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
              Yes. The planned 3.6-acre residential community is situated within
              a larger 20-acre estate setting, with approximately 12 acres
              identified for landscaping in the current project details.
            </p>
          </details>
          <details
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
              What can I do at the clubhouse?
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
              The proposed 68,700 sq. ft. clubhouse brings together spaces for
              wellness, swimming, indoor games, fitness, reading, music, art,
              dining, celebrations and guest accommodation.
            </p>
          </details>
          <details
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
              Is medical or emergency support planned?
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
              The updated project list includes a 24/7 on-site ambulance,
              doctor-on-call arrangements, physiotherapy, health counselling,
              in-home panic buttons and an estate control room for
              emergency-response monitoring. The exact operating arrangements
              and service conditions should be verified with the project team.
            </p>
          </details>
          <details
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
              Can family and friends visit?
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
              The planned estate includes 36 guest rooms, a children’s play area
              and gathering spaces. Guest-stay access, booking rules and
              charges, if any, will be shared by the project team.
            </p>
          </details>
          <details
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
              What features support easier everyday movement?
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
              The current specifications list skid-resistant tiles, grab rails,
              wheelchair-friendly community planning and seating in lift
              lobbies, along with lift automatic-rescue devices.
            </p>
          </details>
          <details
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
              How do I get a floor plan, price list or arrange a visit?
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
              Use the enquiry form or contact DFPL Group through its verified
              sales details. The team can share approved floor plans,
              availability, pricing and visit arrangements when released.
            </p>
          </details>
          <details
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
              Who is SVAVASS designed for?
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
              SVAVASS is planned for seniors seeking independent living in a
              private residence with opportunities for wellness, recreation and
              companionship. Eligibility and occupancy terms will be shared by
              the project team.
            </p>
          </details>
          <details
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
              What is the starting price and payment plan?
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
              Please connect with the project team for the approved cost sheet
              and payment terms.
            </p>
          </details>
          <details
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
              When will the homes be ready for possession?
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
              The possession timeline will be shared once confirmed by DFPL
              Group.
            </p>
          </details>
          <details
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
              What are the RERA registration details?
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
              The applicable registration details will be provided following
              confirmation by the developer.
            </p>
          </details>
          <details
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
              Who is developing SVAVASS?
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
              SVAVASS is a development by DFPL Group.
            </p>
          </details>
        </div>
      </div>
    </section>
  );
}
