import EnquiryForm from "../subpage/EnquiryForm";

export default function Contact() {
  return (
    <section
      id="contact"
      className="pattern-cream"
      style={{ background: "#FFFFFF", padding: "clamp(72px, 8vw, 120px) 0" }}
    >
      <div className="wrap g" style={{ alignItems: "start" }}>
        <div style={{ gridColumn: "1 / span 5" }}>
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
            Enquire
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
            Tell Us What You’d Like to Know.
          </h2>
          <p
            style={{
              margin: "18px 0 0",
              maxWidth: "38em",
              fontSize: "1em",
              color: "#3C4A45",
            }}
          >
            From residences and amenities to floor plans and visiting details,
            our team is here to help you explore SVAVASS.
          </p>
          <p
            style={{
              margin: "28px 0 6px",
              fontSize: "0.72em",
              fontWeight: "700",
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "#7A6232",
            }}
          >
            DFPL Group Enquiries
          </p>
          <p style={{ margin: "0", fontSize: "1em", color: "#3C4A45" }}>
            <a href="tel:+911141982300" style={{ color: "inherit" }}>+91 11 41982300</a>
            {" | "}
            <a href="mailto:contact@dfplgroup.com" style={{ color: "inherit" }}>contact@dfplgroup.com</a>
          </p>
        </div>
        <div style={{ gridColumn: "7 / span 6" }}>
          <EnquiryForm />
        </div>
      </div>
    </section>
  );
}
