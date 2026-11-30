import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";

interface T02lProps {
  command?: string;
  tools?: string[];
}

export const T02l: React.FC<T02lProps> = ({
  command = "npm install youiz",
  tools = ["视频合成", "音频处理", "字幕生成"],
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const toFrame = (s: number) => Math.round(s * fps);

  const zoomIn = interpolate(frame, [toFrame(1), toFrame(4)], [0.8, 1.1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ background: "#111827", justifyContent: "center", alignItems: "center" }}>
      <div style={{ transform: `scale(${zoomIn})`, background: "#0D1117", border: "1px solid #30363D", borderRadius: 12, padding: 24, marginBottom: 48, width: 500 }}>
        <div style={{ color: "#7EE787", fontFamily: "monospace", fontSize: 18 }}>$ {command}</div>
      </div>
      <div style={{ display: "flex", gap: 20 }}>
        {tools.map((tool, i) => {
          const drop = spring({ frame: frame - toFrame(6 + i * 2), fps, config: { damping: 8, mass: 1.5 } });
          return (
            <div key={i} style={{
              transform: `translateY(${(1 - drop) * -300}px)`, opacity: drop,
              width: 160, background: "#1F2937", border: "2px solid #F97316", borderRadius: 12, padding: 20, textAlign: "center",
            }}>
              <div style={{ color: "#F97316", fontSize: 16, fontWeight: 700 }}>{tool}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

export default T02l;
