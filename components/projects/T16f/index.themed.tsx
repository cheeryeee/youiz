import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring } from "remotion";
import { useTheme } from "../../theme";

interface T16fProps {
  version?: string;
}

export const T16fThemed: React.FC<T16fProps> = ({
  version = "4.5.0",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = useTheme();
  const chars = version.split("");

  const stepFrame = (f: number) => {
    if (!t.motion.stepFps) return f;
    return Math.floor(f / (fps / t.motion.stepFps)) * (fps / t.motion.stepFps);
  };

  return (
    <AbsoluteFill style={{ background: t.colors.background, justifyContent: "center", alignItems: "center" }}>
      <div style={{ display: "flex", gap: t.shape.borderRadius > 0 ? 4 : 2 }}>
        {chars.map((ch, i) => {
          const isDot = ch === ".";
          const delay = i * 8;
          const settled = spring({
            frame: stepFrame(frame) - delay,
            fps,
            config: { damping: t.motion.springDamping, stiffness: t.motion.springStiffness },
          });
          const offsetY = (1 - settled) * 60;

          return (
            <div key={i} style={{
              width: isDot ? 24 : 64,
              height: 90,
              background: isDot ? "transparent" : t.colors.surface,
              border: isDot ? "none" : `${t.shape.borderWidth}px solid ${t.colors.surfaceBorder}`,
              borderRadius: t.shape.borderRadius,
              overflow: "hidden",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: t.shape.glowRadius > 0 && !isDot
                ? `0 0 ${t.shape.glowRadius}px ${t.colors.primary}30`
                : "none",
            }}>
              <span style={{
                fontSize: isDot ? t.typography.display.sizePx * 0.75 : t.typography.display.sizePx,
                fontWeight: t.typography.display.weight,
                color: t.colors.primary,
                transform: `translateY(${offsetY}px)`,
                fontFamily: t.typography.display.family,
              }}>
                {ch}
              </span>
            </div>
          );
        })}
      </div>
      <span style={{
        color: t.colors.textMuted,
        fontSize: t.typography.body.sizePx,
        fontFamily: t.typography.body.family,
        marginTop: 24,
      }}>
        Latest Release
      </span>
    </AbsoluteFill>
  );
};

export default T16fThemed;
