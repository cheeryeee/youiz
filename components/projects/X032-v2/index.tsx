import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from "remotion";

interface X032v2Props {
  inputTypes?: string[];
}

export const X032v2: React.FC<X032v2Props> = ({
  inputTypes = ["文字输入", "语音输入"],
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const toFrame = (s: number) => Math.round(s * fps);

  const phoneX = interpolate(frame, [toFrame(0.5), toFrame(2)], [0, -160], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const labelsOpacity = interpolate(frame, [toFrame(2), toFrame(3)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ background: "#111827", justifyContent: "center", alignItems: "center" }}>
      <div style={{ transform: `translateX(${phoneX}px)` }}>
        <div style={{
          width: 140, height: 260, background: "#1F2937", border: "2px solid #374151", borderRadius: 24,
          display: "flex", alignItems: "center", justifyContent: "center", position: "relative",
        }}>
          <div style={{ width: 40, height: 4, background: "#374151", borderRadius: 2, position: "absolute", top: 12 }} />
          <span style={{ color: "#6B7280", fontSize: 14 }}>📱</span>
        </div>
      </div>

      <div style={{ opacity: labelsOpacity, marginLeft: 40, display: "flex", flexDirection: "column", gap: 16 }}>
        {inputTypes.map((t, i) => (
          <div key={i} style={{
            background: "#1F2937", border: "1px solid #F97316", borderRadius: 10, padding: "12px 24px",
            transform: `translateX(${(1 - labelsOpacity) * 30}px)`,
          }}>
            <span style={{ color: "#F9FAFB", fontSize: 16, fontWeight: 600 }}>{t}</span>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

export default X032v2;
