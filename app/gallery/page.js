import SubPageShell, { Crumb, Eyebrow } from "@/components/subpage/SubPageShell";
import GalleryAlbums from "@/components/subpage/GalleryAlbums";

export const metadata = {
  title: "Gallery | SVAVASS",
  description:
    "Visuals of SVAVASS near Bareilly: the estate, homes, clubhouse, wellness spaces, gardens and gathering spaces.",
};

export default function GalleryPage() {
  return (
    <SubPageShell>
      <section id="top" className="sp-photo-hero is-tall" aria-labelledby="gl-title">
        <div className="sp-hero-bg" aria-hidden="true">
          <img src="/assets/pages/lotus-cabanas.jpg" alt="" />
        </div>
        <div className="sp-wrap">
          <Crumb label="Gallery" />
          <Eyebrow light>The gallery</Eyebrow>
          <h1 id="gl-title" className="sp-h1 is-xl">
            A Closer Look at Life Here
          </h1>
          <p className="sp-lead">
            Explore the homes, gardens and shared spaces envisioned at SVAVASS,
            one visual at a time.
          </p>
        </div>
      </section>

      <section className="sp-pat-light" aria-label="Visual albums" style={{ padding: "72px 0 110px" }}>
        <div className="sp-wrap">
          <GalleryAlbums />
        </div>
      </section>

      <section className="sp-sec sp-pat-cream" aria-labelledby="gl-visit">
        <div className="sp-wrap sp-split sp-cta">
          <div>
            <Eyebrow>Private visits</Eyebrow>
            <h2 id="gl-visit" className="sp-h2 is-lg">
              Like What You See? See It in Person
            </h2>
            <p className="sp-lead">
              Explore the vision behind SVAVASS, discover the planned spaces and
              arrange a private conversation with our team.
            </p>
            <div className="sp-btns">
              <a className="sp-btn is-gold btn-gold" href="/contact#visit">
                Plan a Private Visit
              </a>
            </div>
          </div>
          <div className="sp-ph sp-arch">
            <img src="/assets/pages/amphitheatre.jpg" alt="Residents enjoying a sitar and tabla performance at the amphitheatre" />
          </div>
        </div>
      </section>

      <p className="sp-wrap gl-disclaimer">
        Photographs and visuals are representative and for illustration only.
        Plans, areas, proposed amenities and visuals are subject to applicable
        approvals and final specifications.
      </p>
    </SubPageShell>
  );
}
