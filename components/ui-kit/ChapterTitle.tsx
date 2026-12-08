import {CardSfx} from './CardSfx';
import React from "react";
import { Img, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FONTS } from "./fonts";

// 章节标题卡：保留斜切发光底板，标题用粗体 MiSans，不自动添加英文小字。
// 使用前把 library/ui-kit/chapter-title/*.png 复制到 Remotion 项目的 public/ui-kit/chapter-title/

type Plate = { file: string; w: number; bbox: [number, number, number, number] };

// bbox：底板实体在原图中的像素范围（去掉透明边和外发光）
export const CHAPTER_PLATES: Record<"teal" | "red" | "blue", Plate> = {
  teal: { file: "ui-kit/chapter-title/teal.png", w: 1254, bbox: [32, 491, 1220, 803] },
  red: { file: "ui-kit/chapter-title/red.png", w: 2043, bbox: [22, 140, 2021, 630] },
  blue: { file: "ui-kit/chapter-title/blue.png", w: 2076, bbox: [40, 131, 2047, 626] },
};

interface ChapterTitleProps {
  title: string; // 中文，建议 2–8 字
  subtitle?: string; // 仅在用户明确提供这一行内容时传入；不自动补英文意译
  color?: keyof typeof CHAPTER_PLATES;
  width?: number; // 底板宽度（px），高度按底板比例
  animate?: boolean; // 从左滑入
}

export const ChapterTitle: React.FC<ChapterTitleProps> = ({
  title,
  subtitle,
  color = "teal",
  width = 520,
  animate = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const plate = CHAPTER_PLATES[color];
  const [x0, y0, x1, y1] = plate.bbox;
  const k = width / (x1 - x0);
  const height = (y1 - y0) * k;
  const p = animate ? spring({ frame, fps, config: { damping: 16, stiffness: 140 } }) : 1;
  // 文字区：左边距 19%，右侧留出斜切部分（宽度不超过 66%）
  const titleSize = Math.min(height * 0.42, (width * 0.66) / Math.max(title.length, 1));

  return (
    <div style={{ position: "relative", width, height, transform: `translateX(${(1 - p) * -width * 1.2}px)`, opacity: p }}>
      <CardSfx enabled={animate} cues={[{at: 0, action: 'swipe' as const, sound: 'text-air'}]} />
      <Img
        src={staticFile(plate.file)}
        style={{ position: "absolute", left: -x0 * k, top: -y0 * k, width: plate.w * k, maxWidth: "none" }}
      />
      <div
        style={{
          position: "absolute",
          left: width * 0.19,
          top: 0,
          bottom: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: height * 0.06,
          color: "#FFFFFF",
        }}
      >
        <div style={{ fontFamily: FONTS.heading, fontSize: titleSize, fontWeight: 900, lineHeight: 1, letterSpacing: titleSize * 0.08, whiteSpace: "nowrap" }}>
          {title}
        </div>
        {subtitle && <div style={{ fontFamily: FONTS.accent, fontSize: height * 0.085, fontWeight: 900, letterSpacing: height * 0.03, whiteSpace: "nowrap", opacity: 0.92 }}>
          {subtitle}
        </div>}
      </div>
    </div>
  );
};

export default ChapterTitle;
