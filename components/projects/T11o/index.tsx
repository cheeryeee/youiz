import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";

interface T11oProps {
  gridItems?: string[];
}

export const T11o: React.FC<T11oProps> = ({
  gridItems = ["演示 A", "演示 B", "演示 C", "演示 D"],
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const toFrame = (s: number) => Math.round(s * fps);
  const segDur = 11 / gridItems.length;
  const activeIndex = Math.min(Math.floor(frame / toFrame(segDur)), gridItems.length - 1);

  return (
    <AbsoluteFill style={{ background: "#111827", justifyContent: "center", alignItems: "center" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, width: 700, height: 400 }}>
        {gridItems.map((item, i) => (
          <div key={i} style={{
            background: i === activeIndex ? "#1C1917" : "#1F2937",
            border: `2px solid ${i === activeIndex ? "#F97316" : "#374151"}`,
            borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: i === activeIndex ? "0 0 20px rgba(249,115,22,0.3)" : "none",
          }}>
            <span style={{ color: i === activeIndex ? "#F9FAFB" : "#6B7280", fontSize: 20, fontWeight: 600 }}>{item}</span>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

export default T11o;
