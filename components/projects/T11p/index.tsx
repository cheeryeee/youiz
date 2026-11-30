import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from "remotion";

interface T11pProps {
  videoLabels?: string[];
}

export const T11p: React.FC<T11pProps> = ({
  videoLabels = ["视频 A", "视频 B", "视频 C"],
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const toFrame = (s: number) => Math.round(s * fps);

  const isMerged = frame > toFrame(4);
  const mergeProgress = interpolate(frame, [toFrame(3), toFrame(4.5)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  if (!isMerged) {
    return (
      <AbsoluteFill style={{ background: "#111827", justifyContent: "center", alignItems: "center" }}>
        <div style={{ display: "flex", gap: 20 }}>
          {videoLabels.map((label, i) => (
            <div key={i} style={{ width: 200, height: 120, background: "#1F2937", border: "1px solid #374151", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ color: "#E5E7EB", fontSize: 18, fontWeight: 600 }}>{label}</span>
            </div>
          ))}
        </div>
      </AbsoluteFill>
    );
  }

  const jumpIndex = Math.floor((frame - toFrame(5)) / toFrame(1.5)) % videoLabels.length;
  const safeIndex = Math.max(0, jumpIndex);

  return (
    <AbsoluteFill style={{ background: "#111827", justifyContent: "center", alignItems: "center" }}>
      <div style={{ width: 700, height: 400, background: "#1F2937", border: "2px solid #F97316", borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ color: "#F9FAFB", fontSize: 32, fontWeight: 700 }}>{videoLabels[safeIndex]}</span>
      </div>
    </AbsoluteFill>
  );
};

export default T11p;
