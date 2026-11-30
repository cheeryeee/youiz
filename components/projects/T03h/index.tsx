import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from "remotion";

interface T03hProps {
  steps?: string[];
}

export const T03h: React.FC<T03hProps> = ({
  steps = ["打开工具", "导入文件", "调整参数", "导出结果"],
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const toFrame = (s: number) => Math.round(s * fps);

  const shrink = interpolate(frame, [toFrame(3), toFrame(4.5)], [1, 0.6], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const moveUp = interpolate(frame, [toFrame(3), toFrame(4.5)], [0, -280], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const stepDur = 11.567 / steps.length;
  const activeStep = Math.min(Math.floor((frame - toFrame(4.5)) / toFrame(stepDur)), steps.length - 1);

  return (
    <AbsoluteFill style={{ background: "#111827" }}>
      <div style={{ transform: `scale(${shrink}) translateY(${moveUp}px)`, display: "flex", gap: 12, justifyContent: "center", padding: "40px 0" }}>
        {steps.map((step, i) => (
          <div key={i} style={{
            padding: "8px 20px", borderRadius: 20,
            background: i <= activeStep && frame > toFrame(4.5) ? "#F97316" : "#374151",
            color: "#fff", fontSize: 14, fontWeight: 600,
          }}>
            {i + 1}. {step}
          </div>
        ))}
      </div>
      <div style={{
        margin: "0 auto", marginTop: frame > toFrame(4.5) ? 20 : 200, width: 800, height: 400,
        background: "#0D1117", borderRadius: 12, border: "1px solid #30363D",
        display: "flex", alignItems: "center", justifyContent: "center",
        opacity: interpolate(frame, [toFrame(4.5), toFrame(5.5)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
      }}>
        <div style={{ color: "#7EE787", fontSize: 24, fontFamily: "monospace" }}>
          {activeStep >= 0 ? `▶ ${steps[Math.max(0, activeStep)]}...` : "准备中..."}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export default T03h;
