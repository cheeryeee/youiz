import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring } from "remotion";

interface T02mProps {
  cards?: string[];
  conclusion?: string;
}

export const T02m: React.FC<T02mProps> = ({
  cards = ["要点一", "要点二", "要点三"],
  conclusion = "所以结论是……",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const toFrame = (s: number) => Math.round(s * fps);

  const visibleCards = cards.filter((_, i) => frame >= toFrame(1 + i * 2.5));
  const isConclusion = frame >= toFrame(1 + cards.length * 2.5);

  return (
    <AbsoluteFill style={{ background: "#111827", justifyContent: "center", alignItems: "center" }}>
      <div style={{ display: "flex", gap: 16, alignItems: "flex-end" }}>
        {visibleCards.map((card, i) => {
          const enter = spring({ frame: frame - toFrame(1 + i * 2.5), fps, config: { damping: 12 } });
          const isLast = i === visibleCards.length - 1 && isConclusion;
          return (
            <div key={i} style={{
              transform: `scale(${enter}) translateY(${isLast ? -20 : 0}px)`,
              width: 180, background: isLast ? "#F97316" : "#1F2937",
              border: `1px solid ${isLast ? "#F97316" : "#374151"}`,
              borderRadius: 12, padding: 20, textAlign: "center",
            }}>
              <div style={{ color: isLast ? "#fff" : "#E5E7EB", fontSize: 16, fontWeight: 600 }}>
                {isLast ? conclusion : card}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

export default T02m;
