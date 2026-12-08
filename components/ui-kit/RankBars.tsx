import {CardSfx} from './CardSfx';
import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONTS } from "./fonts";
import { CHROME, CornerBrackets, Ornament } from "./chrome";

// 排行榜条形图：排名 + 图标 + 名称/副标题 + 数值，条长按数值占比，第一名金色发光。
// 条从左生长（spring），数值等宽字体滚动到终值。规范见 library/ui-kit/README.md 第 6 节。

export interface RankItem {
  name: string;
  sub?: string; // 副标题，灰、全大写
  value: number; // 数值（决定条长和滚动终值）
  unit?: string; // 数值后缀，如 "" / "k"
  icon?: React.ReactNode; // 图标圆内容
}

interface RankBarsProps {
  title?: string;
  subtitle?: string;
  items: RankItem[]; // 已按从大到小排好
  width: number;
  height?: number;
  note?: string; // 左下角注释，如"单位：千星"
  source?: string; // 右下角来源
  animateFrom?: number | null;
}

const MONO = "'SF Mono','Consolas','Roboto Mono',monospace";

export const RankBars: React.FC<RankBarsProps> = ({ title, subtitle, items, width, height, note, source, animateFrom = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const h = height ?? width * 0.5;
  const pad = width * 0.03;
  const headH = title ? h * 0.22 : h * 0.04;
  const rowH = (h - headH - pad) / items.length;
  const max = Math.max(...items.map((i) => i.value));
  const barL = width - pad * 2 - width * 0.14; // 条区左起点留给排名+图标
  const x0 = pad + width * 0.14;

  return (
    <div
      style={{
        position: "relative",
        width,
        height: h,
        borderRadius: width * 0.02,
        background: `linear-gradient(160deg, #262b36, ${CHROME.panel} 60%, #171b22)`,
        border: "2px solid rgba(255,255,255,0.1)",
        boxShadow: "0 24px 60px rgba(0,0,0,0.5)",
        overflow: "hidden",
        fontFamily: FONTS.heading,
        boxSizing: "border-box",
      }}
    >
      <CardSfx enabled={animateFrom !== null} cues={items.map((_, i) => ({at: (animateFrom ?? 0) + 8 + i * 5, action: 'pop' as const, sound: 'data-tick'}))} />
      {title && (
        <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.04, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <Ornament width={70} />
            <div style={{ fontStyle: "italic", fontWeight: 900, fontSize: h * 0.085, color: "#fff", letterSpacing: 2 }}>{title}</div>
            <Ornament width={70} />
          </div>
          {subtitle && <div style={{ fontFamily: FONTS.accent, fontWeight: 400, fontSize: h * 0.034, letterSpacing: h * 0.014, color: "rgba(255,255,255,0.4)" }}>{subtitle.toUpperCase()}</div>}
        </div>
      )}

      {items.map((it, i) => {
        const top = headH + i * rowH;
        const first = i === 0;
        const land = (animateFrom ?? 0) + 8 + i * 5;
        const p = animateFrom == null ? 1 : spring({ frame: frame - land, fps, config: { damping: 18, stiffness: 120 } });
        const len = (it.value / max) * barL * p;
        const shownVal = animateFrom == null ? it.value : interpolate(frame, [land, land + 20], [0, it.value], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        const valStr = (Number.isInteger(it.value) ? Math.round(shownVal) : shownVal.toFixed(1)) + (it.unit ?? "");
        const col = first ? CHROME.gold : CHROME.greyBar;
        return (
          <div key={i} style={{ position: "absolute", left: 0, right: 0, top, height: rowH, display: "flex", alignItems: "center" }}>
            {/* 排名 */}
            <div style={{ position: "absolute", left: pad, width: width * 0.05, textAlign: "center", fontStyle: "italic", fontWeight: 900, fontSize: rowH * 0.5, color: first ? CHROME.gold : "rgba(255,255,255,0.35)" }}>{i + 1}</div>
            {/* 条 */}
            <div
              style={{
                position: "absolute",
                left: x0,
                top: rowH * 0.18,
                height: rowH * 0.64,
                width: Math.max(len, rowH * 0.64),
                borderRadius: rowH * 0.32,
                background: first ? `linear-gradient(90deg, ${CHROME.gold}, ${CHROME.goldDeep})` : `linear-gradient(90deg, #3a3e49, ${CHROME.greyBar})`,
                boxShadow: first ? `0 0 ${rowH * 0.3}px rgba(248,199,112,0.55)` : "none",
                display: "flex",
                alignItems: "center",
              }}
            >
              {/* 图标圆 */}
              <div style={{ width: rowH * 0.64, height: rowH * 0.64, borderRadius: "50%", background: first ? "#fff" : "#4a4e58", display: "flex", alignItems: "center", justifyContent: "center", fontSize: rowH * 0.3, color: first ? "#111" : "#cfd3da", fontWeight: 900, flexShrink: 0, border: first ? "2px solid #fff" : "none" }}>{it.icon}</div>
            </div>
            {/* 名称 + 数值：第一名在金条内，其余在条右端外侧，名称与数值并排 */}
            <div style={{ position: "absolute", left: first ? x0 + rowH * 0.9 : x0 + Math.max(len, rowH * 0.64) + 24, top: "50%", transform: "translateY(-50%)", display: "flex", alignItems: "center", gap: rowH * 0.22, ...(first ? { right: pad + rowH * 0.4 } : {}) }}>
              <div>
                <div style={{ fontStyle: "italic", fontWeight: 900, fontSize: rowH * 0.28, color: first ? "#2a1e00" : "#fff" }}>{it.name}</div>
                {it.sub && <div style={{ fontFamily: FONTS.accent, fontWeight: 500, fontSize: rowH * 0.16, letterSpacing: 1, color: first ? "rgba(40,30,0,0.7)" : "rgba(255,255,255,0.4)" }}>{it.sub.toUpperCase()}</div>}
              </div>
              <div style={{ ...(first ? { marginLeft: "auto" } : {}), fontFamily: MONO, fontStyle: "italic", fontWeight: 900, fontSize: rowH * 0.4, color: first ? "#2a1e00" : "#fff" }}>{valStr}</div>
            </div>
          </div>
        );
      })}

      {note && <div style={{ position: "absolute", left: pad, bottom: pad * 0.5, fontFamily: FONTS.accent, fontSize: h * 0.03, color: "rgba(255,255,255,0.4)" }}>{note}</div>}
      {source && <div style={{ position: "absolute", right: pad, bottom: pad * 0.5, fontFamily: FONTS.accent, fontStyle: "italic", fontSize: h * 0.03, color: "rgba(255,255,255,0.3)" }}>{source}</div>}
      <CornerBrackets color="rgba(255,255,255,0.18)" size={h * 0.06} inset={pad * 0.6} corners={["bl"]} />
    </div>
  );
};

export default RankBars;
