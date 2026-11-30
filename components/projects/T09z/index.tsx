import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from "remotion";

interface T09zProps {
  suggestions?: string[];
  selected?: string;
}

export const T09z: React.FC<T09zProps> = ({
  suggestions = ["项目文档", "设计稿", "需求表"],
  selected = "项目文档",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const toFrame = (s: number) => Math.round(s * fps);

  const typing = frame > toFrame(0.5);
  const showList = frame > toFrame(1.5) && frame < toFrame(4);
  const showTag = frame > toFrame(4);

  return (
    <AbsoluteFill style={{ background: "#111827", justifyContent: "center", alignItems: "center" }}>
      <div style={{ width: 500, position: "relative" }}>
        <div style={{ background: "#1F2937", border: "1px solid #374151", borderRadius: 8, padding: "12px 16px", display: "flex", alignItems: "center", gap: 8 }}>
          {showTag ? (
            <span style={{ background: "#F97316", color: "#fff", padding: "4px 12px", borderRadius: 6, fontSize: 14, fontWeight: 600 }}>@{selected}</span>
          ) : (
            <span style={{ color: typing ? "#F97316" : "#6B7280", fontSize: 16 }}>
              {typing ? "@" : "输入内容..."}
            </span>
          )}
        </div>
        {showList && (
          <div style={{
            position: "absolute", top: "100%", left: 0, right: 0, marginTop: 4,
            background: "#1F2937", border: "1px solid #374151", borderRadius: 8, overflow: "hidden",
            opacity: interpolate(frame, [toFrame(1.5), toFrame(2)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}>
            {suggestions.map((s, i) => (
              <div key={i} style={{
                padding: "10px 16px", color: "#E5E7EB", fontSize: 14,
                background: s === selected ? "#F9731620" : "transparent",
                borderBottom: i < suggestions.length - 1 ? "1px solid #374151" : "none",
              }}>
                @{s}
              </div>
            ))}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

export default T09z;
