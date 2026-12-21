import ImageNote from "@/components/ImageNote";
import Link from "next/link";
import { sx } from "@/lib/sx";

export default function Gallery({ v: { galFilters, galItems } }) {
  const active = galFilters.findIndex((tab) => tab.selected);

  function navigateTabs(event) {
    const count = galFilters.length;
    const next = {
      ArrowLeft: (active + count - 1) % count,
      ArrowRight: (active + 1) % count,
      Home: 0,
      End: count - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    event.currentTarget.children[next].focus();
    galFilters[next].go();
  }

  return (
    <section id="gallery" aria-labelledby="gallery-title">
      <div className="wrap">
        <div>
          <p className="hs-eyebrow">The Gallery</p>
          <h2 id="gallery-title">A Closer Look at Life Here</h2>
        </div>
        <div
          className="gal-tabs"
          role="tablist"
          aria-label="Gallery categories"
          onKeyDown={navigateTabs}
        >
          {galFilters.map(({ name, selected, go }, index) => (
            <button
              key={name}
              type="button"
              role="tab"
              id={`gallery-tab-${index}`}
              aria-selected={selected}
              aria-controls="gallery-panel"
              tabIndex={selected ? 0 : -1}
              onClick={go}
            >
              {name}
            </button>
          ))}
        </div>
        <div
          id="gallery-panel"
          role="tabpanel"
          aria-labelledby={`gallery-tab-${active}`}
          tabIndex={0}
        >
          <div className="gal-grid" key={active}>
            {galItems.map(({ img, alt, imgStyle, cat }, index) => (
              <figure key={img} style={{ "--card-index": index }}>
                <div className="zoom">
                  <img src={img} alt={alt} style={sx(imgStyle)} loading="lazy" />
                </div>
                <figcaption>{cat}</figcaption>
              </figure>
            ))}
          </div>
        </div>
        <div style={{ marginTop: "48px", textAlign: "center" }}>
          <Link
            className="btn-gold"
            href="/gallery"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              minHeight: "45px",
              padding: "0 21px",
              background: "#BB9A58",
              color: "#231F20",
              fontSize: "0.87em",
              fontWeight: "700",
              textDecoration: "none",
              borderRadius: "999px",
            }}
          >
            Explore the Gallery
          </Link>
        </div>
        <ImageNote kind="both" light style={{ textAlign: "center", marginTop: "24px" }} />
      </div>
    </section>
  );
}
