import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from "remotion";

interface V109_05Props {
  points?: string[];
}

export const V109_05: React.FC<V109_05Props> = ({
  points = ["速度快 3 倍", "成本降低 60%", "质量不打折"],
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const toFrame = (s: number) => Math.round(s * fps);
  const activeIndex = Math.min(Math.floor(frame / toFrame(1)), points.length - 1);

  return (
    <AbsoluteFill style={{ background: "#111827", justifyContent: "center", padding: "0 160px" }}>
      {points.map((point, i) => {
        const isActive = i === activeIndex;
        return (
          <div key={i} style={{
            display: "flex", alignItems: "center", gap: 16, padding: "16px 0",
            opacity: isActive ? 1 : 0.3, transition: "none",
          }}>
            <div style={{ color: "#F97316", fontSize: 24, fontWeight: 900 }}>→</div>
            <div style={{ color: isActive ? "#F9FAFB" : "#6B7280", fontSize: 28, fontWeight: isActive ? 700 : 400 }}>{point}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

export default V109_05;
