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
                src="/assets/pages/careers-team.jpg"
                alt="Paper-art illustration of the SVAVASS care and hospitality team in the estate gardens"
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

      <section id="apply" className="sp-sec cr-pat-cream" aria-label="Enquiry form">
        <div className="sp-wrap cr-apply">
          <div>
            <p className="sp-lead">
              Share a few details about the home you have in mind and our team
              will get in touch with plans, pricing and visit options.
            </p>
            <div className="cr-art is-small">
              <span className="cr-paper is-white" aria-hidden="true" />
              <div className="sp-ph cr-arch">
                <img
                  src="/assets/pages/living-room.jpg"
                  alt="A bright living room with glass doors open to a private garden"
                />
              </div>
            </div>
          </div>
          <CareersForm />
        </div>
      </section>
    </SubPageShell>
  );
}
