import Link from "next/link";
import { sx } from "@/lib/sx";

export default function Gallery({ v: { galItems } }) {
  return (
    <section id="gallery" aria-labelledby="gallery-title">
      <div className="wrap">
        <div>
          <p className="hs-eyebrow">The Gallery</p>
          <h2 id="gallery-title">A Closer Look at Life Here</h2>
        </div>
        <div
          id="gallery-panel"
        >
          <div className="gal-grid gal-row">
            {galItems.slice(0, 4).map(({ img, alt, imgStyle, cat }, index) => (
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
      </div>
    </section>
  );
}
