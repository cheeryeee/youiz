import React from "react";
import { AbsoluteFill } from "remotion";

// 黑色网点底：纯黑底 + 均匀灰色小圆点（规范见 library/ui-kit/README.md「背景」）
// 按 1920×1080 设计：点距约 37px，点半径约 2px

interface DotGridProps {
  spacing?: number; // 点距（px）
  dot?: number; // 点半径（px）
  color?: string; // 点颜色
  background?: string; // 底色
  vignette?: boolean; // 四角压暗，让中心内容更突出
}

export const DotGrid: React.FC<DotGridProps> = ({
  spacing = 37,
  dot = 2,
  color = "#3C3C3C",
  background = "#050505",
  vignette = true,
}) => (
  <AbsoluteFill
    style={{
      backgroundColor: background,
      backgroundImage: `radial-gradient(circle, ${color} ${dot}px, transparent ${dot + 0.6}px)`,
      backgroundSize: `${spacing}px ${spacing}px`,
      backgroundPosition: `${spacing / 2}px ${spacing / 2}px`,
    }}
  >
    {vignette && (
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.55) 100%)" }} />
    )}
  </AbsoluteFill>
);

export default DotGrid;
