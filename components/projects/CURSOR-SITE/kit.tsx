// 指尖工坊介绍片的基础件：皮肤光标、浏览器窗口、按网站 CSS 复刻的站点界面。
// 光标素材来自安装包：奶蛙/可莉 GIF 转成的 12 帧雪碧图（80ms/帧），老吴取包内 runtime/128 PNG。
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FONTS } from "../../ui-kit/fonts";
import { CATALOG, f, hotspot, SkinId, StateId } from "./data";

export const ORANGE = "#F07A1A"; // youiz fredtalk-spec 浅底强调色
export const ORANGE_SOFT = "#FFC48A"; // 深底强调色
export const SITE = { bg: "#111111", panel: "#202020", line: "#2c2c2c", text: "#fcfbf8", muted: "#c9c9c6", yellow: "#ffe27f", cream: "#faf9f5" };
export const SITE_FONT = `"Microsoft YaHei", "PingFang SC", system-ui, sans-serif`; // 网站 styles.css 的字体栈

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const EASE = Easing.bezier(0.22, 1, 0.36, 1);
export const tw = (frame: number, s0: number, s1: number, a: number, b: number, easing = EASE) =>
  interpolate(frame, [f(s0), f(s1)], [a, b], { ...clamp, easing });
export const pop = (frame: number, at: number, fps: number, damping = 13) =>
  spring({ frame: frame - f(at), fps, config: { damping, stiffness: 170, mass: 0.8 } });
// 关键帧路径：[秒, x, y]，段间 inOut 缓动
export const pathAt = (frame: number, keys: [number, number, number][]) => {
  const t = keys.map((k) => f(k[0]));
  const o = { ...clamp, easing: Easing.inOut(Easing.cubic) };
  return { x: interpolate(frame, t, keys.map((k) => k[1]), o), y: interpolate(frame, t, keys.map((k) => k[2]), o) };
};
export const Show: React.FC<{ from: number; to: number; children: React.ReactNode }> = ({ from, to, children }) => {
  const frame = useCurrentFrame();
  return frame >= f(from) && frame < f(to) ? <>{children}</> : null;
};

// —— 光标 ——
const ONLY_NORMAL: SkinId[] = ["chiikawa", "line-dog"]; // 这两套只取了网站的 normal.gif

export const SkinSprite: React.FC<{ skin: SkinId; state?: StateId; size: number; style?: React.CSSProperties }> = ({ skin, state = "normal", size, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (skin === "default") return <DefaultArrow size={size * 0.42} style={style} />;
  if (skin === "laowu") return <Img src={staticFile(`cursor/skins/laowu/${state}.png`)} style={{ width: size, height: size, display: "block", ...style }} />;
  const st = ONLY_NORMAL.includes(skin) ? "normal" : state;
  const idx = Math.floor(((frame / fps) * 1000) / 80) % 12;
  return (
    <div
      style={{
        width: size,
        height: size,
        backgroundImage: `url(${staticFile(`cursor/skins/${skin}/${st}.png`)})`,
        backgroundSize: `${size * 12}px ${size}px`,
        backgroundPosition: `${-idx * size}px 0`,
        ...style,
      }}
    />
  );
};

// Windows 默认白箭头（热点在尖端）
export const DefaultArrow: React.FC<{ size: number; style?: React.CSSProperties }> = ({ size, style }) => (
  <svg width={size} height={size * 1.6} viewBox="0 0 20 32" style={{ display: "block", overflow: "visible", filter: "drop-shadow(1px 2px 2px rgba(0,0,0,.35))", ...style }}>
    <path d="M1 1 L1 24 L6.5 18.6 L10.3 27.6 L14 26 L10.3 17.2 L18 17.2 Z" fill="#fff" stroke="#000" strokeWidth="1.4" strokeLinejoin="round" />
  </svg>
);

// 屏幕上的鼠标：x/y 是热点位置
export const Cursor: React.FC<{ skin: SkinId; state?: StateId; x: number; y: number; size?: number; scale?: number }> = ({ skin, state = "normal", x, y, size = 112, scale = 1 }) => {
  const [hx, hy] = skin === "default" ? [0, 0] : hotspot(skin, state);
  return (
    <div style={{ position: "absolute", left: x - hx * size, top: y - hy * size, transform: `scale(${scale})`, transformOrigin: `${hx * size}px ${hy * size}px`, zIndex: 50, pointerEvents: "none" }}>
      <SkinSprite skin={skin} state={state} size={size} />
    </div>
  );
};

// 点击涟漪
export const ClickRing: React.FC<{ x: number; y: number; at: number }> = ({ x, y, at }) => {
  const frame = useCurrentFrame();
  const p = (frame - f(at)) / 24;
  if (p < 0 || p > 1) return null;
  const r = 14 + p * 46;
  return <div style={{ position: "absolute", left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: "50%", border: `4px solid ${ORANGE}`, opacity: 1 - p, zIndex: 49 }} />;
};

// —— 窗口 ——
export const BrowserWindow: React.FC<{
  x: number; y: number; w: number; h: number; url?: string; designW?: number; enterAt?: number; children: React.ReactNode;
}> = ({ x, y, w, h, url = "cursor.douyouai.xyz", designW = 1440, enterAt, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = enterAt === undefined ? 1 : pop(frame, enterAt, fps, 16);
  const bar = 54;
  const s = w / designW;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 22, overflow: "hidden", background: "#fff", boxShadow: "0 32px 60px rgba(30,30,40,.22), 0 4px 14px rgba(0,0,0,.08)", transform: `translateY(${(1 - p) * 90}px) scale(${0.94 + 0.06 * p})`, opacity: Math.min(1, p * 1.6) }}>
      <div style={{ height: bar, background: "#F1F1F3", display: "flex", alignItems: "center", padding: "0 22px", gap: 10, borderBottom: "1px solid #e2e2e6" }}>
        {["#F07A1A", "#c8c8cc", "#e4e4e8"].map((c) => <div key={c} style={{ width: 15, height: 15, borderRadius: "50%", background: c }} />)}
        <div style={{ marginLeft: 26, flex: 1, maxWidth: 560, height: 34, borderRadius: 17, background: "#fff", border: "1px solid #e0e0e4", display: "flex", alignItems: "center", gap: 10, padding: "0 16px", fontFamily: FONTS.accent, fontSize: 19, color: "#333" }}>
          <svg width="14" height="16" viewBox="0 0 14 16"><rect x="1" y="7" width="12" height="8" rx="2" fill="#666" /><path d="M4 7V5a3 3 0 0 1 6 0v2" stroke="#666" strokeWidth="2" fill="none" /></svg>
          {url}
        </div>
      </div>
      <div style={{ position: "relative", width: designW, height: (h - bar) / s, transform: `scale(${s})`, transformOrigin: "0 0", overflow: "hidden" }}>{children}</div>
    </div>
  );
};

// —— 站点界面（按 styles.css / popular.css 的颜色、字号、圆角复刻） ——
export const SiteHeader: React.FC<{ active: "home" | "popular" }> = ({ active }) => (
  <div style={{ height: 150, position: "relative", fontFamily: SITE_FONT, color: SITE.text }}>
    <div style={{ position: "absolute", left: 40, top: 30, display: "flex", alignItems: "center", gap: 14 }}>
      <Img src={staticFile("cursor/site/logo-nav.png")} style={{ width: 44, height: 44 }} />
      <span style={{ fontSize: 30, fontWeight: 800, letterSpacing: 1 }}>指尖工坊</span>
    </div>
    <div style={{ position: "absolute", right: 40, top: 30, display: "flex", alignItems: "center", gap: 28, fontSize: 21 }}>
      <span>关于</span>
      <span style={{ background: SITE.cream, color: "#141414", fontWeight: 700, padding: "12px 26px", borderRadius: 14 }}>浏览鼠标</span>
    </div>
    <div style={{ position: "absolute", left: "50%", top: 92, transform: "translateX(-50%)", display: "flex", background: "#1c1c1c", border: "1px solid #2e2e2e", borderRadius: 26, padding: 4, fontSize: 21 }}>
      {[["home", "首页"], ["popular", "热门鼠标"], ["c", "分类"], ["h", "安装帮助"]].map(([id, t]) => (
        <span key={id} style={{ padding: "9px 40px", borderRadius: 22, background: active === id ? SITE.cream : "transparent", color: active === id ? "#141414" : SITE.text, fontWeight: active === id ? 800 : 400 }}>{t}</span>
      ))}
    </div>
  </div>
);

export const cardImage = (id: string) => staticFile(`cursor/site/cards/${id}.png`);
export const catalogOf = (name: string) => CATALOG.find((c) => c.name === name)!;

export const Pill: React.FC<{ children: React.ReactNode; dark?: boolean; style?: React.CSSProperties }> = ({ children, dark, style }) => (
  <div style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "12px 26px", borderRadius: 999, background: dark ? "#16161a" : "rgba(255,255,255,.86)", color: dark ? "#fff" : "#1d1d22", fontFamily: FONTS.heading, fontSize: 30, boxShadow: "0 10px 26px rgba(30,30,40,.12)", ...style }}>{children}</div>
);

export const Stage: React.FC<{ children: React.ReactNode }> = ({ children }) => <AbsoluteFill style={{ fontFamily: FONTS.heading }}>{children}</AbsoluteFill>;
