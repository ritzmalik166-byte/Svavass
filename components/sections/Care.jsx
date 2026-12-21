import ImageNote from "@/components/ImageNote";
import WellnessSlider from "./WellnessSlider";

export default function Care({ v }) {
  return (
    <section
      id="care"
      className="pattern-cream"
      style={{ background: "#F7F2E8", padding: "clamp(72px, 8vw, 120px) 0" }}
    >
      <div className="wrap g">
        <div style={{ gridColumn: "1 / -1" }}>
          <p className="hs-eyebrow">Wellness &amp; care</p>
          <h2>Wellness That Fits Into Life. Not the Other Way Around</h2>
          <p className="care-intro">
            Whether it’s a little movement, a quiet moment or a day of complete
            rest, the choice remains personal. SVAVASS brings wellness spaces
            into everyday life while keeping useful care and emergency support
            within the planned estate offering.
          </p>
        </div>
        <div style={{ gridColumn: "1 / -1" }}>
          <WellnessSlider />
        </div>
        <ImageNote kind="lifestyle" style={{ gridColumn: "1 / -1", textAlign: "center" }} />
      </div>
    </section>
  );
}
