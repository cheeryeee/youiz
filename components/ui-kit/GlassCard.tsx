import {CardSfx} from './CardSfx';
import React from "react";
import { FONTS } from "./fonts";

// 玻璃类别卡（代码复刻版）：渐变磨砂卡，左侧图标、右侧文字，轻微倾角。
// 5 种配色对应不同图标含义，同屏并列多个类别/要点时用。CSS 画，不再贴 PNG。
// 原 PNG 版已废弃；签名保持不变（n/width/text/size/style），老用法无需改动。
// 规范见 library/ui-kit/README.md 第 2 节；参考图 library/ui-kit/glass-cards/。

type Spec = { from: string; to: string; icon: string; aspect: number; tilt: number };

// 配色取自原 5 张卡；aspect = 宽/高（沿用原卡身比例，布局不跳）
export const CARDS: Record<1 | 2 | 3 | 4 | 5, Spec> = {
  1: { from: "#7B5CC4", to: "#E0457A", icon: "✦", aspect: 2.77, tilt: 1.5 }, // 紫玫：调节/星光 → 风格、封面、美化
  2: { from: "#F59E2E", to: "#E8641C", icon: "▶", aspect: 2.58, tilt: -2 }, // 橙金：播放 → 视频、动画
  3: { from: "#E06B5C", to: "#A81E3C", icon: "▤", aspect: 2.74, tilt: 2 }, // 珊瑚：档案盒 → 素材、案例、资料
  4: { from: "#16C6C4", to: "#0C7FB0", icon: "✓", aspect: 2.37, tilt: -4.5 }, // 青蓝：对勾 → 完成、结果
  5: { from: "#8A3CE0", to: "#B41EDC", icon: "〜", aspect: 2.46, tilt: -1.5 }, // 紫色：流线 → 流程、时间轴、字幕
};

export const glassHeight = (n: keyof typeof CARDS, width: number) => width / CARDS[n].aspect;

export const GlassCard: React.FC<{
  n: keyof typeof CARDS;
  width: number;
  text: React.ReactNode;
  size?: number;
  style?: React.CSSProperties;
}> = ({ n, width, text, size, style }) => {
  const s = CARDS[n];
  const height = width / s.aspect;
  const r = height * 0.18;
  const iconBox = height * 0.56;

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        borderRadius: r,
        overflow: "hidden",
        transform: `rotate(${s.tilt}deg)`,
        background: `linear-gradient(135deg, ${s.from} 0%, ${s.to} 100%)`,
        border: "1px solid rgba(255,255,255,0.35)",
        boxShadow: `0 ${height * 0.08}px ${height * 0.16}px rgba(0,0,0,0.4), inset 0 2px 2px rgba(255,255,255,0.4)`,
        fontFamily: FONTS.heading,
        ...style,
      }}
    >
      <CardSfx cues={[{at: 0, action: 'pop' as const, sound: 'glass-tap'}]} />
      {/* 玻璃高光：左上斜向亮条 */}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(150deg, rgba(255,255,255,0.28) 0%, transparent 38%)", pointerEvents: "none" }} />
      {/* 左侧图标圆 */}
      <div
        style={{
          position: "absolute",
          left: height * 0.2,
          top: "50%",
          transform: "translateY(-50%)",
          width: iconBox,
          height: iconBox,
          borderRadius: "50%",
          background: "rgba(255,255,255,0.22)",
          border: "2px solid rgba(255,255,255,0.5)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: iconBox * 0.52,
          color: "#FFFFFF",
          boxShadow: "inset 0 2px 6px rgba(255,255,255,0.4)",
        }}
      >
        {s.icon}
      </div>
      {/* 右侧文字区 */}
      <div
        style={{
          position: "absolute",
          left: height * 0.2 + iconBox + height * 0.14,
          right: height * 0.16,
          top: 0,
          bottom: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          fontSize: size ?? height * 0.3,
          fontWeight: 900,
          color: "#FFFFFF",
          lineHeight: 1.15,
          textShadow: "0 2px 0 rgba(0,0,0,.28), 0 0 18px rgba(0,0,0,.3)",
        }}
      >
        {text}
      </div>
    </div>
  );
};

export default GlassCard;
