// trailer-bumper｜前置速剪预告
// 结构即全部：三连 9f 速剪（A 整页 / B 整页 / A 中列 Top pages 卡 2.2x 怼脸特写）→ 6f 纯黑喘息
// → 正式开场大标题淡入+微升 16f 定格。每个速剪镜头内部带 1→1.04 轻推近。
// 收尾真静止：标题字距 30f 收拢完（63f）后所有动画结束，静止 77f（>40f）。
// 质感：三镜构图拉开（全景 / 换页全景 / 特写），特写放大走 CSS zoom 按目标尺寸栅格化（Q2）；
// 三镜统一镜头暗角 + 颗粒，像同一台摄影机拍的；黑场是真正的纯黑空帧（静默一拍）；
// 开场字卡是成品级标题：柔光底 + 眉题 + 主标题（video-shotcraft 全小写字标）+ 副题（品牌 tagline），主标题在淡入微升的同时字距从
// 0.05em 缓收到 −0.012em（预告片标题的"呼吸"），副题晚 6f 跟进，63f 后整帧冻结。
import React from 'react';
import { AbsoluteFill, staticFile, Freeze, useCurrentFrame, interpolate, Easing } from 'remotion';
import { G, FakeDashboard } from '../source/_fixtures/Fixtures';
import { Backdrop, EASE, FONT, Grain, Vignette, mix, ramp, tracking } from '../source/_fixtures/Polish';
import { BRAND, PITCH } from '../source/_fixtures/Brand';

export const TRAILER_BUMPER_DURATION = 140; // 速剪 27f + 黑场 6f + 标题入场 30f + 静止 77f

// 时间轴（帧）
const CUT_1 = 0; // 镜头1：variant A 整页
const CUT_2 = 12; // 镜头2：variant B 整页
const CUT_3 = 24; // 镜头3：variant A 中列卡片 2.2x 怼脸特写
const BLACK = 36; // 纯黑静默
const TITLE = 36; // 下一拍直接进入标题，不插黑场
const TITLE_IN = 16; // 标题淡入+微升时长
const SETTLED = TITLE + 30; // 字距收拢完成 = 全片最后一个动画帧

// 速剪镜头内部轻推近：镜头内 local 0→9f，scale 1→1.04（匀速：9f 内的恒速蠕动，跨切点读作同一口气）
const push = (frame: number, start: number) =>
  interpolate(frame, [start, start + 12], [1, 1.04], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

// 镜头 3 对焦点：中列上卡 Top pages（/changelog 等行）中心 → 推到屏幕中心
const FOCUS_X = 1071;
const FOCUS_Y = 335;
const CLOSE = 2.2;

const Shot: React.FC<{ children: React.ReactNode; s: number }> = ({ children, s }) => (
  <AbsoluteFill style={{ background: G.canvas, overflow: 'hidden' }}>
    <AbsoluteFill style={{ transform: `scale(${s})`, transformOrigin: '50% 50%' }}>{children}</AbsoluteFill>
    <Vignette strength={0.18} inner={0.5} color="#1a1c24" />
    <Grain opacity={0.05} />
  </AbsoluteFill>
);

const Fonts=()=> <style>{`@font-face{font-family:MiSans;src:url("${staticFile('MiSans-Heavy.otf')}")} *{font-family:MiSans!important}`}</style>;
const C = {"id": "Results", "scene": "成果预告", "title": "先看最后的效果", "sub": "再带你一步一步做出来", "eyebrow": "成果先行", "focus": "成片就绪", "a": ["素材整理", "画面设计", "字幕排版"], "b": ["逐段检查", "声音对齐", "导出成片"], "trigger": "先给你看最终效果", "kind": "video"};
const Board: React.FC<{variant:'A'|'B'}> = ({variant}) => {
 const items=variant==='A'?C.a:C.b;
 return <AbsoluteFill style={{background:'#f6f1e8',padding:'60px 72px',fontFamily:'MiSans',boxSizing:'border-box'}}>
 <div style={{fontSize:30,color:'#ae5d24',letterSpacing:4}}>{C.scene}</div>
 <div style={{fontSize:62,color:'#25231f',marginTop:16}}>{variant==='A'?'先看这一面':'再看另一面'}</div>
 <div style={{position:'absolute',left:72,top:270,width:510,height:700,borderRadius:24,background:'#e9e2d6',padding:34,boxSizing:'border-box'}}>
 <div style={{fontSize:26,color:'#756f64'}}>本期主题</div><div style={{fontSize:54,lineHeight:1.3,marginTop:32}}>{C.title}</div>
 <div style={{marginTop:60,fontSize:30,color:'#837564',lineHeight:1.8}}>{items.map(t=><div key={t}>— {t}</div>)}</div>
 </div>
 <div style={{position:'absolute',left:690,top:210,width:762,height:250,borderRadius:24,background:'#fffdf9',border:'3px solid #edb77d',padding:'32px 46px',boxSizing:'border-box'}}>
 <div style={{fontSize:25,color:'#8b7f70'}}>{variant==='A'?'锁定重点':'推进到结果'}</div>
 <div style={{fontSize:76,color:'#e67518',marginTop:20}}>{C.focus}</div>
 </div>
 <div style={{position:'absolute',left:690,top:510,display:'flex',gap:24}}>
 {items.map((t,i)=><div key={t} style={{width:235,height:285,background:variant==='A'?'#fffdf9':'#fff0db',borderRadius:22,padding:'30px 24px',boxSizing:'border-box',border:'1px solid #dfd5c6'}}>
 <div style={{height:60,display:'flex',alignItems:'center'}}>
 {C.kind==='check'?<span style={{fontSize:50,color:'#df731d'}}>✓</span>:C.kind==='question'?<span style={{fontSize:52,color:'#df731d'}}>?</span>:<div style={{width:50+i*30,height:18,background:'#ee9e53',borderRadius:9}}/>}
 </div><div style={{fontSize:36,lineHeight:1.45,marginTop:22}}>{t}</div>
 <div style={{marginTop:28,height:8,width:110+i*20,background:'#e5dfd5',borderRadius:6}}/>
 </div>)}
 </div>
 <div style={{position:'absolute',right:72,top:80,fontSize:26,color:'#948b7c'}}> {variant==='A'?'从这里开始':'向下一步推进'} </div>
 <div style={{position:'absolute',left:690,top:865,fontSize:30,color:'#71685c'}}>{C.sub}</div>
 </AbsoluteFill>;
};

export const TrailerBumper: React.FC = () => {
  const frame = useCurrentFrame();

  // —— 段落 1–3：三连速剪 ——
  if (frame < BLACK) {
    if (frame < CUT_2) {
      // 镜头1：A 整页 + 轻推近
      return (
        <Shot s={push(frame, CUT_1)}><Fonts />
          <Board variant="A" />
        </Shot>
      );
    }
    if (frame < CUT_3) {
      // 镜头2：B 整页 + 轻推近
      return (
        <Shot s={push(frame, CUT_2)}><Fonts />
          <div style={{position:"absolute",inset:0,transform:"scale(1.45)",transformOrigin:"62% 46%"}}><Board variant="B" /></div>
        </Shot>
      );
    }
    // 镜头3：A 中列卡片 2.2x 怼脸特写（CSS zoom 布局级放大），叠加同样的轻推近
    return (
      <Shot s={push(frame, CUT_3)}><Fonts />
        <div
          style={{
            position: 'absolute',
            // zoom 连自身 left/top 一起放大：left = 960/s − cx ⇒ 对焦点落屏幕中心
            left: 960 / CLOSE - FOCUS_X,
            top: 540 / CLOSE - FOCUS_Y,
            width: 1920,
            height: 1080,
            zoom: CLOSE,
          }}
        >
          <Board variant="A" />
        </div>
      </Shot>
    );
  }

  // —— 段落 4：纯黑静默 6f，必须纯黑无物 ——
  if (frame < TITLE) {
    return <AbsoluteFill style={{ background: '#000000' }} />;
  }

  // —— 段落 5：正式开场——标题字卡淡入+微升 16f，字距 30f 缓收后定格 ——
  const opacity = interpolate(frame, [TITLE, TITLE + TITLE_IN], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });
  const rise = interpolate(frame, [TITLE, TITLE + TITLE_IN], [44, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const track = mix(0.05, -0.012, ramp(frame, TITLE, SETTLED - TITLE, EASE.out));
  const eyebrow = ramp(frame, TITLE + 2, 16, EASE.out);
  const sub = ramp(frame, TITLE + 6, 18, EASE.out);
  // 开场底从黑场里"亮起"：背景 12f 由黑淡到柔光底（黑场之后不硬跳到大白）
  const lightUp = 1;

  return (
    <AbsoluteFill style={{ background: '#000000', overflow: 'hidden', fontFamily: FONT.sans }}>
      <Fonts /><Freeze frame={SETTLED} active={frame >= SETTLED}>
        <AbsoluteFill style={{ opacity: lightUp }}>
          <Backdrop tone="light" light={{ x: 0.5, y: 0.36 }} vignette={0.2} />
        </AbsoluteFill>
      </Freeze>
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            transform: `translateY(${rise}px)`,
          }}
        >
          <div
            style={{
              opacity: eyebrow,
              fontSize: 34,
              fontWeight: 600,
              letterSpacing: '0.18em',
              color: "#E67518",
              marginBottom: 30,
            }}
          >
            {C.eyebrow}
          </div>
          <div
            style={{
              opacity,
              fontFamily: BRAND.font,
              fontWeight: 800,
              fontSize: 112,
              lineHeight: 1,
              color: G.ink1,
              letterSpacing: `${track.toFixed(4)}em`,
              textAlign: 'center',
              whiteSpace: 'nowrap',
            }}
          >
            {C.title}
          </div>
          <div
            style={{
              opacity: sub,
              marginTop: 38,
              fontSize: 40,
              fontWeight: 500,
              color: G.ink2,
              letterSpacing: tracking(40),
            }}
          >
            {C.sub}
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
