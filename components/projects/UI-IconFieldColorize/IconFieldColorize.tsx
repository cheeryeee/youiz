// Approved icon-field-colorize adaptation; opaque original ember stage, no logo or watermark.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { EASE, mix, ramp } from './Polish';
import { LOOKS, Stage, TextReveal, alpha, type } from './Look';


const mulberry32 = (a: number) => () => {
  let t = (a += 0x6d2b79f5);
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// 16 个简笔图标（viewBox 0 0 24 24，纯填充），求可辨认不求精致
// Five function glyphs: writing, image, video, coding, office. Generic icons, not product logos.
export type IconGlyph = (color: string, knockout: string) => React.ReactNode;
export const DEFAULT_ICON_GLYPHS: IconGlyph[] = [
  c => <path fill={c} d="m3 16 12-12 5 5L8 21H3zm14-14 5 5-2 2-5-5z" />,
  (c,k) => <><rect fill={c} x="2" y="3" width="20" height="18" rx="3"/><circle fill={k} cx="8" cy="8" r="2"/><path fill={k} d="m4 18 5-6 4 4 3-6 4 8z"/></>,
  (c,k) => <><rect fill={c} x="2" y="4" width="20" height="16" rx="3"/><path fill={k} d="m10 8 7 4-7 4z"/></>,
  c => <path fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" d="m7 6-6 6 6 6m10-12 6 6-6 6M14 3l-4 18"/>,
  (c,k) => <><path fill={c} d="M4 2h11l5 5v15H4z"/><path stroke={k} strokeWidth="2" d="M7 11h10M7 15h10M7 19h7"/></>,
];

export const ICON_FIELD_COLORIZE_DURATION = 210; // 浮现 ~48f + 静置 18f + 翻色 ~30f + 余波 / 标题 / hold

const L = LOOKS.ember;
const COLS = 17, ROWS = 10;
const CELL_X = 108, CELL_Y = 106; // 格距（行间半格错位）
const TILE = 66; // 键帽边长
const GLYPH = 32;
const X0 = (1920 - ((COLS - 1) * CELL_X + CELL_X / 2 + TILE)) / 2;
const Y0 = (1080 - ((ROWS - 1) * CELL_Y + TILE)) / 2;
// 熄灯态字形：3 档暖灰
const GRAYS = ['#6e5c50', '#806b5d', '#5f4f45'];
// 四道色波：日出渐变（金 → 琥珀 → 橙 → 珊瑚红），后波覆盖更低的行带
type RGB = [number, number, number];
const WAVES: { color: RGB; fromRow: number; start: number }[] = [
  { color: [255, 196, 84], fromRow: 0, start: 66 },
  { color: [255, 150, 62], fromRow: 3, start: 72 },
  { color: [255, 108, 46], fromRow: 5, start: 78 },
  { color: [240, 70, 86], fromRow: 8, start: 84 },
];
const shade = (c: RGB, k: number): RGB => c.map((v) => Math.round(Math.max(0, Math.min(255, v + k * 255)))) as RGB;
const css = (c: RGB, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
const FLIP = 4; // 每枚翻转帧数

// 预计算每枚图标的确定性属性
const rnd = mulberry32(20260718);
const ICONS = Array.from({ length: ROWS * COLS }, (_, idx) => {
  const r = Math.floor(idx / COLS);
  const c = idx % COLS;
  const r1 = rnd(), r2 = rnd(), r3 = rnd();
  const x = X0 + c * CELL_X + (r % 2) * (CELL_X / 2);
  const y = Y0 + r * CELL_Y;
  const d = Math.hypot(x + TILE / 2 - 960, y + TILE / 2 - 540) / Math.hypot(960, 540);
  const batch = Math.min(9, Math.floor((d * 0.75 + r1 * 0.35) * 10));
  return {
    r, c, x, y,
    t0: 2 + batch * 4.4 + r2 * 3,
    gray: GRAYS[Math.floor(r2 * GRAYS.length)],
    jit: (r1 - 0.5) * 0.08, // 同色带内 ±4% 明度微差
    glyphIndex: Math.floor(r3 * DEFAULT_ICON_GLYPHS.length) % DEFAULT_ICON_GLYPHS.length,
    arrive: WAVES.filter((w) => r >= w.fromRow).map((w) => ({ w, at: w.start + (r - w.fromRow) * 1.4 + c * 0.25 + r3 * 1.5 })),
  };
});

// 键帽：tint=null 为熄灯态
const Key: React.FC<{ shape: (c: string, k: string) => React.ReactNode; gray: string; tint: RGB | null; glowK?: number }> = ({ shape, gray, tint, glowK = 1 }) => {
  const lit = tint !== null;
  const top = lit ? shade(tint, 0.08) : null;
  return (
    <div style={{
      position: 'absolute', inset: 0, borderRadius: 18,
      background: lit ? `linear-gradient(180deg, ${css(top!)} 0%, ${css(tint)} 55%, ${css(shade(tint, -0.08))} 100%)` : 'linear-gradient(180deg, #2a1e17 0%, #1d1510 100%)',
      boxShadow: lit
        ? `inset 0 1px 0 rgba(255,255,255,0.45), inset 0 -2px 0 ${css(shade(tint, -0.2), 0.5)}, 0 0 ${(26 * glowK).toFixed(1)}px ${css(tint, 0.42 * glowK)}, 0 10px 22px -8px ${css(shade(tint, -0.3), 0.6)}`
        : `inset 0 1px 0 rgba(255,220,190,0.07), inset 0 0 0 1px rgba(255,200,160,0.06), 0 6px 14px -6px rgba(0,0,0,0.7)`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <svg viewBox="0 0 24 24" width={GLYPH} height={GLYPH} style={{ display: 'block' }}>
        {shape(lit ? alpha(L.onAccent, 0.86) : gray, lit ? css(tint) : '#241a14')}
      </svg>
    </div>
  );
};

export type IconFieldColorizeProps = {title?: string; highlight?: string; glyphs?: readonly IconGlyph[]};
export const IconFieldColorize: React.FC<IconFieldColorizeProps> = ({
  title='普通人必备的', highlight='5类AI工具', glyphs=DEFAULT_ICON_GLYPHS,
}) => {
  const frame = useCurrentFrame();
  // 静置段"吸气"：翻色前整场压暗 12%，第一道波到达时回满
  const inhale = ramp(frame, 56, 10, EASE.smooth) * (1 - ramp(frame, 66, 8, EASE.out));
  const rowLit = new Array(ROWS).fill(0);
  const rowColor: (RGB | null)[] = new Array(ROWS).fill(null);

  const icons = ICONS.map((ic) => {
    const op = ramp(frame, ic.t0, 7, EASE.out);
    if (op <= 0) return null;
    const appearScale = mix(0.6, 1, ramp(frame, ic.t0, 13, EASE.overshoot));
    const lift = (1 - ramp(frame, ic.t0, 13, EASE.snappy)) * 10;
    let prev: RGB | null = null;
    let cur: RGB | null = null;
    let p = 0;
    let since = -1;
    for (const a of ic.arrive) {
      const q = Math.min(1, Math.max(0, (frame - a.at) / FLIP));
      if (q > 0) { prev = cur; cur = shade(a.w.color, ic.jit); p = q; since = frame - a.at; }
    }
    if (cur) { rowLit[ic.r] += 1 / COLS; rowColor[ic.r] = cur; }
    const flipping = p > 0 && p < 1;
    const pop = flipping ? 1 + Math.sin(p * Math.PI) * 0.22 : 1;
    // 通电白闪 + 泛光过冲：翻转后 ~10f 内由强到稳
    // 白闪等新色灌满后才起，screen 叠加只提亮不发灰
    const flash = since >= FLIP ? Math.max(0, 1 - (since - FLIP) / 5) : 0;
    const glowK = since >= 0 ? 1 + 1.2 * Math.max(0, 1 - since / 12) : 1;
    return (
      <div key={`${ic.r}-${ic.c}`} style={{
        position: 'absolute', left: ic.x, top: ic.y + lift, width: TILE, height: TILE,
        opacity: op, transform: `scale(${(appearScale * pop).toFixed(4)})`,
      }}>
        <Key shape={glyphs[ic.glyphIndex % glyphs.length] ?? DEFAULT_ICON_GLYPHS[0]} gray={ic.gray} tint={flipping ? prev : cur} glowK={glowK} />
        {flipping && (
          // 新色自上而下"灌满"键帽（与波的方向一致）：clip 擦入不做透明度混合，免得暖金叠在暗底上发橄榄色
          <div style={{ position: 'absolute', inset: 0, clipPath: `inset(0 0 ${((1 - EASE.out(p)) * 100).toFixed(2)}% 0 round 18px)` }}>
            <Key shape={glyphs[ic.glyphIndex % glyphs.length] ?? DEFAULT_ICON_GLYPHS[0]} gray={ic.gray} tint={cur} glowK={glowK} />
          </div>
        )}
        {flash > 0 && <div style={{ position: 'absolute', inset: 0, borderRadius: 18, mixBlendMode: 'screen', background: `rgba(255,244,226,${(0.45 * flash).toFixed(3)})` }} />}
      </div>
    );
  });

  const push = 1 + 0.04 * ramp(frame, 0, 170, EASE.smooth);
  const titleProgress = ramp(frame, 118, 22, EASE.out);
  const litAll = ramp(frame, 66, 34, EASE.out);
  return (
    <AbsoluteFill style={{ background: L.bg[2], overflow: 'hidden' }}>
      <Stage look={L} keyLight={{ x: 0.5, y: 0.0 }} fill={{ x: 0.5, y: 1.1 }} intensity={0.45 + 0.35 * litAll} grain={0} vignette={0.62}>
        {/* 光溢出：每一行亮起后身后染上同色的横向光带 */}
        <div style={{ position: 'absolute', inset: 0, transform: `scale(${push})` }}>
          {rowColor.map((c, r) => c && (
            <div key={r} style={{
              position: 'absolute', left: -100, right: -100, top: Y0 + r * CELL_Y + TILE / 2 - CELL_Y * 1.1, height: CELL_Y * 2.2,
              background: `linear-gradient(180deg, ${css(c, 0)} 0%, ${css(c, 0.16 * rowLit[r])} 50%, ${css(c, 0)} 100%)`,
            }} />
          ))}
        </div>
      </Stage>
      <AbsoluteFill style={{ transform: `scale(${push})`, opacity: 1 - 0.12 * inhale }}>{icons}</AbsoluteFill>

      {/* 收尾：中心暗幕 + 标题（暗幕只压中心，四周的光保留） */}
      <AbsoluteFill style={{
        opacity: titleProgress, pointerEvents: 'none',
        background: `radial-gradient(ellipse 46% 44% at 50% 50%, ${alpha('#0a0503', 0.9)} 0%, ${alpha('#0a0503', 0.78)} 45%, ${alpha('#0a0503', 0)} 100%)`,
      }} />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
        <div style={{ ...type(116, 800), color: L.ink, textAlign: 'center' }}>
          <TextReveal text={title} by="line" variant="rise" start={124} each={20} gap={5} />
        </div>
        {/* 第二行用第一道波的暖金（background-clip:text 遇到逐词 transform 的子元素会整行消失，不用渐变字） */}
        <div style={{ ...type(116, 800), marginTop: 6, textAlign: 'center', color: css(WAVES[0].color) }}>
          <TextReveal text={highlight} by="line" variant="rise" start={132} each={20} gap={5} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
