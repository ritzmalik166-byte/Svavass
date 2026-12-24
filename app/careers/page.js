import SubPageShell, { Crumb, Eyebrow } from "@/components/subpage/SubPageShell";
import CareersForm from "@/components/subpage/CareersForm";
import PlaceOnScroll from "@/components/subpage/PlaceOnScroll";

export const metadata = {
  title: "Careers | SVAVASS",
  description:
    "Careers at SVAVASS by DFPL Group: join a team passionate about wellbeing, hospitality and enriching living experiences.",
};

export default function CareersPage() {
  return (
    <SubPageShell>
      <PlaceOnScroll />
      <section id="top" className="sp-photo-hero has-overlay" aria-labelledby="cr-title">
        <div className="sp-hero-bg" aria-hidden="true">
          <img src="/assets/pages/clubhouse-pool.jpg" alt="" />
        </div>
        <div className="sp-wrap">
          <Crumb label="Careers" />
          <h1 id="cr-title" className="sp-h1">
            Build a Meaningful Career with Us
          </h1>
        </div>
      </section>

      <section className="sp-sec cr-pat-light" aria-labelledby="cr-intro">
        <div className="sp-wrap sp-split cr-intro">
          <div className="cr-art">
            <span className="cr-paper" aria-hidden="true" />
            <div className="sp-ph cr-arch">
              <img
                src="/assets/pages/careers-hero-gardens.jpg"
                alt="A SVAVASS team member serving tea to a resident in the garden gazebo while others practise yoga on the lawn and a couple walks by the lotus pond"
              />
            </div>
            <div className="cr-card">
              <p className="sp-eyebrow">Passionate about</p>
              <ul>
                <li>Wellbeing</li>
                <li>Hospitality</li>
                <li>Enriching living</li>
              </ul>
            </div>
          </div>
          <div className="cr-copy">
            <Eyebrow>Careers at SVAVASS</Eyebrow>
            <h2 id="cr-intro" className="cr-h2">
              At SVAVASS, meaningful experiences begin with people who share a
              common purpose.
            </h2>
            <span className="cr-rule" aria-hidden="true" />
            <p className="sp-lead">
              If you are passionate about wellbeing, hospitality and creating
              enriching living experiences, we would love to hear from you.
            </p>
            <a className="sp-btn is-gold btn-gold" href="#apply">
              Get in Touch
              <img src="/assets/pages/arrow-green.svg" alt="" width="20" height="20" />
            </a>
          </div>
        </div>
      </section>

      <section id="apply" className="sp-sec cr-pat-cream" aria-label="Apply to SVAVASS">
        <div className="sp-wrap cr-apply is-text">
          <div>
            <p className="sp-lead">
              Tell us a little about your experience and the kind of opportunity
              you are looking for. We would love to hear from you.
            </p>
            <p className="ct-legal cr-hr">
              Prefer email? Write to <a href="mailto:hr@dfplgroup.com">hr@dfplgroup.com</a>.
            </p>
          </div>
          <CareersForm />
        </div>
      </section>
    </SubPageShell>
  );
}
