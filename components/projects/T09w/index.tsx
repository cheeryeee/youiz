import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";

interface T09wProps {
  taskName?: string;
  subTasks?: string[];
}

export const T09w: React.FC<T09wProps> = ({
  taskName = "批量处理",
  subTasks = ["任务 1", "任务 2", "任务 3"],
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const toFrame = (s: number) => Math.round(s * fps);

  const isSplit = frame > toFrame(1.5);
  const isMerge = frame > toFrame(4.5);

  return (
    <AbsoluteFill style={{ background: "#111827", justifyContent: "center", alignItems: "center" }}>
      {!isSplit ? (
        <div style={{ width: 300, height: 180, background: "#1F2937", border: "1px solid #F97316", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ color: "#F9FAFB", fontSize: 24, fontWeight: 700 }}>{taskName}</span>
        </div>
      ) : isMerge ? (
        <div style={{ width: 300, height: 180, background: "#064E3B", border: "2px solid #10B981", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ color: "#10B981", fontSize: 24, fontWeight: 700 }}>全部完成 ✓</span>
        </div>
      ) : (
        <div style={{ display: "flex", gap: 16 }}>
          {subTasks.map((task, i) => {
            const enter = spring({ frame: frame - toFrame(1.5 + i * 0.3), fps, config: { damping: 10 } });
            const progress = interpolate(frame, [toFrame(2 + i * 0.5), toFrame(4)], [0, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            return (
              <div key={i} style={{
                transform: `scale(${enter})`, width: 180, height: 120, background: "#1F2937",
                border: "1px solid #374151", borderRadius: 8, padding: 12,
              }}>
                <div style={{ color: "#E5E7EB", fontSize: 13, fontWeight: 600, marginBottom: 8 }}>{task}</div>
                <div style={{ background: "#374151", borderRadius: 4, height: 6, overflow: "hidden" }}>
                  <div style={{ width: `${progress}%`, height: "100%", background: "#F97316", borderRadius: 4 }} />
                </div>
                <div style={{ color: "#9CA3AF", fontSize: 11, marginTop: 4 }}>{Math.round(progress)}%</div>
              </div>
            );
          })}
        </div>
      )}
    </AbsoluteFill>
  );
};

export default T09w;
