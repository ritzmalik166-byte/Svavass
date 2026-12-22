import ImageNote from "@/components/ImageNote";

const pad = (n) => String(n).padStart(2, "0");

// Position of each slide relative to the active one: centre, right, left, or
// parked off-stage on either side.
const SLOT = { 0: "is-center", 1: "is-right", "-1": "is-left", 2: "is-out-r", "-2": "is-out-l" };

export default function Gardens({ v }) {
  const stops = v.gStops;
  const n = stops.length;
  const cur = Math.max(0, stops.findIndex((g) => g.pressed === "true"));
  const g = stops[cur];
  const prev = stops[(cur - 1 + n) % n];
  const next = stops[(cur + 1) % n];

  return (
    <section
      id="gardens"
      className="pattern-cream"
      style={{
        background: "#FFFFFF",
        padding: "clamp(72px, 8vw, 120px) 0",
        overflow: "hidden",
      }}
    >
      <div className="wrap g">
        <div style={{ gridColumn: "1 / span 7" }}>
          <p className="hs-eyebrow">The gardens</p>
          <h2 className="reveal hs-title" style={{ fontFamily: "var(--font-body), sans-serif", fontWeight: 600, fontSize: "clamp(28px, 2.5vw, 36px)", lineHeight: "46px", color: "#231F20", maxWidth: "530px" }}>Take the Longer Way Home</h2>
        </div>
        <p
          style={{
            gridColumn: "9 / span 4",
            alignSelf: "end",
            margin: "0",
            fontSize: "16.5px",
            lineHeight: "28.9px",
            color: "#56625E",
          }}
        >
          Green spaces, walking paths, gardens and places to pause outdoors.
          Make time for nature, movement or a quiet moment of your own.
        </p>

        <div style={{ gridColumn: "1 / -1" }}>
          <div className="gd-stage" aria-roledescription="carousel" aria-label="A walk through the gardens">
            {stops.map((s, i) => {
              let d = i - cur;
              if (d > n / 2) d -= n;
              if (d < -n / 2) d += n;
              const slot = SLOT[d] || (d > 0 ? "is-out-r" : "is-out-l");
              const side = slot === "is-left" || slot === "is-right";
              return (
                <div
                  key={s.name}
                  className={"gd-slide " + slot}
                  aria-hidden={d !== 0}
                  onClick={side ? s.go : undefined}
                  role={side ? "button" : undefined}
                  tabIndex={side ? 0 : undefined}
                  aria-label={side ? "Show " + s.name : undefined}
                  onKeyDown={side ? (e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), s.go()) : undefined}
                >
                  <img src={s.img} alt={d === 0 ? s.alt : ""} style={{ objectPosition: s.imgPos }} />
                  <span className="gd-name">{s.name}</span>
                </div>
              );
            })}
            <div className="gd-info" key={g.name}>
              <p className="gd-step">
                Stop {pad(cur + 1)} of {pad(n)}
              </p>
              <p className="gd-title">{g.name}</p>
              <p className="gd-line">{g.line}</p>
            </div>
          </div>
        </div>

        <div className="gd-controls" style={{ gridColumn: "1 / -1" }}>
          <div className="gd-play">
            <button type="button" className="gd-btn" aria-label={v.gPauseLabel} onClick={v.toggleG}>
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d={v.gPauseIcon} />
              </svg>
            </button>
            <span>
              {pad(cur + 1)} / {pad(n)}
            </span>
          </div>
          <div className="gd-route" role="group" aria-label="Choose a stop">
            <span className="gd-track" aria-hidden="true">
              <span style={{ width: `${(cur / (n - 1)) * 100}%` }} />
            </span>
            {stops.map((s, i) => (
              <button
                key={s.name}
                type="button"
                className={"gd-stop" + (i === cur ? " is-on" : "")}
                aria-pressed={i === cur}
                onClick={s.go}
              >
                <span className="gd-mark" aria-hidden="true" />
                <span className="gd-label">{s.name}</span>
              </button>
            ))}
          </div>
          <div className="gd-arrows">
            <button type="button" className="gd-btn" aria-label="Previous stop" onClick={prev.go}>
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M11.25 13.5L6.75 9l4.5-4.5" />
              </svg>
            </button>
            <button type="button" className="gd-btn is-next" aria-label="Next stop" onClick={next.go}>
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6.75 13.5L11.25 9 6.75 4.5" />
              </svg>
            </button>
          </div>
        </div>

        <p className="gd-along" style={{ gridColumn: "1 / -1" }}>
          <span>Along the way</span>
          Herbal Garden · Aromatic Garden · Reflexology Path · Outdoor Swings ·
          Golf Putting Green
        </p>
        <ImageNote kind="both" style={{ gridColumn: "1 / -1", textAlign: "center" }} />
      </div>
    </section>
  );
}
