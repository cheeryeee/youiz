import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";

interface T21fProps {
  closingLine?: string;
  avatarCount?: number;
}

export const T21f: React.FC<T21fProps> = ({
  closingLine = "比别人快一步，就是你的优势",
  avatarCount = 5,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const toFrame = (s: number) => Math.round(s * fps);

  const jumpProgress = spring({ frame: frame - toFrame(5), fps, config: { damping: 8, mass: 2 } });

  return (
    <AbsoluteFill style={{ background: "#111827", justifyContent: "center", alignItems: "center" }}>
      <div style={{ display: "flex", gap: 32, marginBottom: 80 }}>
        {Array.from({ length: avatarCount }).map((_, i) => {
          const isLeader = i === Math.floor(avatarCount / 2);
          const x = isLeader ? jumpProgress * 120 : 0;
          return (
            <div key={i} style={{
              transform: `translateX(${x}px)`,
              width: 48, height: 48, borderRadius: "50%",
              background: isLeader ? "#F97316" : "#4B5563",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 20, color: "#fff",
            }}>
              {isLeader ? "→" : "·"}
            </div>
          );
        })}
      </div>
      <div style={{
        opacity: interpolate(frame, [toFrame(8), toFrame(9.5)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        color: "#F9FAFB", fontSize: 40, fontWeight: 800, textAlign: "center", maxWidth: 800,
      }}>
        {closingLine}
      </div>
    </AbsoluteFill>
  );
};

export default T21f;
