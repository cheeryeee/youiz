import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from "remotion";

interface T03iProps {
  barLabel?: string;
  toolName?: string;
  result?: string;
}

export const T03i: React.FC<T03iProps> = ({
  barLabel = "语音还原能力",
  toolName = "AI 声音重建",
  result = "声音重建完成",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const toFrame = (s: number) => Math.round(s * fps);

  const barDrop = interpolate(frame, [toFrame(1), toFrame(4)], [95, 12], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const toolOpacity = interpolate(frame, [toFrame(6), toFrame(7.5)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const waveColor = interpolate(frame, [toFrame(9), toFrame(12)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const resultOpacity = interpolate(frame, [toFrame(11), toFrame(12.5)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ background: "#111827", justifyContent: "center", alignItems: "center", gap: 40 }}>
      <div style={{ width: 500 }}>
        <div style={{ color: "#9CA3AF", fontSize: 16, marginBottom: 8 }}>{barLabel}</div>
        <div style={{ background: "#374151", borderRadius: 6, height: 12, overflow: "hidden" }}>
          <div style={{ width: `${barDrop}%`, height: "100%", background: barDrop > 50 ? "#10B981" : "#EF4444", borderRadius: 6, transition: "none" }} />
        </div>
      </div>

      <div style={{ opacity: toolOpacity, background: "#1F2937", border: "1px solid #F97316", borderRadius: 12, padding: "20px 40px" }}>
        <span style={{ color: "#F97316", fontSize: 24, fontWeight: 700 }}>{toolName}</span>
      </div>

      <div style={{ display: "flex", gap: 4, alignItems: "end", height: 60 }}>
        {Array.from({ length: 24 }).map((_, i) => {
          const h = 10 + Math.sin(i * 0.8 + frame * 0.1) * 20;
          const c = waveColor > 0.5 ? "#F97316" : "#6B7280";
          return <div key={i} style={{ width: 6, height: h, background: c, borderRadius: 3 }} />;
        })}
      </div>

      <div style={{ opacity: resultOpacity, color: "#10B981", fontSize: 28, fontWeight: 700 }}>{result}</div>
    </AbsoluteFill>
  );
};

export default T03i;
