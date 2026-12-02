import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

// 浅色流动渐变背景：几团柔和色块缓慢漂移、重度模糊，形成流动的 mesh/极光效果。
// 全片只用浅色底，不再用黑色/深色背景。也可传 video（模糊降透明度的视频素材）当底，色块叠在上面。
// 规范见 library/ui-kit/README.md 第 3.1 节。

interface Blob {
  color: string;
  size: number; // 相对画面宽的比例
  x: number; // 基准位置 %（0–100）
  y: number;
  ax: number; // 漂移幅度 %
  ay: number;
  speed: number; // 越小越慢
  phase: number;
}

const BLOBS: Blob[] = [
  { color: "#8FE3D6", size: 0.7, x: 20, y: 25, ax: 8, ay: 6, speed: 0.011, phase: 0 },
  { color: "#F6D79A", size: 0.8, x: 78, y: 30, ax: 7, ay: 9, speed: 0.009, phase: 1.5 },
  { color: "#C9B6F2", size: 0.75, x: 35, y: 78, ax: 9, ay: 7, speed: 0.013, phase: 3 },
  { color: "#A9C8F5", size: 0.85, x: 82, y: 80, ax: 8, ay: 6, speed: 0.008, phase: 4.2 },
  { color: "#F7B9C6", size: 0.5, x: 55, y: 50, ax: 10, ay: 8, speed: 0.012, phase: 2.1 },
];

export const FlowBg: React.FC<{ blur?: number; opacity?: number; video?: React.ReactNode }> = ({ blur = 90, opacity = 0.55, video }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "linear-gradient(135deg, #EDEFF5 0%, #F4EFE8 55%, #EAEFF4 100%)", overflow: "hidden" }}>
      {video && <AbsoluteFill style={{ filter: `blur(${blur * 0.5}px)`, opacity: 0.22 }}>{video}</AbsoluteFill>}
      <AbsoluteFill style={{ filter: `blur(${blur}px)` }}>
        {BLOBS.map((b, i) => {
          const dx = Math.sin(frame * b.speed + b.phase) * b.ax;
          const dy = Math.cos(frame * b.speed * 0.8 + b.phase) * b.ay;
          const d = b.size * 100;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: `${b.x + dx - d / 2}%`,
                top: `${b.y + dy - d / 2}%`,
                width: `${d}%`,
                height: `${d}%`,
                borderRadius: "50%",
                background: `radial-gradient(circle, ${b.color} 0%, transparent 66%)`,
                opacity,
              }}
            />
          );
        })}
      </AbsoluteFill>
      {/* 柔和压角，让中心内容更聚焦 */}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, transparent 52%, rgba(20,24,32,0.14) 100%)" }} />
    </AbsoluteFill>
  );
};

export default FlowBg;
