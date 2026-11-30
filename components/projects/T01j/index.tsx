import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";

interface T01jProps {
  title: string;
  subtitle?: string;
  items?: string[];
  barLabels?: [string, string];
}

export const T01j: React.FC<T01jProps> = ({
  title = "功能满格、审美很低",
  subtitle = "实习生比喻",
  items = ["导航栏", "轮播图", "卡片区", "底部栏"],
  barLabels = ["功能", "审美"],
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const toFrame = (s: number) => Math.round(s * fps);

  const badgeScale = spring({ frame, fps, config: { damping: 12 } });

  const itemEntries = items.map((_, i) => {
    const delay = toFrame(2.5 + i * 0.8);
    return spring({ frame: frame - delay, fps, config: { damping: 10, mass: 1.5 } });
  });

  const barProgress = interpolate(frame, [toFrame(7), toFrame(9)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: "#111827", justifyContent: "center", alignItems: "center" }}>
      <div style={{ transform: `scale(${badgeScale})`, background: "#F97316", borderRadius: 12, padding: "16px 32px", marginBottom: 40 }}>
        <span style={{ color: "#fff", fontSize: 28, fontWeight: 700 }}>{subtitle}</span>
      </div>

      <div style={{ display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "center", marginBottom: 48, maxWidth: 800 }}>
        {items.map((item, i) => (
          <div key={i} style={{
            transform: `translateY(${(1 - itemEntries[i]) * -200}px)`,
            opacity: itemEntries[i],
            background: "#1F2937", border: "1px solid #374151", borderRadius: 8,
            padding: "12px 24px", color: "#E5E7EB", fontSize: 20, fontWeight: 600,
          }}>
            {item}
          </div>
        ))}
      </div>

      <div style={{ width: 600 }}>
        {barLabels.map((label, i) => (
          <div key={i} style={{ marginBottom: 12 }}>
            <div style={{ color: "#9CA3AF", fontSize: 14, marginBottom: 4 }}>{label}</div>
            <div style={{ background: "#374151", borderRadius: 4, height: 8, overflow: "hidden" }}>
              <div style={{
                width: `${barProgress * (i === 0 ? 95 : 15)}%`,
                height: "100%",
                background: i === 0 ? "#10B981" : "#EF4444",
                borderRadius: 4,
              }} />
            </div>
          </div>
        ))}
      </div>

      <div style={{
        position: "absolute", bottom: 60,
        opacity: interpolate(frame, [toFrame(1), toFrame(2)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        color: "#F9FAFB", fontSize: 36, fontWeight: 800, textAlign: "center",
      }}>
        {title}
      </div>
    </AbsoluteFill>
  );
};

export default T01j;
