import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";

interface T20tProps {
  oldLabel?: string;
  newLabel?: string;
  timerText?: string;
}

export const T20t: React.FC<T20tProps> = ({
  oldLabel = "旧素材",
  newLabel = "成品视频",
  timerText = "3 min",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const toFrame = (s: number) => Math.round(s * fps);

  const slideOut = interpolate(frame, [toFrame(1), toFrame(2.5)], [0, 900], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const floatUp = spring({ frame: frame - toFrame(3), fps, config: { damping: 12, stiffness: 80 } });
  const arcProgress = interpolate(frame, [toFrame(5), toFrame(9)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const arcPath = `M 50 90 A 40 40 0 ${arcProgress > 0.5 ? 1 : 0} 1 ${50 + 40 * Math.sin(arcProgress * Math.PI * 2)} ${90 - 40 + 40 * Math.cos(arcProgress * Math.PI * 2)}`;

  return (
    <AbsoluteFill style={{ background: "#111827", justifyContent: "center", alignItems: "center" }}>
      <div style={{ transform: `translateX(${slideOut}px)`, position: "absolute" }}>
        <div style={{ width: 200, height: 140, background: "#374151", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ color: "#9CA3AF", fontSize: 18 }}>{oldLabel}</span>
        </div>
      </div>

      {frame > toFrame(3) && (
        <div style={{ transform: `translateY(${(1 - floatUp) * 60}px)`, opacity: floatUp }}>
          <div style={{ width: 280, height: 180, background: "#1F2937", border: "2px solid #F97316", borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ color: "#F9FAFB", fontSize: 22, fontWeight: 700 }}>{newLabel}</span>
          </div>
        </div>
      )}

      {frame > toFrame(5) && (
        <div style={{ position: "absolute", right: 80, bottom: 80 }}>
          <svg width="100" height="100" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="40" fill="none" stroke="#374151" strokeWidth="4" />
            <circle cx="50" cy="50" r="40" fill="none" stroke="#F97316" strokeWidth="4"
              strokeDasharray={`${arcProgress * 251.3} 251.3`}
              transform="rotate(-90 50 50)" />
          </svg>
          <span style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", color: "#F9FAFB", fontSize: 14, fontWeight: 700 }}>{timerText}</span>
        </div>
      )}
    </AbsoluteFill>
  );
};

export default T20t;
