// 参考视频拆解层的通用工具：素材登记、时间事件、关键帧轨道。
// 场景组件只读这些数据，不在 JSX 里硬写帧号。
import { interpolate } from "remotion";

export type AssetRole = "evidence" | "title" | "panel" | "background";

export type VisualAsset = {
  path: string; // public/ 下的路径
  role: AssetRole;
  sourceAt?: number; // 在参考视频里截取的时间（秒），方便回查
  hasEmbeddedText: boolean; // 素材自带字幕时，代码不再叠字幕
};

// 关键帧：[帧号, 值]。帧号相对于事件开始。
export type Keyframes = readonly (readonly [number, number])[];

export type Track = Partial<Record<"x" | "y" | "scale" | "opacity", Keyframes>>;

export type TimelineEvent = {
  id: string;
  from: number; // 绝对帧
  to: number;
  asset?: string;
  caption?: string;
  track?: Track;
  children?: TimelineEvent[]; // 绑定在它上面的元素（卡片上的标签、文字），帧号相对父事件
};

export const sample = (frames: Keyframes | undefined, frame: number, fallback: number) => {
  if (!frames || frames.length === 0) return fallback;
  if (frames.length === 1) return frames[0][1];
  return interpolate(
    frame,
    frames.map((k) => k[0]),
    frames.map((k) => k[1]),
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
};

export const sampleTrack = (track: Track | undefined, frame: number) => ({
  x: sample(track?.x, frame, 0),
  y: sample(track?.y, frame, 0),
  scale: sample(track?.scale, frame, 1),
  opacity: sample(track?.opacity, frame, 1),
});
