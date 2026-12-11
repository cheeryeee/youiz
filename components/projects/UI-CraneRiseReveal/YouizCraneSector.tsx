// Adapted from video-shotcraft CraneRiseReveal; original geometry, porcelain stage, camera and sweeps retained.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { CameraMotionBlur } from '@remotion/motion-blur';
import { bezier, ramp, mix, EASE, FONT, softShadow } from './Polish';
import { LOOKS, Stage, alpha, springAt } from './Look';
import { FONTS } from './fonts';

export const CRANE_RISE_REVEAL_DURATION = 165; // 特写 hold 24f + 拉升 102f + 落定/余波/hold 39f

const L = LOOKS.porcelain;
const HOLD = 24;
const MOVE_END = 126;
const BLUR_END = 64; // 速度降到峰值 ~35% 以下即撤运动模糊（慢段包了会抹软文字）
const FLIP = 134; // Actual direction-pill pulse, never a new quote.
const crane = bezier(0.2, 0, 0.25, 1);

const WX = 120, WY = 90, WW = 1680, WH = 900; // 产品窗口
const PAD = 48;
const CX = WX + PAD; // 内容左缘
const BAR_H = 72;
const HEAD_Y = WY + BAR_H; // 页头顶
const THEAD_Y = WY + 262; // 表头
const ROW0 = WY + 302;
const ROW_H = 48;
const ROWS = 12;
const TRACK = 9; // 被追踪的那一行
const rowTop = (i: number) => ROW0 + i * ROW_H;

const COL = { id: 0, route: 172, carrier: 560, eta: 790, status: 930, prog: 1150, kg: 1480 };

const S0 = 3.0;
const BREATH = 0.015;
const F0X = 441; // 特写对准点 x：追踪点落在画面左缘 ~60px，窗口左边框刚好出画
const F1 = { x: 960, y: 540 };
const camAt = (frame: number) => {
  const breath = ramp(frame, 0, HOLD, EASE.smooth);
  const e = crane(Math.min(1, Math.max(0, (frame - HOLD) / (MOVE_END - HOLD))));
  const s0 = S0 * (1 + BREATH * breath);
  const s = mix(s0, 1, e);
  const fy0 = WY + WH - 30 - 540 / s0;
  const fx = mix(F0X, F1.x, e);
  const fy = mix(fy0, F1.y, e);
  return { s, e, tx: 960 - fx * s, ty: 540 - fy * s, visTop: fy - 540 / s };
};

export const ROW_SWEEP_TRIGGER_FRAMES = Array.from({ length: ROWS }, (_, i) => {
  if (camAt(HOLD).visTop <= rowTop(i)) return -1;
  for (let f = HOLD; f <= MOVE_END; f++) if (camAt(f).visTop <= rowTop(i) + 2) return f;
  return MOVE_END;
});
const HEAD_TRIG = (() => {
  for (let f = HOLD; f <= MOVE_END; f++) if (camAt(f).visTop <= HEAD_Y + 60) return f;
  return MOVE_END;
})();

export type SectorRow = {code:string; name:string; level?:number|null; stockCount?:number; changePct:number; turnoverYi:number};
export type SectorDataset = {
 title?:string; eyebrow?:string; tabs?:string[]; searchLabel?:string; nameLabel?:string; changeLabel?:string; directionLabel?:string; barLabel?:string; amountLabel?:string; date:string; timeLabel:string; sourceLabel:string; totalTurnoverYi?:number; kpiValue?:number; kpiLabel:string; kpiDetail?:string; levelLabel?:string; rows:SectorRow[];
};
// Trigger counting when the subject is visible, so small totals do not finish offscreen.
export const KPI_COUNT_START = Math.max(MOVE_END - 28, HEAD_TRIG - 5);
export const getKpiCounterProgress = (frame:number) => ramp(frame, KPI_COUNT_START, 36, EASE.smooth);
export const getRowCounterProgress = (frame:number, i:number) => {
  const at = i === TRACK ? 0 : ROW_SWEEP_TRIGGER_FRAMES[i] >= 0
    ? Math.max(0, ROW_SWEEP_TRIGGER_FRAMES[i] - 4) : HOLD + 4;
  return ramp(frame, at, i === TRACK ? 120 : 84, EASE.smooth);
};
const marketColor = (n:number) => n>0 ? '#d94b50' : n<0 ? '#00866f' : L.ink2;
const fixed = (n:number) => n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const signed = (n:number) => `${n>0 ? '+' : ''}${n.toFixed(2)}%`;
const YouizMark: React.FC<{style?:React.CSSProperties}> = ({style}) => (
 <svg width={32} height={32} viewBox="0 0 32 32" style={style}>
  <path d="M7 5v9c0 4 3 7 7 7h4V5h7v16c0 6-4 10-10 10H9v-6h6c3 0 4-1 4-4h-5C6 21 2 17 2 10V5Z" fill={L.ink} transform="translate(3,-2) scale(.85)" />
 </svg>
);

const text = (size: number, weight: number, color: string, extra: React.CSSProperties = {}): React.CSSProperties => ({
  position: 'absolute', fontFamily: FONT.sans, fontSize: size, fontWeight: weight, color, whiteSpace: 'nowrap',
  letterSpacing: size >= 40 ? '-0.03em' : '-0.01em', lineHeight: 1, fontVariantNumeric: 'tabular-nums', ...extra,
});

const Pill: React.FC<{changePct:number; x:number; y:number; scale?:number}> = ({changePct,x,y,scale=1}) => {
 const fg=marketColor(changePct);
 return <div style={{position:'absolute',left:x,top:y,height:28,padding:'0 13px 0 10px',borderRadius:14,background:alpha(fg,.1),display:'flex',alignItems:'center',gap:7,transform:`scale(${scale})`,transformOrigin:'0% 50%'}}>
  <div style={{width:7,height:7,borderRadius:4,background:fg}} />
  <span style={{fontFamily:FONTS.heading,fontSize:17,fontWeight:600,color:fg,letterSpacing:'-0.005em'}}>{changePct>0 ? '上涨' : changePct<0 ? '下跌' : '平盘'}</span>
 </div>;
};

const RowView: React.FC<{ i:number; frame:number; data:SectorDataset }> = ({ i, frame, data }) => {
  const r = data.rows[i];
  const top = rowTop(i);
  const tracked = i === TRACK;
  const flip = tracked ? springAt(frame, FLIP, { damping: 16, stiffness: 190 }) : 0;
  const count = getRowCounterProgress(frame, i);
  const shownCount = r.stockCount ?? r.level;
  const shownChange = r.changePct * count;
  const shownTurnover = r.turnoverYi * count;
  const prog = shownTurnover / Math.max(...data.rows.map(row => row.turnoverYi), 1);
  const pulse = tracked ? Math.sin(Math.PI * ramp(frame, FLIP, 14, EASE.linear)) : 0;
  const pillPop = 1 + .08 * pulse * Math.min(1, flip);
  const beat = 0.5 + 0.5 * Math.sin(frame / 5.5);
  const ty = top + ROW_H / 2;
  const fg = L.ink;
  const focus = tracked ? 1 : mix(0.38, 1, ramp(frame, HOLD - 2, 28, EASE.out));
  return (
    <div style={{ opacity: focus }}>
      {tracked && (
        <div style={{
          position: 'absolute', left: WX + 10, top: top + 3, width: WW - 20, height: ROW_H - 6, borderRadius: 12,
          background: `linear-gradient(90deg, ${alpha(L.accent, 0.11)} 0%, ${alpha(L.accent, 0.05)} 60%, ${alpha(L.accent, 0.03)} 100%)`,
          boxShadow: `inset 0 0 0 1px ${alpha(L.accent, 0.22)}`,
        }} />
      )}
      {!tracked && i < ROWS - 1 && i !== TRACK - 1 && (
        <div style={{ position: 'absolute', left: CX, top: top + ROW_H - 0.5, width: WW - PAD * 2, height: 1, background: L.line }} />
      )}
      {tracked && (
        <>
          <div style={{ position: 'absolute', left: CX - 26, top: ty - 5, width: 10, height: 10, borderRadius: 5, background: L.accent }} />
          <div style={{
            position: 'absolute', left: CX - 26 - 6 * beat, top: ty - 5 - 6 * beat, width: 10 + 12 * beat, height: 10 + 12 * beat,
            borderRadius: 20, border: `1.5px solid ${alpha(L.accent, 0.5 * (1 - beat))}`,
          }} />
        </>
      )}
      <span style={text(20, 600, tracked ? L.accent : L.ink2, { left: CX + COL.id, top: ty - 10, fontFamily: FONT.mono, letterSpacing: '0em' })}>{r.code}</span>
      <span style={text(21, 600, fg, { left: CX + COL.route, top: ty - 11 })}>
        {r.name}
      </span>
      <span style={text(20, 500, L.ink2, { left: CX + COL.carrier, top: ty - 10 })}>{shownCount == null ? '—' : r.stockCount !== undefined || data.levelLabel === '公司家数' ? Math.round(shownCount * count).toLocaleString('en-US') : fixed(shownCount * count)}</span>
      <span style={text(20, 500, marketColor(r.changePct), { left: CX + COL.eta, top: ty - 10 })}>{signed(shownChange)}</span>
      <Pill changePct={r.changePct} x={CX + COL.status} y={ty - 14} scale={pillPop} />
      {/* Count-up amount and bar grow together, then settle on the sourced snapshot. */}
      <div style={{ position: 'absolute', left: CX + COL.prog, top: ty - 3, width: 260, height: 6, borderRadius: 3, background: 'rgba(15,30,60,0.07)' }}>
        <div style={{
          width: `${prog * 100}%`, height: '100%', borderRadius: 3,
          background: tracked ? L.accent : alpha(L.ink, 0.32),
        }} />
      </div>
      <span style={text(20, 500, L.ink2, { left: CX + COL.kg, top: ty - 10, width: 108, textAlign: 'right' })}>
        {fixed(shownTurnover)}
      </span>
    </div>
  );
};

const fmt = (n:number) => Math.round(n).toLocaleString('en-US');

const World: React.FC<{ frame:number; data:SectorDataset }> = ({ frame, data }) => {
  const elev = mix(6, 34, ramp(frame, HOLD + 30, MOVE_END - HOLD - 20, EASE.swift));
  const kpi = (data.kpiValue ?? data.totalTurnoverYi ?? 0) * getKpiCounterProgress(frame);
  const headOn = ramp(frame, HEAD_TRIG - 8, 20, EASE.out);
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div style={{
        position: 'absolute', left: WX, top: WY, width: WW, height: WH, borderRadius: 28, background: L.surface,
        boxShadow: `inset 0 0 0 1px ${L.line}, ${softShadow(elev, { color: L.shadow, strength: 1.15 })}, 0 ${elev * 2}px ${elev * 4}px -${elev}px ${alpha(L.shadow, 0.14)}`,
      }} />
      {/* 顶栏 */}
      <div style={{ position: 'absolute', left: WX, top: WY, width: WW, height: BAR_H, borderBottom: `1px solid ${L.line}` }} />
      {/* youiz wordmark, original brand position and dimensions. */}
      <YouizMark style={{ position: 'absolute', left: CX - 3, top: WY + 20 }} />
      <span style={text(22, 700, L.ink, { left: CX + 38, top: WY + 25, fontFamily: FONTS.heading, letterSpacing: '0.02em' })}>youiz</span>
      <div style={{ position: 'absolute', left: CX + 250, top: WY, height: BAR_H, display: 'flex', gap: 40 }}>
        {(data.tabs ?? ['市场', '板块行情', '指数', '自选', '资讯']).map((t, k) => (
          <div key={t} style={{ position: 'relative', height: BAR_H, display: 'flex', alignItems: 'center' }}>
            <span style={{ ...text(18, k === 1 ? 600 : 500, k === 1 ? L.ink : L.ink3), position: 'relative' }}>{t}</span>
            {k === 1 && <div style={{ position: 'absolute', left: -2, right: -2, bottom: -1, height: 2, background: L.ink }} />}
          </div>
        ))}
      </div>
      <div style={{ position: 'absolute', left: WX + WW - PAD - 330, top: WY + 18, width: 270, height: 36, borderRadius: 10, background: L.surface2, boxShadow: `inset 0 0 0 1px ${L.line}` }}>
        <span style={text(17, 500, L.ink3, { left: 16, top: 10 })}>{data.searchLabel ?? '搜索板块'}</span>
        <span style={text(14, 600, L.ink3, { left: 228, top: 11, fontFamily: FONT.mono })}>搜索</span>
      </div>
      <div style={{ position: 'absolute', left: WX + WW - PAD - 40, top: WY + 18, width: 36, height: 36, borderRadius: 18, background: 'linear-gradient(135deg, #9fb4ff, #2f5bff)' }} />

      {/* 页头：标题 + KPI */}
      <div style={{ opacity: 0.35 + 0.65 * headOn }}>
        <span style={text(16, 700, L.accent, { left: CX, top: HEAD_Y + 44, letterSpacing: '0.16em' })}>{data.eyebrow ?? '中国股票 · 板块行情'}</span>
        <span style={text(64, 700, L.ink, { left: CX - 3, top: HEAD_Y + 76, letterSpacing: '-0.035em' })}>{data.title ?? '中国股票板块'}</span>
        <span style={text(20, 500, L.ink3, { left: CX, top: HEAD_Y + 152 })}>{data.date} · {data.timeLabel} · {data.sourceLabel}</span>
        <span style={text(104, 750, L.ink, { left: WX + WW - PAD - 520, top: HEAD_Y + 46, width: 520, textAlign: 'right', letterSpacing: '-0.045em' })}>{fmt(kpi)}</span>
        <span style={text(20, 500, L.ink3, { left: WX + WW - PAD - 520, top: HEAD_Y + 158, width: 520, textAlign: 'right' })}>
          {data.kpiLabel}{data.kpiDetail && <span style={{color:L.ink3,fontSize:17,fontWeight:500}}>{' · '}{data.kpiDetail}</span>}
        </span>
      </div>

      {/* 表头 */}
      {[['代码', COL.id], [data.nameLabel ?? '板块名称', COL.route], [data.levelLabel ?? '公司家数', COL.carrier], [data.changeLabel ?? '涨跌幅', COL.eta], [data.directionLabel ?? '方向', COL.status], [data.barLabel ?? '成交额对比', COL.prog]].map(([t, x]) => (
        <span key={t as string} style={text(14, 700, L.ink3, { left: CX + (x as number), top: THEAD_Y + 14, letterSpacing: '0.14em' })}>{t}</span>
      ))}
      <span style={text(14, 700, L.ink3, { left: CX + COL.kg, top: THEAD_Y + 14, width: 108, textAlign: 'right', letterSpacing: '0.14em' })}>{data.amountLabel ?? '成交额 / 亿元'}</span>
      <div style={{ position: 'absolute', left: CX, top: ROW0 - 1, width: WW - PAD * 2, height: 1, background: L.line }} />

      {data.rows.map((_, i) => <RowView key={i} i={i} frame={frame} data={data} />)}
    </div>
  );
};

const Cam: React.FC<{ frame: number; children: React.ReactNode }> = ({ frame, children }) => {
  const { s, tx, ty } = camAt(frame);
  return (
    <div style={{ position: 'absolute', width: 1920, height: 1080, transformOrigin: '0 0', transform: `translate(${tx}px, ${ty}px) scale(${s})` }}>
      {children}
    </div>
  );
};

const DOTS = (() => {
  const out: { x: number; y: number }[] = [];
  for (let y = -600; y <= 1700; y += 48) for (let x = -900; x <= 2800; x += 48) out.push({ x, y });
  return out;
})();
const BackDots: React.FC<{ frame: number }> = ({ frame }) => {
  const { s, tx, ty } = camAt(frame);
  const k = 0.35;
  const sp = 1 + (s - 1) * k;
  const px = 960 + (tx + 960 * s - 960) * k - 960 * sp; // 让视差层与主相机同心
  const py = 540 + (ty + 540 * s - 540) * k - 540 * sp;
  return (
    <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
      <g transform={`translate(${px.toFixed(2)} ${py.toFixed(2)}) scale(${sp.toFixed(4)})`}>
        {DOTS.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={1.6} fill={alpha(L.ink, 0.13)} />)}
      </g>
    </svg>
  );
};

const Page: React.FC<{data:SectorDataset}> = ({data}) => {
  const frame = useCurrentFrame();
  return (
  <AbsoluteFill style={{ overflow: 'hidden' }}>
    <Stage look={L} keyLight={{ x: 0.5, y: 0.02 }} fill={{ x: 0.85, y: 1 }} grain={0} vignette={0.14}>
      <BackDots frame={frame} />
    </Stage>
    <Cam frame={frame}>
      <World frame={frame} data={data} />
    </Cam>
  </AbsoluteFill>
  );
};

const Sweeps: React.FC<{ frame: number }> = ({ frame }) => (
  <AbsoluteFill style={{ overflow: 'hidden', pointerEvents: 'none' }}>
    <Cam frame={frame}>
      {ROW_SWEEP_TRIGGER_FRAMES.map((t, i) => {
        if (t < 0 || i === TRACK) return null;
        const p = ramp(frame, t, 20, EASE.out);
        const op = Math.min(1, ramp(frame, t, 3, EASE.linear)) * (1 - ramp(frame, t + 6, 18, EASE.out));
        if (op <= 0.002) return null;
        const head = mix(-0.2, 1.1, p);
        return (
          <div key={i} style={{
            position: 'absolute', left: WX + 10, top: rowTop(i) + 3, width: WW - 20, height: ROW_H - 6, borderRadius: 12, opacity: op,
            background: `linear-gradient(90deg, ${alpha(L.accent, 0.03)} 0%, ${alpha(L.accent, 0.14)} ${(head * 100).toFixed(1)}%, ${alpha(L.accent, 0)} ${((head + 0.22) * 100).toFixed(1)}%)`,
            boxShadow: `inset 0 0 0 1px ${alpha(L.accent, 0.18)}`,
          }} />
        );
      })}
    </Cam>
  </AbsoluteFill>
);

export const YouizCraneSector: React.FC<{data:SectorDataset}> = ({data}) => {
  const frame = useCurrentFrame();
  const fast = frame > HOLD + 1 && frame < BLUR_END;
  const vig = 1 - ramp(frame, HOLD, 60, EASE.swift);
  return (
    <AbsoluteFill style={{ background: L.bg[1], overflow: 'hidden' }}>
      {fast ? (
        <CameraMotionBlur shutterAngle={150} samples={10}>
          <Page data={data} />
        </CameraMotionBlur>
      ) : (
        <Page data={data} />
      )}
      <Sweeps frame={frame} />
      <AbsoluteFill style={{
        pointerEvents: 'none', opacity: vig,
        background: `radial-gradient(ellipse 75% 70% at 45% 58%, ${alpha(L.shadow, 0)} 55%, ${alpha(L.shadow, 0.16)} 100%)`,
      }} />
    </AbsoluteFill>
  );
};
