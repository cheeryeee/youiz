import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";

interface T02kProps {
  logoText?: string;
  cardA?: { title: string; items: string[] };
  cardB?: { title: string; items: string[] };
}

export const T02k: React.FC<T02kProps> = ({
  logoText = "柚",
  cardA = { title: "内容创作", items: ["AI 工具测评", "教程分享"] },
  cardB = { title: "财经解读", items: ["行业分析", "数据解读"] },
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const toFrame = (s: number) => Math.round(s * fps);

  const logoScale = interpolate(frame, [0, toFrame(2)], [3, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const splitX = interpolate(frame, [toFrame(4), toFrame(6)], [0, 200], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const cardOpacity = interpolate(frame, [toFrame(6), toFrame(8)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const renderCard = (card: { title: string; items: string[] }, side: "left" | "right") => (
    <div style={{
      opacity: cardOpacity, width: 280, background: "#1F2937", borderRadius: 16,
      border: "1px solid #374151", padding: 24,
      transform: `translateX(${side === "left" ? -splitX : splitX}px)`,
    }}>
      <div style={{ color: "#F97316", fontSize: 20, fontWeight: 700, marginBottom: 16 }}>{card.title}</div>
      {card.items.map((item, i) => {
        const itemOpacity = interpolate(frame, [toFrame(9 + i * 2), toFrame(10 + i * 2)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        return <div key={i} style={{ opacity: itemOpacity, color: "#E5E7EB", fontSize: 16, padding: "8px 0", borderBottom: "1px solid #374151" }}>{item}</div>;
      })}
    </div>
  );

  return (
    <AbsoluteFill style={{ background: "#111827", justifyContent: "center", alignItems: "center" }}>
      <div style={{ transform: `scale(${logoScale})`, width: 64, height: 64, borderRadius: 16, background: "#F97316", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 32, fontWeight: 900, marginBottom: 48 }}>
        {logoText}
      </div>
      <div style={{ display: "flex", gap: 48 }}>
        {renderCard(cardA, "left")}
        {renderCard(cardB, "right")}
      </div>
    </AbsoluteFill>
  );
};

export default T02k;
