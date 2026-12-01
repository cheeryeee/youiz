import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONTS } from "./fonts";

// 缝线底板：深色磨砂圆角板 + 细亮金属描边 + 内缩虚线缝线，像皮质名牌。
// 用来郑重托住一句话、一条定义、引言、规范标签。CSS 画，尺寸和内容自由。
// 可选：torn 撕边毛框、watermark 大号低透明度水印、sheen 低透明度渐变流光（默认开）。
// 规范见 library/ui-kit/README.md 第 5 节；参考图 library/ui-kit/stitch-plate/ref.png、ref-torn.png。

const ASPECT = 1669 / 731; // 参考图里底板实体的宽高比（≈2.28）

interface StitchPlateProps {
  width: number; // 底板宽度（px，1080p）
  height?: number; // 不给按 2.28:1 算
  radius?: number; // 圆角，默认按高度 0.1
  children?: React.ReactNode; // 板上内容，自动落在缝线内、居中
  color?: string; // 底色基调，默认深黑灰
  animate?: boolean; // 轻微放大淡入
  torn?: boolean; // 撕边毛框（外圈粗糙亮边，像撕下来的纸/皮）
  watermark?: React.ReactNode; // 大号低透明度水印，垫在内容后面（如 "?"、"01"）
  watermarkColor?: string; // 水印颜色，默认浅灰
  sheen?: boolean; // 低透明度渐变流光，默认开
  style?: React.CSSProperties;
}

export const StitchPlate: React.FC<StitchPlateProps> = ({
  width,
  height,
  radius,
  children,
  color = "#2A2A2C",
  animate = true,
  torn = false,
  watermark,
  watermarkColor = "rgba(255,255,255,0.07)",
  sheen = true,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const uid = React.useId().replace(/[:]/g, "");
  const h = height ?? width / ASPECT;
  const r = radius ?? h * 0.1;
  const p = animate ? spring({ frame, fps, config: { damping: 18, stiffness: 150 } }) : 1;
  const inset = Math.round(h * 0.058); // 缝线内缩（≈参考图 42px/731）
  const rim = Math.max(1.5, h * 0.003); // 外圈细亮金属描边
  const bezel = torn ? Math.round(h * 0.03) : 0; // 撕边毛框宽度

  // 低透明度渐变流光：高光中心缓慢横向漂移
  const sx = 32 + (sheen ? interpolate(Math.sin(frame / 55), [-1, 1], [-14, 14]) : 0);
  const plate = (
    <div
      style={{
        position: "absolute",
        left: bezel,
        top: bezel,
        right: bezel,
        bottom: bezel,
        borderRadius: r,
        overflow: "hidden",
        boxSizing: "border-box",
        background: `radial-gradient(130% 150% at ${sx}% 26%, rgba(255,255,255,0.10), transparent 44%), linear-gradient(150deg, ${color} 0%, #161617 56%, #242426 100%)`,
        border: `${rim}px solid rgba(232,232,236,0.85)`,
        boxShadow: `inset 0 1px 1px rgba(255,255,255,0.18)`,
      }}
    >
      {/* 大号低透明度水印，垫在最底 */}
      {watermark != null && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: FONTS.heading,
            fontWeight: 900,
            fontSize: h * 0.95,
            lineHeight: 1,
            color: watermarkColor,
            filter: "blur(1px)",
            userSelect: "none",
          }}
        >
          {watermark}
        </div>
      )}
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

  return (
    <div
      style={{
        position: "relative",
        width,
        height: h,
        opacity: p,
        transform: `scale(${0.96 + p * 0.04})`,
        fontFamily: FONTS.heading,
        color: "#FFFFFF",
        filter: torn ? `drop-shadow(0 ${h * 0.03}px ${h * 0.07}px rgba(0,0,0,0.5))` : `drop-shadow(0 ${h * 0.04}px ${h * 0.09}px rgba(0,0,0,0.55))`,
        ...style,
      }}
    >
      {/* 撕边毛框：粗糙位移滤镜把亮色圆角描边揉成撕边 */}
      {torn && (
        <svg width={width} height={h} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          <defs>
            <filter id={`torn-${uid}`} x="-15%" y="-25%" width="130%" height="150%">
              <feTurbulence type="fractalNoise" baseFrequency="0.012 0.05" numOctaves="3" seed="7" result="n" />
              <feDisplacementMap in="SourceGraphic" in2="n" scale={h * 0.05} xChannelSelector="R" yChannelSelector="G" />
            </filter>
          </defs>
          <rect
            x={bezel * 0.5}
            y={bezel * 0.5}
            width={width - bezel}
            height={h - bezel}
            rx={r + bezel * 0.5}
            fill="none"
            stroke="rgba(214,214,216,0.92)"
            strokeWidth={bezel}
            filter={`url(#torn-${uid})`}
          />
        </svg>
      )}
      {plate}
    </div>
  );
};

export default StitchPlate;
