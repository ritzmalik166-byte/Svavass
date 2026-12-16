// Image disclaimers. Final wording pending legal approval.
export const RENDER_NOTE = "Artist’s impression. Subject to change as per approved plans.";
export const LIFESTYLE_NOTE = "Representational image for illustrative purposes only.";

export default function ImageNote({ kind = "lifestyle", light = false, style }) {
  return (
    <p
      className="img-note"
      style={{
        margin: "12px 0 0",
        fontSize: "0.72em",
        lineHeight: "1.4",
        color: light ? "rgba(255, 255, 255, 0.72)" : "#56625E",
        ...style,
      }}
    >
      {kind === "render" ? RENDER_NOTE : kind === "both" ? `${RENDER_NOTE} ${LIFESTYLE_NOTE}` : LIFESTYLE_NOTE}
    </p>
  );
}
