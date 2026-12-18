// 第34张 结尾行动清单：在原CardFlipReveal上修改；原始源码完整保存在original.tsx。
// 240帧，66帧开始，14帧错峰，4帧预备+16帧翻转+原弹簧落定。
import React from 'react';
import { AbsoluteFill, staticFile, useCurrentFrame } from 'remotion';
import { EASE, FONT, bezier, mix, ramp } from './_fixtures/Polish';
import { LOOKS, Stage, TextReveal, alpha, springAt, type } from './_fixtures/Look';


export const CARD_FLIP_REVEAL_DURATION = 240;

const L = {...LOOKS.ember, bg:['#e77b2b','#c65b19','#78300e'] as [string,string,string], light:'#ffcb8c'};
const GOLD = L.accent2;
const CW = 480;
const CH = 620;
const GAP = 48;
const X0 = (1920 - (CW * 3 + GAP * 2)) / 2; // 192
const Y = 330;
const FLIP0 = 66;
const STAGGER = 14;
const PRE = 4; // 预备帧
const FLIP = 16; // 翻转帧
const PEAK_DEG = 194;

const flipEase = bezier(0.55, 0, 0.3, 1);

// 卡 i 在帧 f 的翻转角：0 → −10（预备）→ 194（加速翻转）→ 180（弹簧落定）
const angleAt = (f: number, i: number) => {
  const s = FLIP0 + i * STAGGER;
  if (f < s + PRE) return -10 * ramp(f, s, PRE, EASE.out);
  if (f < s + PRE + FLIP) return mix(-10, PEAK_DEG, ramp(f, s + PRE, FLIP, flipEase));
  return PEAK_DEG - (PEAK_DEG - 180) * springAt(f, s + PRE + FLIP, { damping: 15, stiffness: 190 });
};

const FEATURES = [{"name": "选个小任务", "desc": "把今天的知识放进真实工作", "lines": ["范围先小一点", "目标说清楚一点", "结果容易检查"], "value": "定个目标", "label": "选一件今天能开始的事", "detail": "写下想得到的具体结果"}, {"name": "按方法尝试", "desc": "不要同时改动所有条件", "lines": ["准备必要材料", "按关键步骤推进", "记下哪里卡住"], "value": "实际跑通", "label": "先完成一次完整的尝试", "detail": "记录输入与最终输出"}, {"name": "回头做复盘", "desc": "从结果决定下一步怎么改", "lines": ["哪些做法有效", "哪些地方有偏差", "下次只先改哪里"], "value": "继续调整", "label": "依据反馈保留或修改方法", "detail": "把经验补回自己的模板"}];
const FrontUI: React.FC<{i:number;frame:number}> = ({i,frame}) => (
 <div>{FEATURES[i].lines.map((line,k)=><div key={line} style={{display:'flex',alignItems:'center',gap:16,marginTop:k?26:0,color:L.ink,fontSize:30,lineHeight:1.5}}><div style={{width:8,height:8,flexShrink:0,borderRadius:4,background:GOLD}}/>{line}</div>)}</div>
);

// 受光着色：面偏离正面越多越暗；60–120° 区间一道随角度从左扫到右的窄受光（只在侧棱最薄附近）
const FaceLight: React.FC<{ angle: number; dark: boolean }> = ({ angle, dark }) => {
  const c = Math.abs(Math.cos((angle * Math.PI) / 180));
  const shade = (1 - c) * (dark ? 0.55 : 0.4);
  const band = Math.max(0, 1 - Math.abs(angle - 90) / 34);
  const pos = mix(-20, 120, Math.min(1, Math.max(0, (angle - 56) / 68)));
  return (
    <>
      <div style={{ position: 'absolute', inset: 0, background: '#000', opacity: shade }} />
      {band > 0.01 && (
        <div style={{
          position: 'absolute', inset: 0, opacity: band * (dark ? 0.5 : 0.35),
          background: `linear-gradient(100deg, rgba(255,255,255,0) ${pos - 12}%, rgba(255,255,255,0.9) ${pos}%, rgba(255,255,255,0) ${pos + 12}%)`,
        }} />
      )}
    </>
  );
};

const FlipCard: React.FC<{ i: number; frame: number }> = ({ i, frame }) => {
  const angle = angleAt(frame, i);
  const f = FEATURES[i];
  const s = FLIP0 + i * STAGGER;
  const lift = Math.max(0, Math.sin((Math.min(180, Math.max(0, angle)) * Math.PI) / 180));
  const land = s + PRE + FLIP;
  const num = springAt(frame, land - 2, { damping: 18, stiffness: 160 });
  const lab = ramp(frame, land + 2, 14, EASE.snappy);
  return (
    <div style={{ position: 'absolute', inset: 0, perspective: 1600 }}>
      <div style={{
        position: 'absolute', inset: 0, transformStyle: 'preserve-3d',
        transform: `translateZ(${(lift * 60).toFixed(2)}px) rotateY(${angle.toFixed(3)}deg)`,
      }}>
        {/* 正面：暗色功能卡 */}
        <div style={{
          position: 'absolute', inset: 0, backfaceVisibility: 'hidden', borderRadius: 34, overflow: 'hidden',
          background: `linear-gradient(180deg, #3b2217 0%, ${L.surface} 48%, #20120b 100%)`,
          boxShadow: `inset 0 0 0 1.5px ${alpha('#ffffff', 0.09)}, inset 0 2px 0 ${alpha('#ffffff', 0.08)}`,
          fontFamily: FONT.sans,
        }}>
          <div style={{ position: 'absolute', left: 40, top: 40, display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ fontFamily: FONT.mono, fontSize: 22, fontWeight: 600, color: L.ink3 }}></div>
            <div style={{ ...type(22, 700, { caps: true }), color: L.ink2, letterSpacing: '0.16em' }}>记住的事</div>
          </div>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 112 }}>
            <FrontUI i={i} frame={frame} />
          </div>
          <div style={{ position: 'absolute', left: 40, right: 40, bottom: 40 }}>
            <div style={{ ...type(52, 750), color: L.ink }}>{f.name}</div>
            <div style={{ ...type(28, 450), color: L.ink2, marginTop: 10 }}>{f.desc}</div>
          </div>
          <FaceLight angle={angle} dark />
        </div>
        {/* 背面：瓷白结论卡 */}
        <div style={{
          position: 'absolute', inset: 0, backfaceVisibility: 'hidden', transform: 'rotateY(180deg)', borderRadius: 34, overflow: 'hidden',
          background: 'linear-gradient(180deg, #fff9ed 0%, #f5e4c9 100%)',
          boxShadow: `inset 0 0 0 1.5px rgba(0,0,0,0.06), inset 0 2px 0 rgba(255,255,255,0.9)`,
          fontFamily: FONT.sans, color: '#0d0d0f',
        }}>
          <div style={{ position: 'absolute', left: 40, top: 40, display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 12, height: 12, borderRadius: 6, background: '#b8925a' }} />
            <div style={{ ...type(22, 700, { caps: true }), color: '#6b6a66', letterSpacing: '0.16em' }}>{f.name}</div>
          </div>
          <div style={{position:'absolute',left:40,right:40,top:112}}>
            <div style={{height:3,width:60,background:'#e57527',marginBottom:24}}/>
            <div style={{fontSize:30,lineHeight:1.55,color:'#6b4c36'}}>{f.detail}</div>
            <div style={{marginTop:24,fontSize:24,color:'#a56b3e'}}>现在去做</div>
          </div>
          <div style={{ position: 'absolute', left: 36, right: 30, bottom: 148 }}>
            <div style={{
              ...type(f.value.length>4?70:86, 800), letterSpacing: '-0.02em', lineHeight: 1.1, color: '#0d0d0f', whiteSpace: 'nowrap',
              transform: `scale(${mix(1.08, 1, num).toFixed(4)})`, transformOrigin: 'left bottom',
            }}>{f.value}</div>
          </div>
          <div style={{
            position: 'absolute', left: 40, right: 40, bottom: 48, ...type(30, 550), color: '#3d3c39',
            opacity: lab, transform: `translateY(${((1 - lab) * 14).toFixed(2)}px)`,
          }}>{f.label}</div>
          <FaceLight angle={180 - angle} dark={false} />
        </div>
      </div>
    </div>
  );
};

export const CardFlipReveal: React.FC = () => {
  const frame = useCurrentFrame();
  const push = 1 + 0.03 * ramp(frame, 0, 240, EASE.smooth);
  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}><style>{`@font-face{font-family:MiSansCard;src:url(${staticFile('MiSans-Heavy.otf')})} *{font-family:MiSansCard,sans-serif!important}`}</style>
      <Stage look={L} keyLight={{ x: 0.5, y: -0.05 }} fill={{ x: 0.5, y: 1.1 }} horizon={0.88} intensity={0.9}>
        {/* 镜面地板：地平线以下略亮的反射面 */}
        <div style={{
          position: 'absolute', left: 0, right: 0, top: Y + CH, bottom: 0,
          background: `linear-gradient(180deg, ${alpha('#ffffff', 0.035)} 0%, ${alpha('#ffffff', 0)} 60%)`,
          borderTop: `1px solid ${alpha('#ffffff', 0.06)}`,
        }} />
      </Stage>
      <AbsoluteFill style={{ transform: `scale(${push.toFixed(4)})`, transformOrigin: '50% 60%' }}>
        {/* 标题 */}
        <div style={{ position: 'absolute', left: X0, top: 118, fontFamily: FONT.sans }}>
          <div style={{ ...type(26, 700, { caps: true }), color: GOLD, letterSpacing: '0.18em' }}>
            <TextReveal text="结尾行动清单" by="word" variant="blur" start={0} each={14} gap={2} />
          </div>
          <div style={{ ...type(70, 760), color: L.ink, marginTop: 18 }}>
            <TextReveal text="看完之后 先做这三件事" by="word" variant="rise" start={2} each={18} gap={2.5} />
          </div>
        </div>
        {[0, 1, 2].map((i) => (
          <React.Fragment key={i}>
            {/* 倒影：同一张卡竖直镜像，遮罩渐隐 */}
            <div style={{
              position: 'absolute', left: X0 + i * (CW + GAP), top: Y + CH + 6, width: CW, height: CH,
              transform: 'scaleY(-1)', transformOrigin: 'center', opacity: 0.22,
              WebkitMaskImage: 'linear-gradient(0deg, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0) 26%)',
              maskImage: 'linear-gradient(0deg, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0) 26%)',
            }}>
              <FlipCard i={i} frame={frame} />
            </div>
            {/* 接地影 */}
            <div style={{
              position: 'absolute', left: X0 + i * (CW + GAP) + 30, width: CW - 60, top: Y + CH - 18, height: 36, borderRadius: '50%',
              background: 'radial-gradient(ellipse 50% 50% at 50% 50%, rgba(0,0,0,0.7), rgba(0,0,0,0) 70%)',
              transform: `scaleX(${Math.max(0.12, Math.abs(Math.cos((angleAt(frame, i) * Math.PI) / 180))).toFixed(3)})`,
            }} />
            <div style={{ position: 'absolute', left: X0 + i * (CW + GAP), top: Y, width: CW, height: CH }}>
              <FlipCard i={i} frame={frame} />
            </div>
          </React.Fragment>
        ))}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
