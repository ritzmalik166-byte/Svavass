import EnquiryForm from "../subpage/EnquiryForm";

export default function Contact() {
  return (
    <section
      id="contact"
      className="pattern-cream"
      style={{ background: "#FFFFFF", padding: "clamp(72px, 7vw, 96px) 0" }}
    >
      <div className="wrap">
        <div className="enq-card">
          <div className="enq-intro">
            <div>
              <p className="hs-eyebrow" style={{ color: "#CDB27A" }}>
                Enquire
              </p>
              <h2 className="reveal hs-title" style={{ color: "#FFFFFF" }}>
                Tell Us What You’d Like to Know.
              </h2>
              <p style={{ margin: "16px 0 0", fontSize: "1em", lineHeight: 1.6, color: "#D6E2DE" }}>
                From residences and amenities to floor plans and visiting
                details, our team is here to help you explore SVAVASS.
              </p>
            </div>
            <div className="enq-contact">
              <p className="hs-eyebrow" style={{ color: "#CDB27A", marginBottom: "10px" }}>
                DFPL Group Enquiries
              </p>
              <p>
                <span className="enq-dot" aria-hidden="true" />
                <a href="tel:+911141982300">+91 11 41982300</a>
              </p>
              <p>
                <span className="enq-dot" aria-hidden="true" />
                <a href="mailto:contact@dfplgroup.com">contact@dfplgroup.com</a>
              </p>
            </div>
          </div>
          <div className="enq-form">
            <EnquiryForm />
          </div>
        </div>
      </div>
    </section>
  );
}
