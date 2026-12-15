export const metadata = {
  title: "Careers | SVAVASS",
  description: "Careers at SVAVASS by DFPL Group.",
};

// Placeholder page: replace the copy and add open roles when available.
export default function CareersPage() {
  return (
    <main className="page careers-page">
      <div className="wrap">
        <a href="/" aria-label="SVAVASS home">
          <img
            src="/assets/logo-svavass.png"
            alt="SVAVASS, an estate for wellbeing and senior living"
            style={{ height: 64, width: "auto" }}
          />
        </a>
        <p className="careers-eyebrow">Careers</p>
        <h1>Work With Us</h1>
        <p>
          Open roles at SVAVASS will be listed here. To share your profile in
          the meantime, write to us through the enquiry form.
        </p>
        <a className="btn-gold header-cta" href="/#contact">
          Contact Us
        </a>
      </div>
    </main>
  );
}
