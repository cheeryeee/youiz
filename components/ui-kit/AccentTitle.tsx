import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONTS } from "./fonts";

// 中文大标题 + 细小英文点缀（字体分工见 library/fonts/README.md）
// 中文默认玄宗体书法字，二级标题用 font="heading" 换成阿里妈妈数黑体；英文用 HarmonyOS Sans 细体、小字号、宽字距

interface AccentTitleProps {
  title: string;
  accent: string; // 英文点缀，自动转大写
  size?: number; // 中文字号（px，1080p）
  font?: "display" | "heading";
  placement?: "below" | "side"; // 英文在中文下面，或在右侧竖排对齐底边
  color?: string;
  accentColor?: string;
  align?: "left" | "center";
}

export const AccentTitle: React.FC<AccentTitleProps> = ({
  title,
  accent,
  size = 160,
  font = "display",
  placement = "below",
  color = "#FFFFFF",
  accentColor = "rgba(255, 255, 255, 0.75)",
  align = "center",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame, fps, config: { damping: 18, stiffness: 120 } });
  // 英文晚 6 帧淡入，字距从紧到松
  const q = interpolate(frame, [6, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const accentSize = Math.max(18, size * 0.14);

  const accentEl = (
    <div
      style={{
        fontFamily: FONTS.accent,
        fontWeight: 100,
        fontSize: accentSize,
        letterSpacing: accentSize * interpolate(q, [0, 1], [0.15, 0.45]),
        color: accentColor,
        opacity: q,
        whiteSpace: "nowrap",
        ...(placement === "side" ? { writingMode: "vertical-rl" as const, paddingBottom: size * 0.08 } : { marginTop: size * 0.12 }),
      }}
    >
      {accent.toUpperCase()}
    </div>
  );

  return (
    <div
      style={{
        display: "flex",
        flexDirection: placement === "below" ? "column" : "row",
        alignItems: placement === "below" ? (align === "center" ? "center" : "flex-start") : "flex-end",
        gap: placement === "side" ? size * 0.12 : 0,
        opacity: p,
        transform: `translateY(${(1 - p) * 30}px)`,
      }}
    >
      <div style={{ fontFamily: FONTS[font], fontSize: size, lineHeight: 1, color, whiteSpace: "nowrap", letterSpacing: size * 0.04 }}>
        {title}
      </div>
      {accentEl}
    </div>
  );
};

export default AccentTitle;
