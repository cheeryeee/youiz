import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from "remotion";

interface E14v2Props {
  leftLabel?: string;
  rightLabel?: string;
  prompt?: string;
}

export const E14v2: React.FC<E14v2Props> = ({
  leftLabel = "原图",
  rightLabel = "AI 增强",
  prompt = "a photo-realistic portrait, cinematic lighting, 8k --ar 16:9",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const toFrame = (s: number) => Math.round(s * fps);

  const zoomScale = interpolate(frame, [toFrame(3), toFrame(5)], [1, 1.8], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const promptOpacity = interpolate(frame, [toFrame(5.5), toFrame(6.5)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ background: "#111827", justifyContent: "center", alignItems: "center" }}>
      <div style={{ display: "flex", gap: 24, marginBottom: 40 }}>
        <div style={{ width: 300, height: 220, background: "#1F2937", border: "1px solid #374151", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ color: "#9CA3AF", fontSize: 18 }}>{leftLabel}</span>
        </div>
        <div style={{ width: 300, height: 220, background: "#1F2937", border: "2px solid #F97316", borderRadius: 12, overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ transform: `scale(${zoomScale})`, transition: "none" }}>
            <span style={{ color: "#F9FAFB", fontSize: 18, fontWeight: 600 }}>{rightLabel}</span>
          </div>
        </div>
      </div>
      <div style={{ opacity: promptOpacity, background: "#1E1E2E", border: "1px solid #374151", borderRadius: 8, padding: "10px 20px", maxWidth: 640 }}>
        <span style={{ color: "#A78BFA", fontSize: 13, fontFamily: "monospace" }}>{prompt}</span>
      </div>
    </AbsoluteFill>
  );
};

export default E14v2;
