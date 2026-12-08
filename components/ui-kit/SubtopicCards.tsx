import {CardSfx} from './CardSfx';
import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONTS } from "./fonts";

// 小类进度卡：左侧大字写大类标题，右侧一排竖卡是它下面的小类。
// 红卡 = 还没讲，黄卡 = 已经讲到。每讲到一个小类，对应的卡由红变黄。
// 规范见 library/ui-kit/README.md 第 4 节；参考图在 library/ui-kit/subtopic-cards/。
// 用 CSS 画，不用 PNG：卡片数量可变（2–5），颜色能逐张动画切换，边缘也没有抠图毛边。

const PLATE = {
  border: "#E0165A",
  glow: "rgba(224, 22, 90, 0.45)",
  from: "#97124A", // 左上
  to: "#4E011C", // 右下
};
const YELLOW = { from: "#FCF490", to: "#F1DA06", bar: "rgba(150, 120, 0, 0.14)", barLight: "rgba(255, 255, 255, 0.35)", circle: "rgba(150, 120, 0, 0.16)", text: "#4E011C" };
const RED = { from: "#C94A74", to: "#8C2C44", bar: "rgba(60, 0, 20, 0.16)", barLight: "rgba(60, 0, 20, 0.16)", circle: "rgba(60, 0, 20, 0.2)", text: "rgba(255, 255, 255, 0.72)" };

export interface Subtopic {
  name: string; // 小类名，写在卡片底栏，建议 2–6 字
  label?: string; // 卡片顶栏小字，默认 01/02/03
  icon?: React.ReactNode; // 圆形区内容，默认显示序号
  litAt?: number; // 变黄的帧（相对本组件），来自动作表里这个小类的触发词；不填就一直是红卡
}

interface SubtopicCardsProps {
  title: string; // 左侧大类标题（一级标题），大字号，可用 \n 换行
  items: Subtopic[];
  width?: number; // 整块底板宽度（px，1080p），高度按比例
  mode?: "progress" | "focus"; // progress：讲过的保持黄色；focus：只有正在讲的那张黄
}

const Card: React.FC<{ item: Subtopic; index: number; lit: number; w: number; h: number }> = ({ item, index, lit, w, h }) => {
  const r = w * 0.045;
  const inset = w * 0.056;
  const bar = (top: boolean, light: boolean, color: string, text: string, size: number) => (
    <div
      style={{
        position: "absolute",
        left: inset,
        right: inset,
        [top ? "top" : "bottom"]: inset * 0.8,
        height: top ? h * 0.085 : h * 0.125,
        borderRadius: r * 0.6,
        background: light ? (lit > 0.5 ? YELLOW.barLight : RED.barLight) : color,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: text,
        fontFamily: top ? FONTS.accent : FONTS.heading,
        fontSize: size,
        fontWeight: top ? 700 : 900,
        letterSpacing: size * 0.06,
        whiteSpace: "nowrap",
      }}
    >
      {top ? item.label ?? String(index + 1).padStart(2, "0") : item.name}
    </div>
  );
  const face = (c: typeof YELLOW, opacity: number, light: boolean) => (
    <div
      style={{
        position: "absolute",
        inset: 0,
        opacity,
        borderRadius: r,
        background: `linear-gradient(135deg, ${c.from}, ${c.to})`,
        boxShadow: `inset 1px 1px 0 rgba(255,255,255,${light ? 0.7 : 0.25})`,
      }}
    >
      {bar(true, false, c.bar, c.text, h * 0.045)}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "47%",
          width: w * 0.7,
          height: w * 0.7,
          transform: "translate(-50%, -50%)",
          borderRadius: "50%",
          background: c.circle,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: c.text,
          fontFamily: FONTS.accent,
          fontSize: w * 0.3,
          fontWeight: 900,
        }}
      >
        {item.icon ?? index + 1}
      </div>
      {bar(false, light, c.bar, c.text, Math.min(h * 0.07, (w * 0.8) / Math.max(item.name.length, 1)))}
    </div>
  );
  return (
    <div
      style={{
        position: "relative",
        width: w,
        height: h,
        transform: `scale(${1 + 0.05 * Math.sin(Math.min(lit, 1) * Math.PI)})`,
        boxShadow: `0 ${h * 0.03}px ${h * 0.06}px rgba(30, 0, 10, 0.55)`,
        borderRadius: r,
      }}
    >
      {face(RED, 1, false)}
      {face(YELLOW, lit, true)}
    </div>
  );
};

export const SubtopicCards: React.FC<SubtopicCardsProps> = ({ title, items, width = 1600, mode = "progress" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const height = width * 0.325;
  const n = Math.max(items.length, 1);
  // 卡片区：从 31% 到右边留 3.8%；3 张时卡宽约为底板的 19.4%，张数多了等比缩小
  const areaL = width * 0.31;
  const areaW = width * (1 - 0.31 - 0.038);
  const gapRatio = 0.183; // 卡间距 / 卡宽
  const cardW = Math.min(width * 0.194, areaW / (n + (n - 1) * gapRatio));
  const cardH = cardW * 1.42;
  const gap = cardW * gapRatio;
  const cardsW = n * cardW + (n - 1) * gap;

  const enter = spring({ frame, fps, config: { damping: 18, stiffness: 140 } });
  const litValue = (i: number) => {
    const at = items[i].litAt;
    if (at === undefined) return 0;
    const on = interpolate(frame, [at, at + 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    if (mode === "progress") return on;
    const next = items.slice(i + 1).find((x) => x.litAt !== undefined)?.litAt;
    const off = next === undefined ? 0 : interpolate(frame, [next, next + 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    return on * (1 - off);
  };
  const lines = title.split("\n");
  const titleSize = Math.min(height * (lines.length > 1 ? 0.2 : 0.26), (width * 0.22) / Math.max(...lines.map((l) => l.length), 1));

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        borderRadius: height * 0.06,
        border: `${Math.max(2, width * 0.0015)}px solid ${PLATE.border}`,
        background: `linear-gradient(160deg, ${PLATE.from} 0%, ${PLATE.to} 60%, #3E0016 100%)`,
        boxShadow: `0 0 ${height * 0.08}px ${PLATE.glow}`,
        opacity: enter,
        transform: `translateY(${(1 - enter) * 40}px)`,
      }}
    >
      <CardSfx cues={[{at: 0, action: 'pop' as const, sound: 'soft-card'}, ...items.flatMap(item => item.litAt === undefined ? [] : [{at: item.litAt, action: 'merge' as const, sound: 'ui-tick' as const}])]} />
      <div
        style={{
          position: "absolute",
          left: width * 0.04,
          width: width * 0.23,
          top: 0,
          bottom: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          color: "#FFFFFF",
          fontFamily: FONTS.heading,
          fontSize: titleSize,
          fontWeight: 900,
          lineHeight: 1.15,
          letterSpacing: titleSize * 0.05,
        }}
      >
        {lines.map((l, i) => (
          <div key={i} style={{ whiteSpace: "nowrap" }}>
            {l}
          </div>
        ))}
      </div>
      {/* 竖分隔线，两端渐隐 */}
      <div
        style={{
          position: "absolute",
          left: width * 0.272,
          top: height * 0.18,
          bottom: height * 0.18,
          width: Math.max(2, width * 0.0012),
          background: "linear-gradient(to bottom, transparent, rgba(255,220,230,0.9), transparent)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: areaL + (areaW - cardsW) / 2,
          top: (height - cardH) / 2,
          display: "flex",
          gap,
        }}
      >
        {items.map((item, i) => (
          <Card key={i} item={item} index={i} lit={litValue(i)} w={cardW} h={cardH} />
        ))}
      </div>
    </div>
  );
};

export default SubtopicCards;
