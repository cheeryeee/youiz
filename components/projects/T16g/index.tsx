import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";

interface T16gProps {
  oldPromise?: string;
  newNumber?: string;
}

export const T16g: React.FC<T16gProps> = ({
  oldPromise = "Q2 上线",
  newNumber = "Q4",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const toFrame = (s: number) => Math.round(s * fps);

  const wipeProgress = interpolate(frame, [toFrame(1), toFrame(4)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const strikeWidth = interpolate(frame, [toFrame(4), toFrame(5.5)], [0, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const numberDrop = spring({ frame: frame - toFrame(6), fps, config: { damping: 10, stiffness: 100 } });

  return (
    <AbsoluteFill style={{ background: "#111827", justifyContent: "center", alignItems: "center" }}>
      <div style={{ width: 600, height: 8, background: "#1F2937", borderRadius: 4, marginBottom: 48, position: "relative" }}>
        <div style={{ width: `${wipeProgress * 100}%`, height: "100%", background: "#F97316", borderRadius: 4 }} />
      </div>

      <div style={{ position: "relative", marginBottom: 32 }}>
        <span style={{ color: "#9CA3AF", fontSize: 28, fontWeight: 600 }}>{oldPromise}</span>
        <div style={{
          position: "absolute", top: "50%", left: 0,
          width: `${strikeWidth}%`, height: 3, background: "#EF4444",
          transform: "translateY(-50%)",
        }} />
      </div>

      {frame > toFrame(6) && (
        <span style={{
          fontSize: 72, fontWeight: 800, color: "#F97316",
          transform: `translateY(${(1 - numberDrop) * -80}px)`,
          opacity: numberDrop,
        }}>
          {newNumber}
        </span>
      )}
    </AbsoluteFill>
  );
};

export default T16g;
