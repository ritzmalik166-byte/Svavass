import SubPageShell, { Arrow, Crumb, Eyebrow } from "@/components/subpage/SubPageShell";
import GalleryAlbums from "@/components/subpage/GalleryAlbums";

export const metadata = {
  title: "Gallery | SVAVASS",
  description:
    "Photos of SVAVASS near Bareilly: the estate, homes, clubhouse, wellness spaces, gardens and gathering spaces.",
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
            Walk through the estate, the homes and the spaces in between, one
            picture at a time.
          </p>
        </div>
      </section>

      <section className="sp-pat-light" aria-label="Photo albums" style={{ padding: "72px 0 110px" }}>
        <div className="sp-wrap">
          <GalleryAlbums />
        </div>
      </section>

      <section className="sp-sec sp-pat-dark" aria-labelledby="gl-video">
        <div className="sp-wrap">
          <div className="sp-split gl-video-head">
            <div>
              <Eyebrow light>Videos and virtual tour</Eyebrow>
              <h2 id="gl-video" className="sp-h2">
                See It in Motion
              </h2>
            </div>
            <p className="sp-lead">
              Short films and a virtual walkthrough of the estate will be added
              here soon.
            </p>
          </div>
          <div className="gl-poster">
            <div className="gl-poster-bg" aria-hidden="true">
              <img src="/assets/pages/clubhouse-pool.jpg" alt="" />
            </div>
            <img className="logo" src="/assets/pages/play.svg" alt="" width="88" height="88" />
            <p>[Walkthrough video and 360-degree tour to be supplied by DFPL Group]</p>
          </div>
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
              Photographs only tell part of the story. Walk the estate and
              picture a day that feels entirely yours.
            </p>
            <div className="sp-btns">
              <a className="sp-btn is-gold btn-gold" href="/contact#visit">
                Plan a Private Visit
              </a>
              <a className="sp-btn is-line btn-line" href="/contact#enquire">
                Request a Call Back <Arrow />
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
