import ImageNote from "@/components/ImageNote";
import WellnessSlider from "./WellnessSlider";

export default function Care({ v }) {
  return (
    <section
      id="care"
      className="pattern-cream"
      style={{ background: "#F7F2E8", padding: "59px 0 65px" }}
    >
      <div className="wrap g">
        <div style={{ gridColumn: "1 / -1", maxWidth: "1076px", marginBottom: "49px" }}>
          <p className="hs-eyebrow">Wellness &amp; care</p>
          <h2 style={{ margin: "10px 0 19px", fontSize: "clamp(28px, 2.5vw, 36px)", lineHeight: "46px" }}>Wellness That Fits Into Life. Not the Other Way Around</h2>
          <p className="care-intro" style={{ margin: 0, fontSize: "16px", lineHeight: "24px", color: "#3C4A45" }}>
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
