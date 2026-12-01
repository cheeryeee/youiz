import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONTS } from "./fonts";

// 缝线底板：深色磨砂圆角板 + 细亮金属描边 + 内缩虚线缝线，像皮质名牌。
// 用来郑重托住一句话、一条定义、引言、规范标签。CSS 画，尺寸和内容自由。
// 规范见 library/ui-kit/README.md 第 5 节；参考图 library/ui-kit/stitch-plate/ref.png。

const ASPECT = 1669 / 731; // 参考图里底板实体的宽高比（≈2.28）

interface StitchPlateProps {
  width: number; // 底板宽度（px，1080p）
  height?: number; // 不给按 2.28:1 算
  radius?: number; // 圆角，默认按高度 0.1
  children?: React.ReactNode; // 板上内容，自动落在缝线内、居中
  color?: string; // 底色基调，默认深黑灰
  animate?: boolean; // 轻微放大淡入
  style?: React.CSSProperties;
}

export const StitchPlate: React.FC<StitchPlateProps> = ({
  width,
  height,
  radius,
  children,
  color = "#2A2A2C",
  animate = true,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const h = height ?? width / ASPECT;
  const r = radius ?? h * 0.1;
  const p = animate ? spring({ frame, fps, config: { damping: 18, stiffness: 150 } }) : 1;
  const inset = Math.round(h * 0.058); // 缝线内缩（≈参考图 42px/731）
  const rim = Math.max(1.5, h * 0.003); // 外圈细亮金属描边

  return (
    <div
      style={{
        position: "relative",
        width,
        height: h,
        borderRadius: r,
        boxSizing: "border-box",
        // 深色磨砂：斜向高光 + 中深边亮的渐变
        background: `radial-gradient(130% 150% at 32% 26%, rgba(255,255,255,0.10), transparent 44%), linear-gradient(150deg, ${color} 0%, #161617 56%, #242426 100%)`,
        border: `${rim}px solid rgba(232,232,236,0.85)`,
        boxShadow: `0 ${h * 0.04}px ${h * 0.09}px rgba(0,0,0,0.55), inset 0 1px 1px rgba(255,255,255,0.18)`,
        opacity: p,
        transform: `scale(${0.96 + p * 0.04})`,
        fontFamily: FONTS.heading,
        color: "#FFFFFF",
        ...style,
      }}
    >
      {/* 内缩虚线缝线 */}
      <div
        style={{
          position: "absolute",
          left: inset,
          top: inset,
          right: inset,
          bottom: inset,
          borderRadius: r * 0.72,
          border: `${Math.max(2, h * 0.008)}px dashed rgba(236,236,240,0.78)`,
          pointerEvents: "none",
        }}
      />
      {/* 内容区：落在缝线里再留一点内边距，居中 */}
      <div
        style={{
          position: "absolute",
          left: inset * 1.9,
          top: inset * 1.6,
          right: inset * 1.9,
          bottom: inset * 1.6,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          gap: h * 0.04,
        }}
      >
        {children}
      </div>
    </div>
  );
};

export default StitchPlate;
