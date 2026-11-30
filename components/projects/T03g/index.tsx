import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";

interface T03gProps {
  steps?: string[];
}

export const T03g: React.FC<T03gProps> = ({
  steps = ["下载", "装上", "运行中"],
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const toFrame = (s: number) => Math.round(s * fps);

  return (
    <AbsoluteFill style={{ background: "#111827", justifyContent: "center", alignItems: "center" }}>
      <div style={{ display: "flex", gap: 48, alignItems: "center" }}>
        {steps.map((step, i) => {
          const enterFrame = toFrame(1 + i * 1.5);
          const progress = spring({ frame: frame - enterFrame, fps, config: { damping: 12 } });
          const active = frame >= enterFrame;
          return (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 24 }}>
              <div style={{
                transform: `scale(${progress})`,
                width: 100, height: 100, borderRadius: 16,
                background: active ? "#F97316" : "#374151",
                display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
                color: "#fff", fontWeight: 700, fontSize: 16,
              }}>
                <div style={{ fontSize: 28, marginBottom: 4 }}>{i + 1}</div>
                {step}
              </div>
              {i < steps.length - 1 && (
                <div style={{
                  width: 40, height: 2,
                  background: frame >= toFrame(1 + (i + 1) * 1.5) ? "#F97316" : "#4B5563",
                }} />
              )}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

export default T03g;
