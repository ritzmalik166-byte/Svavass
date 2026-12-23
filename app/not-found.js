import SubPageShell, { Eyebrow } from "@/components/subpage/SubPageShell";

export const metadata = {
  title: "Page Not Found | SVAVASS",
  description: "The page you are looking for could not be found.",
};

export default function NotFound() {
  return (
    <SubPageShell>
      <section className="sp-photo-hero has-overlay nf-hero" aria-labelledby="nf-title">
        <div className="sp-hero-bg" aria-hidden="true">
          <img src="/assets/pages/hero-couple-garden.jpg" alt="" />
        </div>
        <div className="sp-wrap">
          <p className="nf-code" aria-hidden="true">404</p>
          <Eyebrow light center>Page not found</Eyebrow>
          <h1 id="nf-title" className="sp-h1">
            This Path Leads Nowhere
          </h1>
          <p className="sp-lead">
            The page you are looking for may have moved or no longer exists.
            Let us take you back to the gardens.
          </p>
          <div className="sp-btns">
            <a className="sp-btn is-gold btn-gold" href="/">
              Back to Home
              <img src="/assets/pages/arrow-green.svg" alt="" width="20" height="20" />
            </a>
            <a className="sp-btn is-line-light" href="/contact">
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </SubPageShell>
  );
}
