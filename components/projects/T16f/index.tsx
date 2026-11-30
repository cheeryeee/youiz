import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring } from "remotion";

interface T16fProps {
  version?: string;
}

export const T16f: React.FC<T16fProps> = ({
  version = "4.5.0",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const chars = version.split("");

  return (
    <AbsoluteFill style={{ background: "#111827", justifyContent: "center", alignItems: "center" }}>
      <div style={{ display: "flex", gap: 4 }}>
        {chars.map((ch, i) => {
          const isDot = ch === ".";
          const delay = i * 8;
          const settled = spring({ frame: frame - delay, fps, config: { damping: 12, stiffness: 120 } });
          const offsetY = (1 - settled) * 60;

          return (
            <div key={i} style={{
              width: isDot ? 24 : 64,
              height: 90,
              background: isDot ? "transparent" : "#1F2937",
              border: isDot ? "none" : "1px solid #374151",
              borderRadius: 10,
              overflow: "hidden",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}>
              <span style={{
                fontSize: isDot ? 48 : 64,
                fontWeight: 800,
                color: "#F97316",
                transform: `translateY(${offsetY}px)`,
                fontFamily: "monospace",
              }}>
                {ch}
              </span>
            </div>
          );
        })}
      </div>
      <span style={{ color: "#6B7280", fontSize: 16, marginTop: 24 }}>Latest Release</span>
    </AbsoluteFill>
  );
};

export default T16f;
