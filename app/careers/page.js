export const metadata = {
  title: "Careers | SVAVASS",
  description: "Careers at SVAVASS by DFPL Group.",
};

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
        <h1>Build a Meaningful Career with Us</h1>
        <p>
          At SVAVASS, meaningful experiences begin with people who share a
          common purpose. If you are passionate about wellbeing, hospitality
          and creating enriching living experiences, we would love to hear
          from you.
        </p>
        <a className="btn-gold header-cta" href="/#contact">
          Get in Touch
        </a>
      </div>
    </main>
  );
}
