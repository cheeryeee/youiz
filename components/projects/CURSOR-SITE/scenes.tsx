// 指尖工坊介绍片的七个场景。时间只引用 data.ts 的 T / SCENES，坐标为 1920×1080 舞台。
import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FONTS } from "../../ui-kit/fonts";
import { CATALOG, f, PACKAGE, SkinId, StateId, STATES, T } from "./data";
import {
  BrowserWindow, cardImage, ClickRing, Cursor, DefaultArrow, ORANGE, pathAt, Pill, pop, SITE, SITE_FONT, SiteHeader, SkinSprite, tw,
} from "./kit";

// 浏览器窗口统一位置；站点内容按 1440 设计宽缩放
const WIN = { x: 200, y: 70, w: 1520, h: 800 };
const S = WIN.w / 1440;
const toStage = (cx: number, cy: number, scroll = 0) => ({ x: WIN.x + cx * S, y: WIN.y + 54 + (cy - scroll) * S });

// ———————————————————— 01 开场：系统默认白箭头 ————————————————————
export const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = pop(frame, 0.1, fps, 11);
  const bob = Math.sin(frame / 22) * 8;
  const tag = pop(frame, T.baiseJiantou, fps, 10);
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
      <div style={{ transform: `translateY(${(1 - p) * -160 + bob - 60}px) scale(${0.6 + 0.4 * p}) rotate(${(1 - p) * -14}deg)`, opacity: Math.min(1, p * 2) }}>
        <DefaultArrow size={170} style={{ filter: "drop-shadow(10px 22px 22px rgba(20,20,30,.28))" }} />
      </div>
      <div style={{ position: "absolute", top: 690, transform: `scale(${0.4 + 0.6 * tag})`, opacity: Math.min(1, tag * 2) }}>
        <Pill dark>系统默认 · <span style={{ color: "#FFC48A" }}>白色箭头</span></Pill>
      </div>
    </AbsoluteFill>
  );
};

// ———————————————————— 02 网站首页 ————————————————————
const HOME_CARDS: { name: string; skin: SkinId; color: string }[] = [
  { name: "线条小狗", skin: "line-dog", color: "#c8dcd6" },
  { name: "老吴日常", skin: "laowu", color: "#ffca7e" },
  { name: "奶蛙", skin: "milkfrog", color: "#c8dcd6" },
  { name: "可莉", skin: "klee", color: "#eed8d2" },
  { name: "吉伊卡哇", skin: "chiikawa", color: "#e9e0bd" },
];
const HOME_BTN = { cx: 600, cy: 422 }; // “浏览热门鼠标”按钮中心（内容坐标）

const SiteHome: React.FC = () => {
  const frame = useCurrentFrame();
  const spin = frame / 140; // 轮播缓慢转动
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 85%, #1d2a33 0%, ${SITE.bg} 60%)`, fontFamily: SITE_FONT, color: SITE.text }}>
      <SiteHeader active="home" />
      <div style={{ textAlign: "center", marginTop: 14 }}>
        <div style={{ fontSize: 21 }}>Windows 10 / 11 · 免费鼠标主题</div>
        <div style={{ fontSize: 58, lineHeight: "64px", fontWeight: 800, marginTop: 14 }}>换一个鼠标<br />也换一种桌面心情</div>
        <div style={{ fontSize: 21, color: "#e9e9e5", marginTop: 12 }}>发现好看的鼠标皮肤，预览八种状态，免费下载并一键安装。</div>
        <div style={{ display: "flex", justifyContent: "center", gap: 28, marginTop: 20 }}>
          <span style={{ width: 212, height: 54, lineHeight: "54px", borderRadius: 16, background: SITE.yellow, color: "#141414", fontSize: 22, fontWeight: 700 }}>浏览热门鼠标</span>
          <span style={{ width: 212, height: 54, lineHeight: "52px", borderRadius: 16, border: "1px solid #f3f2ed", fontSize: 22, fontWeight: 700 }}>查看安装方法</span>
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 478, height: 220, perspective: 1100, display: "flex", justifyContent: "center" }}>
        {HOME_CARDS.map((c, i) => {
          const a = (i - 2) * 0.62 - Math.sin(spin) * 0.12;
          return (
            <div key={c.name} style={{ position: "absolute", left: 720 - 105 + Math.sin(a) * 430, top: 8, width: 210, height: 210, borderRadius: 18, background: c.color, transform: `rotateY(${-a * 52}deg) scale(${1 - Math.abs(a) * 0.14})`, zIndex: 10 - Math.abs(i - 2), boxShadow: "0 18px 30px rgba(0,0,0,.4)", overflow: "hidden" }}>
              <div style={{ position: "absolute", left: 14, top: 10, fontSize: 20, fontWeight: 800, color: "#1b1b1b" }}>{c.name}</div>
              <SkinSprite skin={c.skin} size={150} style={{ position: "absolute", left: 30, top: 44 }} />
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

export const Home: React.FC = () => {
  const frame = useCurrentFrame();
  const btn = toStage(HOME_BTN.cx, HOME_BTN.cy);
  const c = pathAt(frame, [[3.5, 1480, 760], [4.6, 1180, 520], [5.7, btn.x + 40, btn.y + 26], [6.25, btn.x, btn.y]]);
  const press = 1 - 0.12 * Math.max(0, 1 - Math.abs(frame - f(6.3)) / 5);
  const free = tw(frame, T.mianfei, T.mianfei + 0.3, 0, 1);
  return (
    <>
      <BrowserWindow {...WIN} enterAt={3.35}><SiteHome /></BrowserWindow>
      <div style={{ position: "absolute", left: WIN.x + 40, top: WIN.y - 40 + 0, opacity: free, transform: `translateY(${(1 - free) * 20}px)` }}>
        <Pill style={{ fontSize: 28 }}>免费下载 · <span style={{ color: ORANGE }}>一键安装</span></Pill>
      </div>
      <ClickRing x={btn.x} y={btn.y} at={6.3} />
      <Cursor skin="default" x={c.x} y={c.y} scale={press} />
    </>
  );
};

// ———————————————————— 03 热门鼠标：九套皮肤 ————————————————————
const COL_W = 408, IMG_H = 230, CARD_H = 330, GAP = 28, GRID_TOP = 360;
const cardPos = (i: number) => ({ cx: 80 + (i % 3) * (COL_W + GAP), cy: GRID_TOP + Math.floor(i / 3) * (CARD_H + GAP) });
const SKIN_OF: Record<string, SkinId> = { "dynamic-chiikawa": "chiikawa", "dynamic-line-dog": "line-dog", "dynamic-milk-frog": "milkfrog", "dynamic-klee": "klee", "orange-cat": "laowu" };
const HOVER = [
  { id: "dynamic-chiikawa", from: T.jiyikawa - 0.15, to: T.xiantiao - 0.5 },
  { id: "dynamic-line-dog", from: T.xiantiao - 0.1, to: 99 },
];

const SitePopular: React.FC<{ scroll: number; hovered: string | null }> = ({ scroll, hovered }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: SITE.bg, fontFamily: SITE_FONT, color: SITE.text }}>
      <div style={{ transform: `translateY(${-scroll}px)` }}>
        <SiteHeader active="popular" />
        <div style={{ position: "absolute", left: 80, top: 170 }}>
          <div style={{ fontSize: 44, fontWeight: 800 }}>热门鼠标</div>
          <div style={{ fontSize: 20, color: SITE.muted, marginTop: 6 }}>精选 Windows 鼠标主题，预览后免费下载</div>
        </div>
        <div style={{ position: "absolute", right: 80, top: 186, width: 360, height: 50, borderRadius: 14, background: SITE.panel, border: `1px solid ${SITE.line}`, color: "#8a8a88", fontSize: 19, lineHeight: "48px", paddingLeft: 20 }}>搜索鼠标主题</div>
        <div style={{ position: "absolute", left: 80, top: 284, display: "flex", gap: 12, fontSize: 18 }}>
          {["全部", "萌宠", "像素", "可爱", "简约", "搞怪"].map((t, i) => (
            <span key={t} style={{ padding: "7px 20px", borderRadius: 18, background: i === 0 ? SITE.cream : SITE.panel, color: i === 0 ? "#141414" : SITE.text, fontWeight: i === 0 ? 700 : 400 }}>{t}</span>
          ))}
          <span style={{ marginLeft: 24, color: SITE.muted, lineHeight: "36px" }}>9 个主题</span>
        </div>
        {CATALOG.map((c, i) => {
          const { cx, cy } = cardPos(i);
          const p = pop(frame, T.jiutao + i * 0.09, fps, 14);
          const on = hovered === c.id;
          const skin = SKIN_OF[c.id];
          return (
            <div key={c.id} style={{ position: "absolute", left: cx, top: cy, width: COL_W, height: CARD_H, borderRadius: 20, background: SITE.panel, border: `${on ? 3 : 1}px solid ${on ? ORANGE : SITE.line}`, overflow: "hidden", opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * 40 + (on ? -8 : 0)}px) scale(${on ? 1.03 : 1})`, boxShadow: on ? "0 22px 40px rgba(240,122,26,.25)" : "none" }}>
              <div style={{ height: IMG_H, background: c.color, position: "relative", overflow: "hidden" }}>
                <Img src={cardImage(c.id)} style={{ width: "100%", height: "100%", objectFit: "cover", opacity: on ? 0.18 : 1 }} />
                {on && skin && <SkinSprite skin={skin} size={210} style={{ position: "absolute", left: (COL_W - 210) / 2, top: 10 }} />}
              </div>
              <div style={{ padding: "14px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontSize: 26, fontWeight: 800 }}>{c.name} <span style={{ fontSize: 15, fontWeight: 400, padding: "2px 10px", borderRadius: 10, border: "1px solid #555", marginLeft: 6 }}>{c.cat}</span></div>
                  <div style={{ fontSize: 16, color: SITE.muted, marginTop: 6 }}>Windows 10 / 11</div>
                </div>
                <span style={{ background: SITE.yellow, color: "#141414", fontWeight: 700, fontSize: 18, padding: "10px 18px", borderRadius: 12 }}>免费下载</span>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

export const Popular: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / 60;
  const scroll = interpolate(frame, [f(9.4), f(10.2), f(11.6), f(12.1)], [0, 380, 380, 730], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const hovered = HOVER.find((h) => t >= h.from && t < h.to)?.id ?? null;
  const ck = cardPos(4), ld = cardPos(8);
  const a = toStage(ck.cx + 300, ck.cy + 150, 380), b = toStage(ld.cx + 300, ld.cy + 150, 730);
  const c = pathAt(frame, [[6.7, 640, 470], [7.4, 900, 760], [9.6, 1000, 640], [T.jiyikawa - 0.2, a.x, a.y], [11.7, a.x + 10, a.y + 6], [T.xiantiao - 0.15, b.x, b.y], [13.1, b.x - 16, b.y + 10]]);
  return (
    <>
      <BrowserWindow {...WIN} url="cursor.douyouai.xyz/?page=popular"><SitePopular scroll={scroll} hovered={hovered} /></BrowserWindow>
      <Cursor skin="default" x={c.x} y={c.y} />
    </>
  );
};

// ———————————————————— 04 八种状态：奶蛙 / 老吴 / 可莉 ————————————————————
const STATE_SKINS: { skin: SkinId; name: string; from: number }[] = [
  { skin: "milkfrog", name: "奶蛙", from: 13.1 },
  { skin: "laowu", name: "老吴日常", from: T.fugai },
  { skin: "klee", name: "可莉", from: 16.95 },
];
const TILE_W = 330, TILE_H = 300, TGAP = 30, TLEFT = (1920 - (TILE_W * 4 + TGAP * 3)) / 2, TTOP = 220;
const tileAt = (i: number) => ({ x: TLEFT + (i % 4) * (TILE_W + TGAP), y: TTOP + Math.floor(i / 4) * (TILE_H + TGAP) });
const HOVER_START = 15.0, HOVER_STEP = 0.37;

export const States: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const cur = [...STATE_SKINS].reverse().find((s) => t >= s.from)!;
  const flip = STATE_SKINS.slice(1).reduce((m, s) => m * interpolate(frame - f(s.from), [-6, 0, 6], [1, 0.08, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), 1);
  // 切换那一帧之前仍显示上一套，压扁到最窄时换图
  const shown = [...STATE_SKINS].reverse().find((s) => frame >= f(s.from))!;
  const hi = t >= HOVER_START ? Math.min(7, Math.floor((t - HOVER_START) / HOVER_STEP)) : -1;
  const keys: [number, number, number][] = [[13.1, 1700, 960]];
  STATES.forEach((_, i) => { const p = tileAt(i); keys.push([HOVER_START + i * HOVER_STEP, p.x + TILE_W * 0.72, p.y + TILE_H * 0.62]); });
  const c = pathAt(frame, keys);
  const badge = pop(frame, T.bazhong, fps, 10);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 96, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 18 }}>
        {STATE_SKINS.map((s) => (
          <Pill key={s.skin} dark={s === cur} style={{ fontSize: 30, padding: "12px 34px" }}>{s.name}</Pill>
        ))}
        <div style={{ transform: `scale(${0.5 + 0.5 * badge})`, opacity: Math.min(1, badge * 2), marginLeft: 26 }}>
          <Pill style={{ fontSize: 30, background: ORANGE, color: "#fff" }}>8 种状态</Pill>
        </div>
      </div>
      {STATES.map(([id, label], i) => {
        const p = tileAt(i);
        const e = pop(frame, 13.25 + i * 0.07, fps, 14);
        const on = i === hi;
        return (
          <div key={id} style={{ position: "absolute", left: p.x, top: p.y, width: TILE_W, height: TILE_H, borderRadius: 28, background: "rgba(255,255,255,.9)", boxShadow: on ? `0 0 0 4px ${ORANGE}, 0 24px 40px rgba(240,122,26,.22)` : "0 14px 30px rgba(30,30,40,.10)", transform: `translateY(${(1 - e) * 50}px) scale(${(0.85 + 0.15 * e) * (on ? 1.04 : 1)}, ${(0.85 + 0.15 * e) * flip * (on ? 1.04 : 1)})`, opacity: Math.min(1, e * 1.5) }}>
            <SkinSprite skin={shown.skin} state={id as StateId} size={200} style={{ position: "absolute", left: (TILE_W - 200) / 2, top: 26 }} />
            <div style={{ position: "absolute", bottom: 22, width: "100%", textAlign: "center", fontSize: 30, color: on ? ORANGE : "#24242a" }}>{label}</div>
          </div>
        );
      })}
      {hi >= 0 && <Cursor skin={cur.skin} state={STATES[hi][0]} x={c.x} y={c.y} size={104} />}
    </AbsoluteFill>
  );
};

// ———————————————————— 05 下载与安装（奶蛙安装包实际内容） ————————————————————
const DL_BTN = { cx: 1000, cy: 556 }, ZIP_BTN = { cx: 720, cy: 470 };

const SiteDetail: React.FC<{ dialog: number }> = ({ dialog }) => (
  <AbsoluteFill style={{ background: SITE.bg, fontFamily: SITE_FONT, color: SITE.text }}>
    <SiteHeader active="popular" />
    <div style={{ position: "absolute", left: 80, top: 170, display: "grid", gridTemplateColumns: "repeat(4, 150px)", gap: 14 }}>
      {STATES.map(([id, label]) => (
        <div key={id} style={{ width: 150, height: 176, borderRadius: 16, background: "#c8dcd6", textAlign: "center", color: "#1b1b1b" }}>
          <SkinSprite skin="milkfrog" state={id} size={130} style={{ margin: "8px auto 0" }} />
          <div style={{ fontSize: 16 }}>{label}</div>
        </div>
      ))}
    </div>
    <div style={{ position: "absolute", left: 800, top: 176, width: 560 }}>
      <div style={{ fontSize: 18, color: SITE.muted }}>热门鼠标 / 萌宠</div>
      <div style={{ fontSize: 60, fontWeight: 800, marginTop: 8 }}>奶蛙</div>
      <div style={{ fontSize: 21, color: "#e9e9e5", marginTop: 6 }}>奶蛙动态鼠标主题，支持八种状态动态预览。</div>
      <div style={{ fontSize: 19, color: SITE.muted, marginTop: 18, lineHeight: "34px" }}>Windows 10 / 11<br />8 种核心状态 · 八种状态动态展示<br />包含恢复安装前鼠标脚本</div>
    </div>
    <div style={{ position: "absolute", left: DL_BTN.cx - 180, top: DL_BTN.cy - 32, width: 360, height: 64, borderRadius: 16, background: SITE.yellow, color: "#141414", fontSize: 23, fontWeight: 800, textAlign: "center", lineHeight: "64px" }}>免费下载 Windows 版</div>
    <div style={{ position: "absolute", left: DL_BTN.cx - 180, top: DL_BTN.cy + 44, fontSize: 17, color: SITE.muted }}>ZIP · 8.76 MB</div>
    {dialog > 0 && (
      <AbsoluteFill style={{ background: `rgba(0,0,0,${0.55 * dialog})` }}>
        <div style={{ position: "absolute", left: 720 - 290, top: 300, width: 580, height: 230, borderRadius: 22, background: "#232323", border: "1px solid #3a3a3a", padding: "28px 34px", transform: `scale(${0.9 + 0.1 * dialog})`, opacity: dialog }}>
          <div style={{ fontSize: 30, fontWeight: 800 }}>奶蛙 Windows 版</div>
          <div style={{ fontSize: 18, color: SITE.muted, marginTop: 10 }}>已导入原始 Windows 安装包，解压后按包内说明安装。</div>
          <div style={{ position: "absolute", left: ZIP_BTN.cx - 430 - 80, top: ZIP_BTN.cy - 300 - 26 - 1, width: 160, height: 52, borderRadius: 14, background: SITE.cream, color: "#141414", fontWeight: 800, fontSize: 20, textAlign: "center", lineHeight: "52px" }}>下载 ZIP</div>
        </div>
      </AbsoluteFill>
    )}
  </AbsoluteFill>
);

const Icon: React.FC<{ kind: "folder" | "ps1" | "zip" }> = ({ kind }) =>
  kind === "folder" ? (
    <svg width="34" height="28" viewBox="0 0 34 28"><path d="M2 4a2 2 0 0 1 2-2h9l3 3h14a2 2 0 0 1 2 2v17a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z" fill="#F6C343" /></svg>
  ) : (
    <svg width="28" height="34" viewBox="0 0 28 34"><path d="M2 2h16l8 8v22H2z" fill={kind === "ps1" ? "#2A5AA8" : "#8B8F98"} /><text x="14" y="26" fontSize="9" fill="#fff" textAnchor="middle" fontFamily="Arial" fontWeight="700">{kind === "ps1" ? "PS" : "ZIP"}</text></svg>
  );

const EXP = { x: 330, y: 150, w: 1260, h: 640 };
const ROW0 = EXP.y + 196, ROW_H = 66;
const MENU = { x: 0, y: 0 };

export const Install: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const dl = toStage(DL_BTN.cx, DL_BTN.cy), zip = toStage(ZIP_BTN.cx, ZIP_BTN.cy);
  const dialog = tw(frame, T.yijian + 0.02, T.yijian + 0.25, 0, 1) * (t < 19.2 ? 1 : 0);
  const prog = tw(frame, 19.2, 19.62, 0, 1);
  const exp = pop(frame, 19.66, fps, 16);
  const psRow = { x: EXP.x + 120, y: ROW0 + ROW_H + 30 };
  MENU.x = psRow.x + 150; MENU.y = psRow.y + 4;
  const menu = tw(frame, T.anzhuang, T.anzhuang + 0.12, 0, 1);
  const runItem = { x: MENU.x + 150, y: MENU.y + 20 + 2 * 54 + 27 };
  const ps = pop(frame, 20.9, fps, 16);
  const CMD = String.raw`.\安装动态鼠标.ps1`;
  const typed = Math.floor(tw(frame, 20.95, 21.2, 0, 1) * CMD.length);
  const done = t >= T.genghuan;
  const swap = pop(frame, T.genghuan + 0.05, fps, 9);
  const c = pathAt(frame, [
    [18.0, 1500, 820], [T.yijian - 0.05, dl.x, dl.y], [18.85, dl.x - 20, dl.y - 10], [19.12, zip.x, zip.y], [19.7, 1300, 620],
    [T.anzhuang - 0.06, MENU.x, MENU.y], [20.6, runItem.x, runItem.y], [20.85, runItem.x, runItem.y], [21.3, 1180, 640], [21.95, 1240, 600],
  ]);
  const press = (at: number) => 1 - 0.12 * Math.max(0, 1 - Math.abs(frame - f(at)) / 5);
  return (
    <>
      <BrowserWindow {...WIN} url="cursor.douyouai.xyz/#dynamic-milk-frog"><SiteDetail dialog={dialog} /></BrowserWindow>
      {/* 浏览器下载条 */}
      {t >= 19.2 && (
        <div style={{ position: "absolute", left: WIN.x + WIN.w - 520, top: WIN.y + 64, width: 490, padding: "18px 22px", borderRadius: 18, background: "#fff", boxShadow: "0 18px 36px rgba(30,30,40,.18)", display: "flex", gap: 16, alignItems: "center", fontFamily: FONTS.heading, zIndex: 5 }}>
          <Icon kind="zip" />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 21, color: "#222" }}>{PACKAGE.zip}</div>
            <div style={{ height: 8, borderRadius: 4, background: "#eee", marginTop: 10 }}><div style={{ width: `${prog * 100}%`, height: 8, borderRadius: 4, background: ORANGE }} /></div>
          </div>
          <div style={{ fontSize: 18, color: prog >= 1 ? ORANGE : "#888" }}>{prog >= 1 ? "完成" : PACKAGE.size}</div>
        </div>
      )}
      {/* 资源管理器：解压后的奶蛙包 */}
      {t >= 19.66 && (
        <div style={{ position: "absolute", left: EXP.x, top: EXP.y, width: EXP.w, height: EXP.h, borderRadius: 20, background: "#fbfbfc", boxShadow: "0 30px 60px rgba(30,30,40,.25)", overflow: "hidden", transform: `translateY(${(1 - exp) * 80}px)`, opacity: Math.min(1, exp * 1.6), fontFamily: FONTS.heading, zIndex: 10 }}>
          <div style={{ height: 60, background: "#eef0f4", display: "flex", alignItems: "center", padding: "0 26px", fontSize: 22, color: "#222" }}>Windows动态鼠标</div>
          <div style={{ height: 64, display: "flex", alignItems: "center", padding: "0 26px", fontSize: 20, color: "#555", borderBottom: "1px solid #e6e6ea" }}>下载 › 奶蛙动态鼠标_动态专用版 › <span style={{ color: "#111", marginLeft: 8 }}>Windows动态鼠标</span></div>
          <div style={{ display: "flex", padding: "14px 120px 6px", fontSize: 18, color: "#888" }}><span style={{ width: 600 }}>名称</span><span>类型</span></div>
          {PACKAGE.winDir.map((n, i) => {
            const sel = i === 1 && t >= T.anzhuang - 0.06;
            return (
              <div key={n} style={{ height: ROW_H, margin: "0 70px", padding: "0 50px", display: "flex", alignItems: "center", gap: 20, borderRadius: 12, background: sel ? "#e3ecfb" : "transparent", fontSize: 24, color: "#1d1d22" }}>
                <Icon kind={i === 0 ? "folder" : "ps1"} /><span style={{ width: 540 }}>{n}</span><span style={{ fontSize: 19, color: "#777" }}>{i === 0 ? "文件夹 · 15 个 ANI" : "Windows PowerShell 脚本"}</span>
              </div>
            );
          })}
          <div style={{ position: "absolute", left: 120, bottom: 26, fontSize: 18, color: "#888" }}>只修改当前用户，不需要管理员权限</div>
        </div>
      )}
      {/* 右键菜单 */}
      {menu > 0 && t < 20.9 && (
        <div style={{ position: "absolute", left: MENU.x, top: MENU.y, width: 330, padding: "10px 0", borderRadius: 14, background: "#fff", boxShadow: "0 16px 34px rgba(30,30,40,.22)", fontFamily: FONTS.heading, fontSize: 22, opacity: menu, zIndex: 20 }}>
          {["打开", "编辑", "使用 PowerShell 运行", "属性"].map((m, i) => (
            <div key={m} style={{ height: 54, lineHeight: "54px", padding: "0 24px", background: i === 2 && t >= 20.5 ? "#e3ecfb" : "transparent", color: i === 2 ? "#1d3f8f" : "#222" }}>{m}</div>
          ))}
        </div>
      )}
      {/* PowerShell 运行安装脚本 */}
      {t >= 20.9 && (
        <div style={{ position: "absolute", left: 470, top: 360, width: 980, height: 330, borderRadius: 18, background: "#012456", boxShadow: "0 30px 60px rgba(1,36,86,.35)", overflow: "hidden", transform: `translateY(${(1 - ps) * 70}px)`, opacity: Math.min(1, ps * 1.6), zIndex: 30 }}>
          <div style={{ height: 48, background: "#1b3a6a", color: "#dfe8f7", fontFamily: FONTS.heading, fontSize: 19, lineHeight: "48px", paddingLeft: 22 }}>Windows PowerShell</div>
          <div style={{ padding: "22px 28px", fontFamily: `Consolas, "Microsoft YaHei", monospace`, fontSize: 25, lineHeight: "42px", color: "#eef3fb" }}>
            <div>PS …\Windows动态鼠标&gt; {".\\安装动态鼠标.ps1".slice(0, typed)}</div>
            {done && <div style={{ color: "#3fdc7c" }}>{PACKAGE.psOk}</div>}
            {done && <div>PS …\Windows动态鼠标&gt; _</div>}
          </div>
        </div>
      )}
      <ClickRing x={dl.x} y={dl.y} at={T.yijian} />
      <ClickRing x={zip.x} y={zip.y} at={19.15} />
      <ClickRing x={runItem.x} y={runItem.y} at={20.85} />
      <Cursor skin={done ? "milkfrog" : "default"} x={c.x} y={c.y} size={done ? 120 : 112} scale={press(T.yijian) * press(19.15) * press(20.85) * (done ? 0.7 + 0.3 * swap : 1)} />
    </>
  );
};

// ———————————————————— 06 自制鼠标（即将上线，概念演示） ————————————————————
const PROMPT = "一只戴墨镜的橘猫，酷酷的";
const GEN_BTN = { x: 160 + 720 / 2, y: 120 + 610 };

export const Create: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const L = pop(frame, 21.98, fps, 16), R = pop(frame, 22.12, fps, 16);
  const n = Math.floor(tw(frame, 22.5, 23.9, 0, PROMPT.length, (x) => x));
  const gpu = tw(frame, T.yunduan, 26.4, 0, 1, (x) => x);
  const c = pathAt(frame, [[22.0, 1200, 900], [23.2, 700, 500], [24.3, GEN_BTN.x + 60, GEN_BTN.y], [24.6, GEN_BTN.x + 70, GEN_BTN.y + 6], [25.6, 1300, 860], [27.6, 1360, 880]]);
  const pressed = t >= 24.4;
  const press = 1 - 0.12 * Math.max(0, 1 - Math.abs(frame - f(24.4)) / 5);
  const panel: React.CSSProperties = { position: "absolute", top: 120, height: 700, borderRadius: 30, background: "rgba(255,255,255,.88)", boxShadow: "0 24px 50px rgba(30,30,40,.12)", fontFamily: FONTS.heading, color: "#1d1d22" };
  return (
    <AbsoluteFill>
      <div style={{ ...panel, left: 160, width: 720, padding: 44, transform: `translateX(${(1 - L) * -80}px)`, opacity: Math.min(1, L * 1.5) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <span style={{ fontSize: 54 }}>自制鼠标</span>
          <span style={{ fontSize: 24, color: "#fff", background: ORANGE, padding: "6px 16px", borderRadius: 999 }}>即将上线</span>
        </div>
        <div style={{ fontSize: 26, color: "#666", marginTop: 34 }}>描述你想要的鼠标</div>
        <div style={{ marginTop: 14, height: 150, borderRadius: 20, border: `3px solid ${t > 22.4 && t < 24.4 ? ORANGE : "#e3e3e8"}`, background: "#fff", padding: "22px 26px", fontSize: 34, lineHeight: "48px" }}>
          {PROMPT.slice(0, n)}{t > 22.4 && t < 24.4 && Math.floor(frame / 18) % 2 === 0 ? "|" : ""}
        </div>
        <div style={{ display: "flex", gap: 14, marginTop: 26 }}>
          {["可爱", "像素", "简约", "搞怪"].map((s, i) => (
            <span key={s} style={{ fontSize: 24, padding: "8px 22px", borderRadius: 999, background: i === 0 ? "#16161a" : "#f0f0f3", color: i === 0 ? "#fff" : "#444" }}>{s}</span>
          ))}
        </div>
        <div style={{ position: "absolute", left: 44, right: 44, top: 610 - 40, height: 80, borderRadius: 22, background: pressed ? ORANGE : "#16161a", color: "#fff", fontSize: 32, textAlign: "center", lineHeight: "80px", transform: `scale(${press})` }}>
          {pressed ? "云端生成中…" : "生成 8 种状态"}
        </div>
      </div>
      <div style={{ ...panel, left: 940, width: 820, padding: 40, transform: `translateX(${(1 - R) * 80}px)`, opacity: Math.min(1, R * 1.5) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <svg width="56" height="40" viewBox="0 0 56 40"><path d="M14 38a12 12 0 0 1-1-24 16 16 0 0 1 30 2 11 11 0 0 1-1 22z" fill={t >= T.yunduan ? ORANGE : "#c9c9cf"} /></svg>
          <span style={{ fontSize: 40 }}>云端算力</span>
          <span style={{ marginLeft: "auto", fontSize: 24, color: gpu >= 1 ? ORANGE : "#888" }}>{t < T.yunduan ? "待命" : gpu >= 1 ? "已完成" : `${Math.round(gpu * 100)}%`}</span>
        </div>
        <div style={{ height: 14, borderRadius: 7, background: "#ececf0", marginTop: 22, overflow: "hidden" }}>
          <div style={{ width: `${gpu * 100}%`, height: 14, background: `linear-gradient(90deg, #FFC48A, ${ORANGE})` }} />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 172px)", gap: 14, marginTop: 34 }}>
          {STATES.map(([id, label], i) => {
            const e = pop(frame, T.shengcheng + i * 0.08, fps, 14);
            const lit = gpu >= (i + 1) / 8;
            const shimmer = (Math.sin(frame / 9 - i) + 1) / 2;
            return (
              <div key={id} style={{ height: 228, borderRadius: 20, background: lit ? "#FFF3E6" : `rgba(230,230,236,${0.6 + shimmer * 0.4})`, border: lit ? `2px solid ${ORANGE_LINE}` : "2px dashed #d4d4da", opacity: t >= T.shengcheng ? Math.min(1, e * 1.5) : 0, transform: `scale(${0.85 + 0.15 * e})`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14 }}>
                <div style={{ opacity: lit ? 1 : 0.35 }}><DefaultArrow size={58} /></div>
                <span style={{ fontSize: 22, color: lit ? ORANGE : "#888" }}>{label}</span>
              </div>
            );
          })}
        </div>
        <div style={{ position: "absolute", left: 40, bottom: 34, fontSize: 24, color: "#888" }}>功能开发中，画面为概念演示</div>
      </div>
      <Cursor skin="milkfrog" state={t > 22.4 && t < 23.9 ? "text" : t >= 24.45 && t < 26.4 ? "busy" : "normal"} x={c.x} y={c.y} size={112} scale={press} />
    </AbsoluteFill>
  );
};
const ORANGE_LINE = "rgba(240,122,26,.55)";

// ———————————————————— 07 结尾：去指尖工坊 ————————————————————
const CYCLE: SkinId[] = ["milkfrog", "laowu", "klee", "chiikawa", "line-dog"];

export const Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const a = pop(frame, 27.62, fps, 13);
  const url = pop(frame, 27.9, fps, 12);
  const tag = pop(frame, T.huanXinqing, fps, 10);
  const urlPos = { x: 960 + 170, y: 610 };
  const c = pathAt(frame, [[27.6, 1500, 900], [T.qu - 0.05, urlPos.x, urlPos.y], [29.4, urlPos.x + 20, urlPos.y + 20], [30.2, 1380, 470], [31.7, 1400, 460]]);
  const skin = t < T.huanPifu ? "milkfrog" : CYCLE[Math.floor((t - T.huanPifu) / 0.3) % CYCLE.length];
  const big = tw(frame, T.huanPifu, T.huanPifu + 0.4, 1, 1.6);
  const press = 1 - 0.12 * Math.max(0, 1 - Math.abs(frame - f(T.qu)) / 5);
  return (
    <AbsoluteFill style={{ alignItems: "center", fontFamily: FONTS.heading }}>
      <div style={{ marginTop: 150, display: "flex", alignItems: "center", gap: 34, transform: `scale(${0.7 + 0.3 * a})`, opacity: Math.min(1, a * 1.5) }}>
        <div style={{ width: 150, height: 150, borderRadius: 38, background: "#16161a", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 20px 40px rgba(20,20,30,.25)" }}>
          <Img src={staticFile("cursor/site/logo-nav.png")} style={{ width: 96, height: 96 }} />
        </div>
        <span style={{ fontSize: 130, color: "#16161a", letterSpacing: 6 }}>指尖工坊</span>
      </div>
      <div style={{ position: "absolute", top: 560, transform: `scale(${(0.6 + 0.4 * url) * press})`, opacity: Math.min(1, url * 1.6) }}>
        <Pill dark style={{ fontFamily: FONTS.accent, fontSize: 44, padding: "18px 44px", fontWeight: 500 }}>cursor.douyouai.xyz</Pill>
      </div>
      <div style={{ position: "absolute", top: 730, fontSize: 76, color: "#16161a", transform: `scale(${0.5 + 0.5 * tag})`, opacity: Math.min(1, tag * 2) }}>
        换个皮肤，换个<span style={{ color: ORANGE }}>心情</span>
      </div>
      <ClickRing x={urlPos.x} y={urlPos.y} at={T.qu} />
      <Cursor skin={skin} x={c.x} y={c.y} size={112} scale={big} />
    </AbsoluteFill>
  );
};
