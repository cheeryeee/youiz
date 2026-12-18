// 第36张 问题到解法：直接改编原GradientTransition，完整原版见original.tsx。
// 240帧：linear 0-80；radial 66-158；conic 142-240；交叠处保持双层运动。
import React from 'react';
import { AbsoluteFill, staticFile, useCurrentFrame } from 'remotion';
import { EASE, Grain, bezier, mix, ramp } from './_fixtures/Polish';
import { LOOKS, TYPE, TextReveal, alpha, type } from './_fixtures/Look';


export const GRADIENT_TRANSITION_DURATION = 240;

const L={...LOOKS.ember,bg:['#e2a465','#bc692d','#71320f'] as [string,string,string],ink:'#fff8ed'};

type H3 = [number, number, number];
const hsl = ([h, s, l]: H3, a = 1) => `hsla(${h.toFixed(1)},${s.toFixed(1)}%,${l.toFixed(1)}%,${a})`;
// HSL 三通道独立插值（比 RGB 不发灰）
const mixH = (a: H3, b: H3, k: number): H3 => [mix(a[0], b[0], k), mix(a[1], b[1], k), mix(a[2], b[2], k)];

// 小画布：渐变在 480×270 上画，放大 4× 铺满
const SW = 480, SH = 270;
const SLOW = bezier(0.45, 0, 0.2, 1);

const layer = (background: string, opacity: number, extra?: React.CSSProperties): React.CSSProperties => ({
  position: 'absolute', inset: 0, background, opacity, ...extra,
});

export const GradientTransition: React.FC = () => {
  const f = useCurrentFrame();

  // ── linear：角度扫过 + 色标漂移 ──
  const p1 = ramp(f, 0, 80, EASE.swift);
  const ang = mix(18, 198, p1);
  const l1a = mixH([34, 88, 66], [26, 90, 62], p1);
  const l1b = mixH([25, 76, 44], [19, 78, 42], p1);
  const l1c: H3 = [22, 64, 23];
  // 色标拉开明度（64 → 40 → 7），角度扫过时亮带的走向一眼可见
  const bg1 =
    `radial-gradient(ellipse 60% 70% at ${mix(18, 70, p1).toFixed(1)}% ${mix(10, 22, p1).toFixed(1)}%, ${hsl(l1a, 0.3)}, ${hsl(l1a, 0)} 70%), ` +
    `linear-gradient(${ang.toFixed(2)}deg, ${hsl(l1a)} 0%, ${hsl(l1b)} 34%, ${hsl(l1c)} 78%, ${hsl(l1c)} 100%)`;

  // ── radial：圆心对角游走 + 半径扩张（px 半径，CSS circle 半径只接受长度） ──
  const p2 = ramp(f, 66, 92, EASE.swift);
  const rcx = mix(24, 68, p2), rcy = mix(72, 38, p2), rr = mix(48, 80, p2);
  const core = mixH([40, 92, 76], [32, 88, 70], p2);
  const mid = mixH([28, 78, 46], [18, 74, 40], p2);
  const rpx = (rr / 100) * SW;
  const bg2 =
    `radial-gradient(circle ${rpx.toFixed(1)}px at ${rcx.toFixed(2)}% ${rcy.toFixed(2)}%, ${hsl(core)} 0%, ${hsl(mid)} 36%, ${hsl([22, 64, 24])} 100%)`;

  // ── conic：三色环 A→B→C→A 旋转，圆心在字标右后方 ──
  const p3 = ramp(f, 142, 98, SLOW);
  const from = mix(0, 250, p3);
  const bg3 =
    `conic-gradient(from ${from.toFixed(2)}deg at 64% 54%, hsl(22,84%,55%), hsl(40,86%,72%), hsl(13,78%,50%), hsl(22,84%,55%))`;

  // 交叉淡化权重（窄窗）
  const x12 = ramp(f, 66, 14, EASE.smooth);
  const x23 = ramp(f, 142, 16, EASE.smooth);
  const w1 = 1 - x12;
  const w2 = x12 - x23;
  const w3 = x23;

  const phase = f < 73 ? 0 : f < 150 ? 1 : 2;
  const captions = ["提出问题", "定位缺项", "转向改法"];
  // video-shotcraft 字标字距收拢
  const markP = ramp(f, 154, 26, EASE.snappy);
  const subP = ramp(f, 170, 20, EASE.snappy);

  return (
    <AbsoluteFill style={{ background: L.bg[2], overflow: 'hidden' }}><style>{`@font-face{font-family:MiSansCard;src:url(${staticFile('MiSans-Heavy.otf')})} *{font-family:MiSansCard,sans-serif!important}`}</style>
      {/* 背景三层：小画布作画、放大 4× */}
      <div style={{ position: 'absolute', left: 0, top: 0, width: SW, height: SH, transform: `scale(${1920 / SW})`, transformOrigin: '0 0' }}>
        <div style={layer(bg1, w1)} />
        <div style={layer(bg2, w2)} />
        {w3 > 0.001 && (
          <div style={{ position: 'absolute', inset: 0, opacity: w3 }}>
            {/* 外扩再模糊：抹掉环心尖点与色标硬带，边缘不露黑 */}
            <div style={layer(bg3, 1, { inset: -14, filter: 'blur(9px)' })} />
            {/* 外圈压暗 + 左侧压暗，给白字留对比 */}
            <div style={layer(`radial-gradient(ellipse 62% 78% at 64% 54%, rgba(95,39,12,0) 18%, rgba(95,39,12,0.55) 64%, rgba(95,39,12,0.92) 100%)`, 1)} />
            <div style={layer(`linear-gradient(90deg, rgba(95,39,12,0.55) 0%, rgba(95,39,12,0) 46%)`, 1)} />
          </div>
        )}
      </div>
      {/* 前两段同样给左侧文字区一层压暗 */}
      <div style={layer(`linear-gradient(90deg, rgba(95,39,12,0.42) 0%, rgba(95,39,12,0) 55%)`, 1 - w3)} />
      <div style={layer(`radial-gradient(ellipse 80% 80% at 50% 50%, rgba(95,39,12,0) 55%, rgba(95,39,12,0.55) 100%)`, 1)} />
      <Grain opacity={0.1} blend="soft-light" />

      {/* 前景：每段一句，动词描述该段渐变的参数运动 */}
      <div style={{ position: 'absolute', left: 160, top: 404, ...type(132, 760), color: L.ink, textShadow: `0 10px 50px ${alpha('#56250d', 0.35)}` }}>
        {f < 80 && <TextReveal text="回答太空泛" by="word" variant="blur" start={6} each={20} gap={5} out={{ start: 64, dur: 14 }} />}
      </div>
      <div style={{ position: 'absolute', left: 160, top: 404, ...type(132, 760), color: L.ink, textShadow: `0 10px 50px ${alpha('#56250d', 0.35)}` }}>
        {f >= 76 && f < 154 && <TextReveal text="把条件补齐" by="word" variant="blur" start={78} each={20} gap={5} out={{ start: 138, dur: 14 }} />}
      </div>
      {f >= 150 && (
        <div style={{ position: 'absolute', left: 160, top: 300 }}>
          <div style={{ ...type(30, 700, { caps: true }), letterSpacing: '0.3em', color: alpha(L.ink, 0.75), opacity: ramp(f, 150, 16, EASE.out) }}>
            问题到解法
          </div>
          {/* 品牌字标：标志（框描出 → 斜切划入）+ 全小写 video-shotcraft，字距收拢 */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 44, marginTop: 30,
            opacity: ramp(f, 154, 12, EASE.out),
            filter: markP < 0.98 ? `blur(${((1 - markP) * 14).toFixed(2)}px)` : undefined,
          }}>

            <div style={{
               fontSize: 156, fontWeight: 700, lineHeight: 1, whiteSpace: 'nowrap', color: L.ink,
              letterSpacing: `${mix(0.1, 0.01, markP).toFixed(4)}em`,
              textShadow: `0 12px 60px ${alpha('#56250d', 0.4)}`,
            }}>
              从输入改起
            </div>
          </div>
          <div style={{
            ...type(48, 500), color: alpha(L.ink, 0.82), marginTop: 40,
            opacity: subP, transform: `translateY(${((1 - subP) * 18).toFixed(2)}px)`,
          }}>
            讲清对象 目标 限制与输出要求
          </div>
        </div>
      )}

      {/* 底部技术注记：实时参数 + 段号 */}
      <div style={{ position: 'absolute', left: 160, right: 160, bottom: 96, opacity: ramp(f, 0, 16, EASE.out) }}>
        <div style={{ height: 1.5, background: alpha(L.ink, 0.18) }} />
        <div style={{ display: 'flex', marginTop: 22, alignItems: 'baseline' }}>
          <div style={{ ...type(30, 500, { mono: true }), color: alpha(L.ink, 0.7) }}>{captions[phase]}</div>
          <div style={{ marginLeft: 'auto', ...type(30, 600, { mono: true }), color: alpha(L.ink, 0.7) }}>
            {[0,1,2].map(i=><span key={i} style={{display:'inline-block',width:i===phase?32:9,height:9,marginLeft:10,borderRadius:8,background:L.ink,opacity:i===phase?1:.3}}/>)}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
