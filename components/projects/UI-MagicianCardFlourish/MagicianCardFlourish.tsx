// 图文重点揭晓：星芒、13圈旋转飞牌、右倾10°、两次流光及轻微缓推。
// 30fps：默认前导32帧 + 揭晓186帧；showIntro=false 时直接从星芒开始。
// 揭晓局部帧：9起飞、57落定、65–91及106–132两次流光，57–185缓推1.8%。
// 图片保持原色，舞台、卡面、卡背及所有光效通过同一调色板协调。
import React, { createContext, useContext, useId } from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, Easing, Img, staticFile, Sequence } from 'remotion';
import { CameraMotionBlur } from '@remotion/motion-blur';
import { EASE, FONT, ramp } from './Polish';
import { Dust, LOOKS, Stage, alpha, type Look } from './Look';

export type MagicianTheme = 'midnight' | 'ember';

/** All color-bearing layers except the photograph. Values are hex colors. */
export type MagicianCardPalette = {
  outerBackground: string;
  cardSurface: string;
  ink: string;
  cardBorder: string;
  imageShadeTop: string;
  imageShadeMiddle: string;
  tagSurface: string;
  tagBorder: string;
  subtitle: string;
  titleAccent: string;
  footer: string;
  footerBorder: string;
  backTop: string;
  backBottom: string;
  backInk: string;
  backBorder: string;
  shadow: string;
  landedEdge: string;
  flyingEdge: string;
  sideLight: string;
  sheenEdge: string;
  sheenCenter: string;
  pulse: string;
  flashWhite: string;
  flashCore: string;
  flashCoreEdge: string;
  flashHaloInner: string;
  flashHaloMiddle: string;
  flashHaloOuter: string;
  flashRays: string;
  flashStops: readonly [string, string, string, string, string, string];
};

export type MagicianCardFlourishProps = {
  showIntro?: boolean;
  introText?: string;
  /** A URL or a resolved staticFile() value. */
  imageSrc?: string;
  imagePosition?: React.CSSProperties['objectPosition'];
  titleLines?: readonly [string, string];
  subtitle?: string;
  tag?: string;
  footer?: readonly string[];
  backLabel?: string;
  theme?: MagicianTheme;
  /** Overrides the stage Look and derives a matching palette unless explicitly overridden. */
  look?: Look;
  palette?: Partial<MagicianCardPalette>;
};

export const MAGICIAN_CARD_FLOURISH_DURATION = 218;
export const MAGICIAN_CARD_FLOURISH_REVEAL_DURATION = 186;
export const getMagicianCardFlourishDuration = (showIntro = true): number =>
  showIntro ? MAGICIAN_CARD_FLOURISH_DURATION : MAGICIAN_CARD_FLOURISH_REVEAL_DURATION;

// Exact approved-v2 midnight colors; palette refactoring preserves the preview.
const MIDNIGHT_PALETTE: MagicianCardPalette = {
  outerBackground: '#050916', cardSurface: '#101c36', ink: '#f5f8ff',
  cardBorder: '#b4d2ff', imageShadeTop: '#030c1c', imageShadeMiddle: '#040f22',
  tagSurface: '#08152c', tagBorder: '#d2e4ff', subtitle: '#92bdff',
  titleAccent: '#b4d3ff', footer: '#c3d1e7', footerBorder: '#bed2ff',
  backTop: '#203d74', backBottom: '#0b152e', backInk: '#c4dcff', backBorder: '#aacdff',
  shadow: '#00020a', landedEdge: '#8cafff', flyingEdge: '#a0c3ff', sideLight: '#c8dcff',
  sheenEdge: '#d2e1ff', sheenCenter: '#ebf2ff', pulse: '#9cc0ff', flashWhite: '#ffffff',
  flashCore: '#e1f5ff', flashCoreEdge: '#8cd7ff', flashHaloInner: '#5aafff',
  flashHaloMiddle: '#3282f5', flashHaloOuter: '#286eeb', flashRays: '#96d2ff',
  flashStops: ['#eaf6ff', '#8cc8ff', '#3f9bff', '#2277f2', '#1b64e0', '#1a5fd8'],
};

const paletteFromLook = (look: Look): MagicianCardPalette => ({
  outerBackground: look.bg[2], cardSurface: look.surface, ink: look.ink,
  cardBorder: look.accent2, imageShadeTop: look.bg[0], imageShadeMiddle: look.bg[1],
  tagSurface: look.surface2, tagBorder: look.ink2, subtitle: look.accent,
  titleAccent: look.accent2, footer: look.ink2, footerBorder: look.accent2,
  backTop: look.surface2, backBottom: look.bg[1], backInk: look.accent2, backBorder: look.accent,
  shadow: look.shadow, landedEdge: look.accent, flyingEdge: look.accent2, sideLight: look.accent2,
  sheenEdge: look.accent2, sheenCenter: look.ink, pulse: look.accent2, flashWhite: look.ink,
  flashCore: look.ink, flashCoreEdge: look.accent2, flashHaloInner: look.accent2,
  flashHaloMiddle: look.accent, flashHaloOuter: look.light, flashRays: look.accent2,
  flashStops: [look.ink, look.accent2, look.accent, look.light, look.accent, look.light],
});

type CardContent = Required<Pick<MagicianCardFlourishProps,
  'imageSrc' | 'imagePosition' | 'titleLines' | 'subtitle' | 'tag' | 'footer' | 'backLabel'>>;
type CardContextValue = { look: Look; palette: MagicianCardPalette; content: CardContent };
const CardContext = createContext<CardContextValue | null>(null);
const useCard = (): CardContextValue => {
  const value = useContext(CardContext);
  if (!value) throw new Error('MagicianCardFlourish context is missing.');
  return value;
};

const CARD_W = 380;
const CARD_H = 540;
const AX = CARD_W / Math.hypot(CARD_W, CARD_H);
const AY = CARD_H / Math.hypot(CARD_W, CARD_H);
const INTRO_FRAMES = 32;
const REVEAL_LAST_FRAME = MAGICIAN_CARD_FLOURISH_REVEAL_DURATION - 1;
const TAKEOFF = 9;
const FLASH_END = 12;
const FLIGHT = 48;
const LAND = TAKEOFF + FLIGHT;
const SHEEN_STARTS = [LAND + 8, LAND + 49];
const SHEEN_DUR = 26;
const TURNS = 13;
const FINAL_SCALE = 1.68;
const REST_TILT = 10;
const CX = 960;
const CY = 540;

// 380×540 design coordinates; zoom preserves the settled card's sharpness.
const CardFace: React.FC = () => {
  const { palette: p, content: c } = useCard();
  return <div style={{
    width: CARD_W, height: CARD_H, borderRadius: 24, overflow: 'hidden', position: 'relative',
    background: p.cardSurface, fontFamily: FONT.sans, color: p.ink,
    boxShadow: `inset 0 0 0 1px ${alpha(p.cardBorder, .3)}`,
  }}>
    <Img src={c.imageSrc} style={{ position: 'absolute', inset: 0, width: '100%', height: 355, objectFit: 'cover', objectPosition: c.imagePosition }} />
    <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(180deg,${alpha(p.imageShadeTop, .12)} 10%,${alpha(p.imageShadeMiddle, .1)} 40%,${p.cardSurface} 69%)` }} />
    {c.tag && <div style={{ position: 'absolute', top: 24, left: 24, padding: '6px 12px', background: alpha(p.tagSurface, .8), border: `1px solid ${alpha(p.tagBorder, .3)}`, borderRadius: 7, fontSize: 13, letterSpacing: 2 }}>{c.tag}</div>}
    <div style={{ position: 'absolute', left: 25, right: 25, top: 291 }}>
      <div style={{ fontSize: 13, letterSpacing: 3, color: p.subtitle, marginBottom: 16 }}>{c.subtitle}</div>
      <div style={{ fontSize: 58, lineHeight: 1.16, fontWeight: 900, letterSpacing: -2 }}>{c.titleLines[0]}</div>
      <div style={{ fontSize: 69, lineHeight: 1.16, fontWeight: 900, color: p.titleAccent, letterSpacing: 1 }}>{c.titleLines[1]}</div>
      {c.footer.length > 0 && <div style={{ display: 'flex', gap: 10, marginTop: 23, paddingTop: 14, borderTop: `1px solid ${alpha(p.footerBorder, .23)}`, fontSize: 14, color: p.footer }}>
        {c.footer.map((item, index) => <React.Fragment key={`${index}-${item}`}>
          {index > 0 && <span style={{ opacity: .35 }}> / </span>}<span>{item}</span>
        </React.Fragment>)}
      </div>}
    </div>
  </div>;
};

const CardBack: React.FC = () => {
  const { palette: p, content: c } = useCard();
  return <div style={{ position: 'absolute', inset: 0, borderRadius: 24, background: `linear-gradient(145deg,${p.backTop},${p.backBottom})`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: p.backInk, fontFamily: FONT.sans, fontSize: 100, fontWeight: 900, border: `1px solid ${alpha(p.backBorder, .35)}` }}>{c.backLabel}</div>;
};

// X-shaped diagonal needles, core glow and short rays; rotate 90° in 12 frames.
const SpawnFlash: React.FC<{ f: number }> = ({ f }) => {
  const { palette: p } = useCard();
  const SPIKE_ID = `mcf-needle-${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  if (f > FLASH_END) return null;
  const grow = interpolate(f, [0, 2.5], [0.2, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.quad) });
  const shrink = interpolate(f, [6, TAKEOFF, FLASH_END], [1, 0.3, 0.05], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.in(Easing.quad) });
  const s = grow * shrink;
  const flicker = 0.94 + 0.06 * (0.5 + 0.5 * Math.sin(f * 1.9) * Math.sin(f * 0.83 + 1.7));
  const opacity = interpolate(f, [0, 1.5, 6, FLASH_END], [0.35, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) * flicker;
  const rot = interpolate(f, [0, FLASH_END], [0, 90], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.quad) });
  const needle = (deg: number, len: number, w0: number) => (
    <g key={`${deg}-${len}-${w0}`} transform={`rotate(${deg})`}>
      <path d={`M 0 ${-w0 / 2} L ${len} 0 L 0 ${w0 / 2} Z`} fill={`url(#${SPIKE_ID})`} />
      <path d={`M 0 ${-w0 / 2} L ${len} 0 L 0 ${w0 / 2} Z`} fill={`url(#${SPIKE_ID})`} transform="scale(-1,1)" />
    </g>
  );
  return (
    <div style={{ position: 'absolute', left: CX, top: CY, width: 0, height: 0, transform: `scale(${s})`, opacity, pointerEvents: 'none' }}>
      <div style={{
        position: 'absolute', left: -13, top: -13, width: 26, height: 26, borderRadius: 13,
        background: `radial-gradient(circle, ${p.flashWhite} 0%, ${alpha(p.flashCore, .95)} 45%, ${alpha(p.flashCoreEdge, 0)} 80%)`, filter: 'blur(0.6px)',
      }} />
      <div style={{
        position: 'absolute', left: -70, top: -70, width: 140, height: 140, borderRadius: 70,
        background: `radial-gradient(circle, ${alpha(p.flashHaloInner, .75)} 0%, ${alpha(p.flashHaloMiddle, .35)} 45%, ${alpha(p.flashHaloOuter, 0)} 75%)`, filter: 'blur(4px)',
      }} />
      <svg width={260} height={260} viewBox="-130 -130 260 260" style={{ position: 'absolute', left: -130, top: -130, transform: `rotate(${-rot * 0.6}deg)` }}>
        {[15, 52, 88, 123, 160, 197, 231, 268, 305, 341].map((deg, i) => {
          const ln = 46 + ((i * 37) % 3) * 16;
          return <g key={deg} transform={`rotate(${deg})`} opacity={0.75}>
            <path d={`M 8 -1.1 L ${ln} 0 L 8 1.1 Z`} fill={alpha(p.flashRays, .85)} filter="blur(0.8px)" />
          </g>;
        })}
      </svg>
      <svg width={3200} height={3200} viewBox="-1600 -1600 3200 3200" style={{ position: 'absolute', left: -1600, top: -1600, transform: `rotate(${rot}deg)` }}>
        <defs>
          <linearGradient id={SPIKE_ID} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor={p.flashStops[0]} stopOpacity="1" />
            <stop offset="0.05" stopColor={p.flashStops[1]} stopOpacity="0.95" />
            <stop offset="0.3" stopColor={p.flashStops[2]} stopOpacity="0.88" />
            <stop offset="0.62" stopColor={p.flashStops[3]} stopOpacity="0.6" />
            <stop offset="0.88" stopColor={p.flashStops[4]} stopOpacity="0.25" />
            <stop offset="1" stopColor={p.flashStops[5]} stopOpacity="0" />
          </linearGradient>
        </defs>
        <g filter="blur(7px)" opacity={0.75}>{needle(-38, 826, 26)}</g>
        <g filter="blur(1.8px)">{needle(-38, 840, 8)}</g>
        {needle(-38, 819, 3)}
        <g filter="blur(5px)" opacity={0.75}>{needle(52, 413, 20)}</g>
        <g filter="blur(1.5px)">{needle(52, 420, 6.5)}</g>
        {needle(52, 410, 2.6)}
      </svg>
    </div>
  );
};

// Pure frame-based flight; motion freezes at the final orientation after landing.
const flight = (f: number) => {
  const tEff = Math.min(1, Math.max(0, (f - TAKEOFF) / FLIGHT));
  const spinP = tEff < 0.4 ? tEff * 1.55 : 0.62 + 0.38 * (1 - Math.pow(1 - (tEff - 0.4) / 0.6, 2.4));
  const theta = TURNS * 360 * Math.min(1, spinP);
  const tp = tEff < 0.14 ? 0.06 * (tEff / 0.14) ** 2 : 0.06 + 0.94 * (1 - Math.pow(1 - (tEff - 0.14) / 0.86, 3));
  const arc = Math.sin(tp * Math.PI);
  const cx = CX + arc * 470;
  const cy = CY - arc * 230;
  const FOCAL = 900;
  const z = 14000 * (1 - tp);
  const scale = FINAL_SCALE * (FOCAL / (FOCAL + z));
  return { tEff, theta, cx, cy, scale };
};

const Card: React.FC = () => {
  const { look: L, palette: p } = useCard();
  const f = useCurrentFrame();
  const { theta, cx, cy, scale } = flight(f);
  const facingBack = Math.cos((theta * Math.PI) / 180) < 0;
  const sheenStart = SHEEN_STARTS.find(start => f >= start && f <= start + SHEEN_DUR);
  const sheenP = sheenStart === undefined ? 0 : ramp(f, sheenStart, SHEEN_DUR, EASE.smooth);
  const tilt = REST_TILT * ramp(f, TAKEOFF + FLIGHT * 0.65, FLIGHT * 0.35, EASE.smooth);
  const W = CARD_W * FINAL_SCALE;
  const H = CARD_H * FINAL_SCALE;
  const R = 24 * FINAL_SCALE;
  const landed = f >= LAND;
  const sin = Math.sin((theta * Math.PI) / 180);
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      <div style={{
        position: 'absolute', left: cx - W / 2, top: cy - H / 2, width: W, height: H,
        transform: `scale(${scale / FINAL_SCALE}) rotate(${tilt}deg)`, transformOrigin: '50% 50%', opacity: f >= TAKEOFF ? 1 : 0,
      }}>
        <div style={{
          width: '100%', height: '100%', position: 'relative', borderRadius: R,
          transform: `perspective(${1300 * FINAL_SCALE}px) rotate3d(${AX}, ${AY}, 0, ${theta}deg)`, transformOrigin: '50% 50%',
          boxShadow: landed
            ? `0 40px 90px -20px ${alpha(p.shadow, .9)}, 0 12px 30px ${alpha(p.shadow, .6)}, 0 0 0 1px ${alpha(p.landedEdge, .18)}, 0 0 80px ${alpha(L.accent, .22)}`
            : `0 0 70px ${alpha(L.accent, .55)}, 0 0 0 1px ${alpha(p.flyingEdge, .35)}`,
        }}>
          <div style={{ position: 'absolute', inset: 0, zoom: FINAL_SCALE }}>
            <CardFace />
            <div style={{ opacity: facingBack ? 1 : 0, position: 'absolute', inset: 0 }}><CardBack /></div>
          </div>
          <div style={{
            position: 'absolute', inset: 0, borderRadius: R, pointerEvents: 'none', mixBlendMode: 'screen',
            background: `linear-gradient(${115 + sin * 30}deg, rgba(255,255,255,0) 30%, ${alpha(p.sideLight, .08 + .16 * Math.abs(sin))} 50%, rgba(255,255,255,0) 70%)`,
          }} />
          {sheenStart !== undefined && (
            <div style={{ position: 'absolute', inset: 0, borderRadius: R, overflow: 'hidden', pointerEvents: 'none' }}>
              <div style={{
                position: 'absolute', top: '-45%', bottom: '-45%', left: `${-70 + sheenP * 215}%`, width: '34%', transform: 'rotate(16deg)',
                background: `linear-gradient(100deg, rgba(255,255,255,0) 0%, ${alpha(p.sheenEdge, .1)} 35%, ${alpha(p.sheenCenter, .34)} 50%, ${alpha(p.sheenEdge, .1)} 65%, rgba(255,255,255,0) 100%)`,
                mixBlendMode: 'screen',
              }} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const LandPulse: React.FC = () => {
  const { look: L, palette: p } = useCard();
  const f = useCurrentFrame();
  if (f < LAND || f > LAND + 24) return null;
  const progress = ramp(f, LAND, 22, EASE.out);
  const W = CARD_W * FINAL_SCALE;
  const H = CARD_H * FINAL_SCALE;
  const grow = 1 + progress * .07;
  return <div style={{
    position: 'absolute', left: CX - W / 2, top: CY - H / 2, width: W, height: H, borderRadius: 24 * FINAL_SCALE,
    transform: `rotate(${REST_TILT}deg) scale(${grow})`, opacity: (1 - progress) * .9, pointerEvents: 'none',
    boxShadow: `0 0 0 ${(2.5 - progress * 1.5).toFixed(2)}px ${alpha(p.pulse, .9)}, 0 0 40px ${alpha(L.accent, .7)}, inset 0 0 40px ${alpha(L.accent, .35)}`,
  }} />;
};

const Reveal: React.FC = () => {
  const { look: L } = useCard();
  const f = useCurrentFrame();
  const moving = f >= TAKEOFF && f <= LAND;
  const lit = ramp(f, LAND - 6, 30, EASE.out);
  const back = lit * (1 + .06 * Math.sin((f - LAND) / 16));
  const push = 1 + .018 * ramp(f, LAND, REVEAL_LAST_FRAME - LAND, EASE.smooth);
  return <AbsoluteFill style={{ background: L.bg[2], transform: `scale(${push})`, transformOrigin: '50% 50%' }}>
    <Stage look={L} keyLight={{ x: CX / 1920, y: .1 }} fill={null} intensity={.25 + .75 * lit} vignette={.6}>
      <div style={{
        position: 'absolute', left: CX - 620, top: CY - 560, width: 1240, height: 1120, opacity: back,
        background: `radial-gradient(ellipse 50% 50% at 50% 50%, ${alpha(L.light, .38)} 0%, ${alpha(L.light, .1)} 42%, ${alpha(L.light, 0)} 70%)`,
      }} />
      <Dust look={L} count={26} seed={7} drift={.22} opacity={.35 + .35 * lit} />
    </Stage>
    {moving ? <CameraMotionBlur shutterAngle={150} samples={7}><Card /></CameraMotionBlur> : <Card />}
    <LandPulse />
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}><SpawnFlash f={f} /></div>
  </AbsoluteFill>;
};

export const MagicianCardFlourish: React.FC<MagicianCardFlourishProps> = ({
  showIntro = true,
  introText = '本期我们学——',
  imageSrc = staticFile('images/magician/laptop-work.jpg'),
  imagePosition = '51% center',
  titleLines = ['AI 如何', '赚钱'],
  subtitle = '把 AI 用在实际工作中',
  tag = '本期重点',
  footer = ['内容创作', '服务交付'],
  backLabel = 'AI',
  theme = 'midnight',
  look,
  palette,
}) => {
  const frame = useCurrentFrame();
  const resolvedLook = look ?? LOOKS[theme];
  const resolvedPalette = {
    ...(!look && theme === 'midnight' ? MIDNIGHT_PALETTE : paletteFromLook(resolvedLook)),
    ...palette,
  };
  const introOpacity = 1 - ramp(frame, 23, 8, EASE.out);
  return <CardContext.Provider value={{
    look: resolvedLook,
    palette: resolvedPalette,
    content: { imageSrc, imagePosition, titleLines, subtitle, tag, footer, backLabel },
  }}>
    <AbsoluteFill style={{ background: resolvedPalette.outerBackground }}>
      {showIntro && frame < INTRO_FRAMES && <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', fontFamily: FONT.sans, color: resolvedPalette.ink, fontWeight: 900, fontSize: 86, opacity: introOpacity }}>
        <div style={{ transform: `translateY(${(1 - ramp(frame, 0, 12, EASE.out)) * 22}px)` }}>{introText}</div>
      </AbsoluteFill>}
      <Sequence from={showIntro ? INTRO_FRAMES : 0} durationInFrames={MAGICIAN_CARD_FLOURISH_REVEAL_DURATION}><Reveal /></Sequence>
    </AbsoluteFill>
  </CardContext.Provider>;
};
