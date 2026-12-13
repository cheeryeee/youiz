// 纳斯达克因素总览示例：沿用orbit-ring-title-open的椭圆公转、深度、冻结首帧和标题荧光扫过。
// 六张来源明确的照片、官方统计图表及财报页面；观察因素，不表示对某一交易日涨跌的因果归因。
import React from 'react';
import { AbsoluteFill, Freeze, useCurrentFrame, useVideoConfig, Img, staticFile } from 'remotion';
import { EASE, FONT, ramp } from './Polish';
import { LOOKS, Stage, alpha, springAt, Look, LookName } from './Look';


export const ORBIT_RING_TITLE_OPEN_DURATION = 240; // 8s @30fps



// ---- 环 ----
const RX = 710; // 椭圆长半轴
const RY = 365; // 椭圆短半轴（RY/RX≈0.53 → 读作俯视的环，不是正圆转盘）
const CW = 410; // 卡宽（16:9）
const ROT_SPEED = 0.3; // rad/s，正值 = 顺时针
const RING_IN = 24; // f：从中心撑开到满径
const RING_SCALE_FROM = 0.62;
const PLAY_START = 24; // f：环撑开后卡内容才开播
const DEPTH_SCALE = 0.12; // 近大远小幅度（底部近、顶部远）

// ---- 标题 ----
const LINE1 = '近期纳斯达克';
const LINE2 = '关键影响因素';
const S1 = 48;
const S2 = 88;
const MARKER_AT = 50; // 下行末字视觉到位那一刻起扫
// 副行 = video-shotcraft 标志 + 小写字标 + mono 产品代号（不写卡片数：会过时）
const KICKER = '六个观察维度';
const HANDOFF_EXIT = false; // true = 末段整行失焦淡出、环继续转着交棒下一镜（成片里接下一镜时打开）
const EXIT_AT = 118;

const SANS = `${FONT.sans.replace('Arial, sans-serif', '')}"PingFang SC", "Hiragino Sans GB", sans-serif`;


// Sourced photos, official charts and a financial-release screenshot.
export type OrbitFactor = {
  title: string; detail: string; image: string; credit: string;
  fit?: 'cover' | 'contain'; imagePosition?: string; sourceUrl?: string;
};
export type OrbitPalette = {
  panel: string; imageBackground: string; cardTitle: string; detail: string;
  credit: string; heading: string; kicker: string; source: string; scrim: string;
};
export type OrbitRingTitleOpenProps = {
  factors?: OrbitFactor[]; title?: string; headline?: string; kicker?: string; sourceNote?: string;
  at?: number; markerAt?: number; playStart?: number; ringInFrames?: number;
  titleAt?: number; headlineAt?: number; kickerAt?: number; exitAt?: number; handoffExit?: boolean;
  theme?: LookName; look?: Partial<Look>; palette?: Partial<OrbitPalette>;
  radiusX?: number; radiusY?: number; cardWidth?: number; rotationSpeed?: number;
  titleSize?: number; headlineSize?: number; pushAmount?: number;
};
export const DEFAULT_ORBIT_FACTORS: OrbitFactor[] = [
  {title:'利率政策',detail:'美联储加息 25bp',image:'images/orbit/fed.jpg',credit:'FED · 2026.12.09'},
  {title:'通胀压力',detail:'核心 PCE 同比 3.3%',image:'images/orbit/pce.png',credit:'BEA · 2026.11.25',fit:'contain'},
  {title:'AI 业绩',detail:'英伟达营收同比 +103%',image:'images/orbit/nvidia.jpg',credit:'NVIDIA · FY2027 Q3'},
  {title:'经济增长',detail:'Q3 GDP 年化增长 4.3%',image:'images/orbit/gdp.png',credit:'BEA · 第二次估计',fit:'contain'},
  {title:'中国市场',detail:'下季指引未计中国算力收入',image:'images/orbit/china.png',credit:'NVIDIA · 2026.11.17'},
  {title:'全球贸易',detail:'10 月逆差 1203 亿美元',image:'images/orbit/trade.png',credit:'BEA · 2026.12.08',fit:'contain'},
];
const FactorTile:React.FC<{factor:OrbitFactor; palette:OrbitPalette}> = ({factor,palette}) => {
  const f=useCurrentFrame();
  const enter=ramp(f,0,28,EASE.out);
  return <div style={{position:'absolute',inset:0,background:'#fff',fontFamily:SANS,overflow:'hidden'}}>
    <div style={{position:'absolute',left:0,right:0,top:0,height:344,overflow:'hidden',background:palette.imageBackground}}>
      <Img src={(/^(https?:|data:|blob:|\/)/.test(factor.image) ? factor.image : staticFile(factor.image))} style={{width:'100%',height:'100%',objectFit:factor.fit??'cover',objectPosition:factor.imagePosition??'center',transform:factor.fit==='contain'?undefined:`scale(${1+Math.min(f,216)*0.00014})`}}/>
    </div>
    <div style={{position:'absolute',left:0,right:0,bottom:0,height:196,background:palette.panel,padding:'20px 28px',boxSizing:'border-box'}}>
      <div style={{fontSize:68,lineHeight:1.03,fontWeight:900,color:palette.cardTitle,whiteSpace:'nowrap'}}>{factor.title}</div>
      <div style={{fontSize:40,color:palette.detail,lineHeight:1.2,marginTop:12,transform:`translateY(${(1-enter)*9}px)`}}>{factor.detail}</div>
      <div style={{fontSize:23,color:palette.credit,marginTop:12,letterSpacing:1}}>{factor.credit}</div>
    </div>
  </div>;
};

// ── 标题逐字：位移只占前 1/3，解糊走满（同起不同终 = blur-slide 的手感）──
const charStyle = (frame: number, at: number, size: number, dur: number): React.CSSProperties => {
  const pMain = ramp(frame, at, dur, EASE.out);
  const pTravel = ramp(frame, at, dur / 3, EASE.out);
  return {
    display: 'inline-block', whiteSpace: 'pre', transformOrigin: '50% 55%', opacity: pMain,
    filter: pMain < 1 ? `blur(${((1 - pMain) * (size / 6)).toFixed(2)}px)` : undefined,
    transform: `translateY(${((1 - pTravel) * size * 0.22).toFixed(2)}px)`,
  };
};

// ── 主体 ───────────────────────────────────────────────────────────────────
export const OrbitRingTitleOpen: React.FC<OrbitRingTitleOpenProps> = ({
  factors = DEFAULT_ORBIT_FACTORS, title = LINE1, headline = LINE2, kicker = KICKER,
  sourceNote = '资料：FED / BEA / NVIDIA · 截至 2026.12.09',
  at = 0, markerAt = MARKER_AT, playStart = PLAY_START, ringInFrames = RING_IN,
  titleAt = 10, headlineAt = 18, kickerAt = 60, exitAt = EXIT_AT, handoffExit = HANDOFF_EXIT,
  theme = 'ember', look, palette: paletteOverride, radiusX = RX, radiusY = RY,
  cardWidth = CW, rotationSpeed = ROT_SPEED, titleSize = S1, headlineSize = S2, pushAmount = 0.025,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = Math.max(0, currentFrame - at);
  const L: Look = {...LOOKS[theme], ...look};
  const LIME = L.accent;
  const INK = L.ink;
  const palette: OrbitPalette = {
    panel:theme==='ember'?'#1a120e':L.surface, imageBackground:'#f6f5f2',
    cardTitle:theme==='ember'?'#fff5ee':L.ink, detail:theme==='ember'?'#ffc24b':L.accent2,
    credit:theme==='ember'?'#d4b6a4':L.ink2,
    heading:theme==='ember'?'#ead1bd':L.ink2, kicker:theme==='ember'?'#c9b3a3':L.ink2,
    source:theme==='ember'?'#bd9f87':L.ink3, scrim:theme==='ember'?'#060705':L.bg[2], ...paletteOverride,
  };
  const N = Math.max(1, factors.length);
  const CW = cardWidth;
  const CH = cardWidth * 9 / 16;
  const S1 = titleSize;
  const S2 = headlineSize;
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const ringIn = ramp(frame, 0, ringInFrames, EASE.snappy);
  const ringScale = RING_SCALE_FROM + (1 - RING_SCALE_FROM) * ringIn;
  const rot = t * rotationSpeed;
  const track = ramp(frame, 0, 30, EASE.out);
  const push = 1 + pushAmount * ramp(frame, 40, 200, EASE.smooth); // hold 段极缓推近

  const marker = Math.min(1.03, springAt(frame, markerAt, { damping: 20, stiffness: 190 }));
  const kickerIn = ramp(frame, kickerAt, 16, EASE.out);
  const exitQ = handoffExit ? ramp(frame, exitAt, 10, EASE.exit) : 0;
  const titleExit: React.CSSProperties = { opacity: 1 - exitQ, filter: exitQ > 0.01 ? `blur(${(exitQ * 6.5).toFixed(2)}px)` : undefined };

  const l1 = Array.from(title);
  const l2 = Array.from(headline);
  const line2 = (color: string) => l2.map((ch, j) => <span key={j} style={{ ...charStyle(frame, headlineAt + j * 2, S2, 32), color }}>{ch}</span>);
  // 马克块比字宽出左右各 0.14em：块前沿在字盒里的位置 = (m·(W+0.28em) − 0.14em) / W，W ≈ 5.05em
  const edge = Math.min(1, Math.max(0, (Math.min(1, marker) * (Math.max(1,l2.length)+0.28) - 0.14) / Math.max(1,l2.length)));
  const clipR = ((1 - edge) * 100).toFixed(2);
  const clipL = (edge * 100).toFixed(2);

  if (currentFrame < at) return null;
  return (
    <AbsoluteFill style={{ background: L.bg[1], fontFamily: SANS }}>
      <Stage look={L} keyLight={{ x: 0.5, y: 0.0 }} fill={null} intensity={0.5} vignette={0.62}>
        {/* 标题背后的暗 scrim：卡从背后经过时标题始终压得住 */}
        <div style={{ position: 'absolute', left: 360, top: 300, width: 1200, height: 480, background: `radial-gradient(ellipse 50% 50% at 50% 50%, ${alpha('#050604', 0.75)} 0%, ${alpha('#050604', 0)} 70%)` }} />
      </Stage>

      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        {/* 椭圆轨道发丝线：入场时描出来，给环一个看得见的几何 */}
        <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
          <ellipse cx={960} cy={540} rx={radiusX * ringScale} ry={radiusY * ringScale} fill="none" stroke={alpha(LIME, 0.16)} strokeWidth={1.5}
            pathLength={1} strokeDasharray="1" strokeDashoffset={1 - track} />
        </svg>

        {factors.map((factor, i) => {
          const theta = -Math.PI / 2 + (i * Math.PI * 2) / N + rot;
          const x = 960 + Math.cos(theta) * radiusX * ringScale;
          const y = 540 + Math.sin(theta) * radiusY * ringScale;
          const depth = Math.sin(theta); // +1 = 画面下方（近），−1 = 上方（远）
          const s = 1 + DEPTH_SCALE * depth;
          const op = ramp(frame, 2 + i * 1.5, 11, EASE.out);
          const grow = 0.9 + 0.1 * op;
          const far = Math.max(0, -depth); // 远处：压暗 + 轻微失焦
          const elev = 14 + 12 * depth;
          return (
            <div key={i} style={{
              position: 'absolute', left: x - (CW * s) / 2, top: y - (CH * s) / 2, width: CW * s, height: CH * s,
              borderRadius: 14, overflow: 'hidden', opacity: op, transform: `scale(${grow})`, zIndex: 10 + Math.round(depth * 5),
              boxShadow: `inset 0 1px 0 rgba(255,255,255,0.08), 0 0 0 1px ${L.line}, 0 ${(elev * 0.6).toFixed(1)}px ${(elev * 1.6).toFixed(1)}px rgba(0,0,0,${(0.45 + 0.2 * depth).toFixed(2)})`,
              filter: far > 0.05 ? `blur(${(far * 0.8).toFixed(2)}px)` : undefined,
            }}>
              {/* 卡内按 960×540 作画再整体缩到卡宽——内容组件不需要知道自己被缩小了 */}
              <div style={{ position: 'absolute', left: 0, top: 0, width: 960, height: 540, transform: `scale(${(CW * s) / 960})`, transformOrigin: 'top left' }}>
                <Freeze frame={Math.max(0, frame - playStart)}>
                  <FactorTile factor={factor} palette={palette} />
                </Freeze>
              </div>
              {/* 纵深明暗：远处压暗、近处带一点顶光 */}
              <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(180deg, rgba(255,255,255,${(0.04 * Math.max(0, depth)).toFixed(3)}) 0%, rgba(5,6,4,${(0.22 * far).toFixed(3)}) 100%), rgba(5,6,4,${(0.12 * far).toFixed(3)})` }} />
            </div>
          );
        })}

        {/* 卡与标题之间的暗 scrim（在卡之上、字之下）：近处卡从标题背后经过时被压暗，字始终压得住 */}
        <div style={{ position: 'absolute', left: 260, top: 250, width: 1400, height: 560, zIndex: 25, background: `radial-gradient(ellipse 50% 50% at 50% 50%, ${alpha(palette.scrim, 0.82)} 0%, ${alpha(palette.scrim, 0.55)} 45%, ${alpha(palette.scrim, 0)} 72%)` }} />

        <div style={{position:'absolute',bottom:16,left:0,right:0,textAlign:'center',fontSize:22,color:palette.source,zIndex:30}}>{sourceNote}</div>
        {/* 标题：上行次级灰、下行主角大字 + 荧光马克 */}
        <div style={{ position: 'absolute', left: 0, right: 0, top: 390, textAlign: 'center', zIndex: 30, ...titleExit }}>
          <div style={{ fontSize: S1, fontWeight: 500, letterSpacing: '0.02em', color: palette.heading, whiteSpace: 'nowrap', lineHeight: 1 }}>
            {l1.map((ch, i) => <span key={i} style={charStyle(frame, titleAt + i, S1, 27)}>{ch}</span>)}
          </div>
          <div style={{ marginTop: 34, display: 'inline-block', position: 'relative', fontSize: S2, fontWeight: 600, letterSpacing: '0.01em', lineHeight: 1.12, whiteSpace: 'nowrap' }}>
            {/* 马克块：自左横扫铺满（垫在字下） */}
            <span aria-hidden style={{
              position: 'absolute', left: '-0.14em', right: '-0.14em', top: '0.1em', bottom: '0.04em', background: LIME, borderRadius: 8,
              transformOrigin: 'left center', transform: `scaleX(${marker.toFixed(4)})`, boxShadow: marker > 0.02 ? `0 0 60px ${alpha(LIME, 0.28)}` : undefined,
            }} />
            {/* 两层字：块的前沿左边是墨色、右边是白色——扫过即反白 */}
            <span style={{ position: 'relative', display: 'inline-block', clipPath: `inset(-20% 0 -20% ${clipL}%)`, color: INK }}>{line2(INK)}</span>
            <span aria-hidden style={{ position: 'absolute', left: 0, top: 0, display: 'inline-block', clipPath: `inset(-20% ${clipR}% -20% 0)` }}>{line2(L.onAccent)}</span>
          </div>
          <div style={{
            marginTop: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, whiteSpace: 'pre',
            opacity: kickerIn, transform: `translateY(${((1 - kickerIn) * 12).toFixed(2)}px)`,
          }}>
            <span style={{fontSize:29,color:palette.kicker,letterSpacing:3}}>{kicker}</span>

          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export default OrbitRingTitleOpen;
