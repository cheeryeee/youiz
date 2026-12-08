import {CardSfx} from './CardSfx';
// List/data page -> same-center circular reveal -> circular statistic page.
// Based on video-shotcraft c05d484 CircleMatchIris.tsx and Fixtures.tsx, Apache-2.0.
// See presets/shotcraft/LICENSE and NOTICE.md. Includes both opaque original page backgrounds.
// User-approved exception: preserve original geometry, gray colors, layout and animation; use MiSans Heavy.
// Changes: content/data/trigger props, font loading, reading holds. Default values are fictional demo data.
import React, {useEffect, useState} from 'react';
import {useCurrentFrame, interpolate, Easing, staticFile, delayRender, continueRender, cancelRender} from 'remotion';


export type CircleIrisRow = readonly [label: string, value: string];
export interface CircleIrisMetric { label: string; value: string; }
export interface CircleIrisTransitionProps {
  title?: string;
  badge?: string;
  /** Exactly five rows in the original list layout. */
  rows?: readonly CircleIrisRow[];
  heading?: string;
  /** Exactly three lines in the original detail slots. */
  detailLines?: readonly string[];
  /** Exactly three statistics cards in the original positions. */
  metrics?: readonly CircleIrisMetric[];
  /** 0..100. The number and ring always share this percentage. */
  percent?: number;
  decimals?: number;
  ringLabel?: string;
  /** Local frame when the circle starts expanding. Minimum 30; default 105. */
  transitionAt?: number;
  fontSrc?: string;
}
export const CIRCLE_IRIS_TRANSITION_DURATION = 300;
export const CIRCLE_IRIS_TRANSITION_MOTION_DURATION = 140;

const G = {
  bg: '#ececea',
  panel: '#f7f7f6',
  line: '#dcdcda',
  bar: '#c2c2c0',
  ink: '#2f2f2f',
  mid: '#8f8f8d',
  card: '#ffffff',
  border: '#d8d8d6',
  side: '#3a3a3a',
  sideBar: '#5a5a58',
};


const DEFAULT_ROWS: readonly CircleIrisRow[] = [
  ['高炉温度', '1,500 ℃'],
  ['年度从业人数', '10,000 人'],
  ['转炉冶炼周期', '40 分钟'],
  ['全年粗钢产量', '100 万吨'],
  ['年度死亡人数', '80 人'],
];


const DEFAULT_TITLE = '钢铁是怎样炼成的';
const DEFAULT_BADGE = '2025 · 示意数据';
const DEFAULT_HEADING = '每年死亡比率 · 示意数据';
const DEFAULT_LINES = ['统计年度：2025 年', '年度从业人数：10,000 人', '年度死亡人数：80 人'] as const;
const DEFAULT_RING_LABEL = '2025 年';
const DEFAULT_METRICS = [{label: '2023 年', value: '1.2%'}, {label: '2024 年', value: '1.0%'}, {label: '2025 年', value: '0.8%'}] as const;

const ListPage: React.FC<{title: string; badge: string; rows: readonly CircleIrisRow[]}> = ({title, badge, rows}) => (
  <div style={{width: 1920, height: 1080, background: G.bg, display: 'flex', fontFamily: 'MiSansCardBold, sans-serif', fontWeight: 700}}>
    <div style={{width: 220, background: G.side, padding: '28px 22px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 18}}>
      <div style={{width: 40, height: 40, borderRadius: 10, background: '#777775'}}/>
      {Array.from({length: 7}).map((_, i) => <div key={i} style={{height: 12, width: `${60 + ((i * 29) % 35)}%`, background: G.sideBar, borderRadius: 6}}/>)}
    </div>
    <div style={{flex: 1, display: 'flex', flexDirection: 'column'}}>
      <div style={{height: 72, background: G.panel, borderBottom: `2px solid ${G.line}`, display: 'flex', alignItems: 'center', padding: '0 32px', gap: 20, boxSizing: 'border-box'}}>
        <div style={{height: 18, width: 180, color: G.ink, fontSize: 28, lineHeight: '18px', whiteSpace: 'nowrap'}}>{title}</div>
        <div style={{marginLeft: 'auto', height: 36, width: 320, background: '#fff', border: `2px solid ${G.line}`, borderRadius: 18, boxSizing: 'border-box', color: G.mid, fontSize: 20, lineHeight: '32px', textAlign: 'center'}}>{badge}</div>
        <div style={{width: 36, height: 36, borderRadius: 18, background: G.mid}}/>
      </div>
      <div style={{flex: 1, padding: 36, display: 'flex', flexDirection: 'column', gap: 20, boxSizing: 'border-box'}}>
        {rows.map(([label, value], i) => (
          <div key={label} style={{flex: 1, background: G.card, border: `2px solid ${G.border}`, borderRadius: 14, display: 'flex', alignItems: 'center', gap: 24, padding: '0 28px', boxSizing: 'border-box'}}>
            <div style={{width: 44, height: 44, borderRadius: 10, background: G.mid}}/>
            <div style={{height: 14, width: `${30 + ((i * 23) % 25)}%`, color: G.ink, fontSize: 36, lineHeight: '14px', whiteSpace: 'nowrap'}}>{label}</div>
            <div style={{marginLeft: 'auto', height: 12, width: 120, color: G.mid, fontSize: 26, lineHeight: '12px', whiteSpace: 'nowrap', textAlign: 'right'}}>{value}</div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// FakeDashboard variant B 第 2 行左侧 44px 头像的圆心(手算自 fixture 布局)
const CX = 308;
const CY = 384.8;

const CircleIrisContent: React.FC<Omit<CircleIrisTransitionProps, 'fontSrc'>> = ({
  title = DEFAULT_TITLE,
  badge = DEFAULT_BADGE,
  rows = DEFAULT_ROWS,
  heading = DEFAULT_HEADING,
  detailLines = DEFAULT_LINES,
  metrics = DEFAULT_METRICS,
  percent = 0.8,
  decimals = 1,
  ringLabel = DEFAULT_RING_LABEL,
  transitionAt = 105,
}) => {
  const frame = useCurrentFrame();
  if (rows.length !== 5 || detailLines.length !== 3 || metrics.length !== 3) throw new Error('CircleIrisTransition preserves five rows, three detail lines and three metrics.');
  if (!Number.isFinite(percent) || percent < 0 || percent > 100) throw new Error('percent must be between 0 and 100.');
  if (!Number.isInteger(decimals) || decimals < 0 || decimals > 2) throw new Error('decimals must be 0, 1 or 2.');
  if (!Number.isFinite(transitionAt) || transitionAt < 30) throw new Error('transitionAt must be at least 30 frames.');
  const f = Math.min(139, Math.max(0, frame - (transitionAt - 30)));

  // ---- 景 A:头像脉冲(帧 0–30,两次呼吸) ----
  const pulseT = Math.min(f, 30) / 30;
  const scale = f < 30 ? 1 + 0.45 * Math.abs(Math.sin(pulseT * Math.PI * 2)) : 1;
  // 两道扩散光环
  const waves = [0, 14].map((start) => {
    const p = interpolate(f, [start, start + 16], [0, 1], {
      extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    });
    return { r: 22 + p * 40, o: f < start + 16 ? 0.85 * (1 - p) : 0 };
  });

  // ---- 光圈:景 B 从同一圆心炸开 ----
  const irisR = interpolate(f, [30, 75], [22, 2100], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  // ---- 景 B 圆环:半径从 22 长到 170,"接住"头像的圆 ----
  const ringR = interpolate(f, [30, 70], [22, 170], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const ringW = interpolate(f, [30, 70], [12, 40], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  // 描边 sweep 到 percent
  const sweep = interpolate(f, [45, 100], [0, percent / 100], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const circ = 2 * Math.PI * ringR;
  const num = (sweep * 100).toFixed(decimals);
  const numOpacity = interpolate(f, [68, 88], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const furnitureOpacity = interpolate(f, [60, 85], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  return (
    <div style={{ width: 1920, height: 1080, position: 'relative', overflow: 'hidden', background: G.bg }}>
      <CardSfx cues={[{at: 0, action: 'pop' as const, sound: 'text-tap'}, {at: transitionAt, action: 'swipe' as const, sound: 'swipe'}, {at: transitionAt + 70, action: 'merge' as const, sound: 'soft-land'}]} />
      {/* ===== 景 A:列表面板 ===== */}
      <ListPage title={title} badge={badge} rows={rows} />
      {/* 白色补丁盖住 fixture 自带的圆角方块,再叠真正的圆形头像 */}
      <div style={{ position: 'absolute', left: CX - 23, top: CY - 23, width: 46, height: 46, background: G.card }} />
      <div style={{
        position: 'absolute', left: CX - 22, top: CY - 22, width: 44, height: 44,
        borderRadius: 22, background: G.mid, border: `3px solid ${G.ink}`,
        boxSizing: 'border-box', transform: `scale(${scale})`,
      }} />
      {/* 脉冲扩散光环 */}
      <svg width={1920} height={1080} style={{ position: 'absolute', left: 0, top: 0 }}>
        {waves.map((w, i) => (
          <circle key={i} cx={CX} cy={CY} r={w.r} fill="none" stroke={G.ink} strokeWidth={4} opacity={w.o} />
        ))}
      </svg>

      {/* ===== 景 B:深色圆环图表页,从同一圆心以光圈长出 ===== */}
      {f >= 30 && (
        <div style={{
          position: 'absolute', left: 0, top: 0, width: 1920, height: 1080,
          background: G.ink,
          clipPath: `circle(${irisR}px at ${CX}px ${CY}px)`,
        }}>
          {/* 圆环 donut:圆心与头像严格同点 */}
          <svg width={1920} height={1080} style={{ position: 'absolute', left: 0, top: 0 }}>
            {/* 底轨 */}
            <circle cx={CX} cy={CY} r={ringR} fill="none" stroke="#5a5a58" strokeWidth={ringW} />
            {/* sweep 弧,从正上方起 */}
            <circle
              cx={CX} cy={CY} r={ringR} fill="none" stroke="#ececea"
              strokeWidth={ringW} strokeLinecap="round"
              strokeDasharray={`${sweep * circ} ${circ}`}
              transform={`rotate(-90 ${CX} ${CY})`}
            />
          </svg>
          {/* 中央大数字 */}
          <div style={{
            position: 'absolute', left: CX - 150, top: CY - 80, width: 300, height: 160,
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            opacity: numOpacity,
          }}>
            <div style={{ fontFamily: 'MiSansCardBold, sans-serif', fontWeight: 700, fontSize: 96, color: '#f2f2f0', letterSpacing: -2 }}>
              {num}%
            </div>
            <div style={{ marginTop: 6, height: 12, width: 130, color: '#8f8f8d', fontFamily: 'MiSansCardBold, sans-serif', fontWeight: 700, fontSize: 22, lineHeight: '12px', textAlign: 'center' }}>{ringLabel}</div>
          </div>
          {/* 右侧页面家具:标题 + 统计条,证明这是一整页 */}
          <div style={{ position: 'absolute', left: 680, top: 260, opacity: furnitureOpacity, display: 'flex', flexDirection: 'column', gap: 30, fontFamily: 'MiSansCardBold, sans-serif', fontWeight: 700 }}>
            <div style={{ height: 34, width: 520, color: '#c2c2c0', fontSize: 36, lineHeight: '34px', whiteSpace: 'nowrap' }}>{heading}</div>
            <div style={{ height: 16, width: 780, color: '#8f8f8d', fontSize: 26, lineHeight: '16px' }}>{detailLines[0]}</div>
            <div style={{ height: 16, width: 640, color: '#8f8f8d', fontSize: 26, lineHeight: '16px' }}>{detailLines[1]}</div>
            <div style={{ height: 16, width: 700, color: '#8f8f8d', fontSize: 26, lineHeight: '16px' }}>{detailLines[2]}</div>
            <div style={{ display: 'flex', gap: 28, marginTop: 24 }}>
              {[0, 1, 2].map((i) => (
                <div key={i} style={{ width: 240, height: 150, background: '#454543', border: '2px solid #5a5a58', borderRadius: 14, padding: 20, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div style={{ height: 12, width: `${55 + i * 12}%`, color: '#8f8f8d', fontSize: 22, lineHeight: '12px', whiteSpace: 'nowrap' }}>{metrics[i].label}</div>
                  <div style={{ height: 30, width: '45%', color: '#c2c2c0', fontSize: 30, lineHeight: '30px', marginTop: 'auto' }}>{metrics[i].value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};


export const CircleIrisTransition: React.FC<CircleIrisTransitionProps> = ({fontSrc = staticFile('fonts/misans/MiSans-Heavy.otf'), ...content}) => {
  const [ready, setReady] = useState(false);
  const [handle] = useState(() => delayRender('Load MiSans Heavy for original circle transition'));
  useEffect(() => {
    const font = new FontFace('MiSansCardBold', `url("${fontSrc}")`, {weight: '700'});
    font.load().then(loaded => {
      document.fonts.add(loaded);
      setReady(true);
      continueRender(handle);
    }).catch(cancelRender);
  }, [fontSrc, handle]);
  return ready ? <CircleIrisContent {...content}/> : null;
};
export default CircleIrisTransition;
