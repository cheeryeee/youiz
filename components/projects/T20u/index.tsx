import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";

interface T20uProps {
  cards?: string[];
  prices?: string[];
  stamp?: string;
}

export const T20u: React.FC<T20uProps> = ({
  cards = ["工具 A", "工具 B", "工具 C", "工具 D", "工具 E"],
  prices = ["$29", "$49", "$99", "$19", "$39"],
  stamp = "免费·开源",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const toFrame = (s: number) => Math.round(s * fps);

  const strikeProgress = interpolate(frame, [toFrame(5), toFrame(7)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const stampScale = spring({ frame: frame - toFrame(8), fps, config: { damping: 6, mass: 2 } });

  return (
    <AbsoluteFill style={{ background: "#111827", justifyContent: "center", alignItems: "center" }}>
      <div style={{ display: "flex", gap: 16, marginBottom: 60 }}>
        {cards.map((card, i) => {
          const enter = spring({ frame: frame - toFrame(0.5 + i * 0.4), fps, config: { damping: 12 } });
          return (
            <div key={i} style={{
              transform: `scale(${enter})`, width: 120, background: "#1F2937",
              border: "1px solid #374151", borderRadius: 12, padding: 16, textAlign: "center",
            }}>
              <div style={{ color: "#E5E7EB", fontSize: 14, fontWeight: 600, marginBottom: 8 }}>{card}</div>
              <div style={{ color: "#EF4444", fontSize: 18, fontWeight: 700, position: "relative" }}>
                {prices[i]}
                {strikeProgress > 0 && (
                  <div style={{ position: "absolute", top: "50%", left: 0, width: `${strikeProgress * 100}%`, height: 2, background: "#EF4444" }} />
                )}
              </div>
            </div>
          );
        })}
      </div>
      {stampScale > 0.01 && (
        <div style={{
          transform: `scale(${stampScale}) rotate(-12deg)`,
          border: "4px solid #F97316", borderRadius: 12, padding: "12px 32px",
          color: "#F97316", fontSize: 32, fontWeight: 900, letterSpacing: 4,
        }}>
          {stamp}
        </div>
      )}
    </AbsoluteFill>
  );
};

export default T20u;
