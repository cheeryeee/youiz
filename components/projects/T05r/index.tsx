import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from "remotion";

interface T05rProps {
  labels?: string[];
}

export const T05r: React.FC<T05rProps> = ({
  labels = ["片段 A", "片段 B", "片段 C"],
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const toFrame = (s: number) => Math.round(s * fps);
  const segmentDuration = 13 / labels.length;
  const activeIndex = Math.min(Math.floor(frame / toFrame(segmentDuration)), labels.length - 1);

  return (
    <AbsoluteFill style={{ background: "#111827", justifyContent: "center", alignItems: "center" }}>
      <div style={{ width: 720, aspectRatio: "16/9", background: "#1F2937", borderRadius: 12, border: "2px solid #F97316", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
        <div style={{ color: "#F9FAFB", fontSize: 32, fontWeight: 700 }}>{labels[activeIndex]}</div>
        <div style={{ position: "absolute", bottom: 16, right: 16, background: "#F97316", color: "#fff", padding: "4px 12px", borderRadius: 6, fontSize: 14, fontWeight: 600 }}>
          {activeIndex + 1} / {labels.length}
        </div>
      </div>
      <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
        {labels.map((l, i) => (
          <div key={i} style={{ padding: "8px 20px", borderRadius: 8, background: i === activeIndex ? "#F97316" : "#374151", color: "#fff", fontSize: 14, fontWeight: 600 }}>{l}</div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

export default T05r;
