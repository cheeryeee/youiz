// bottom-push-stack-wipe —— slack-promo 22–27s
// 换章手法不变：新章连底色整屏从底边向上推入，把旧章刚性顶出画外（两层同速同缓动），连推三章，
// 每章一种饱和底色，内容钉死在各自色底坐标系里随底色走；上缘接缝阴影是"顶出"的物理接触证据。
//
// 第二轮重设计（设计决定）
// - look = custom「瑞士海报」：第 0 章近黑开场，三章是三块拉满的饱和色板——钴蓝 / 朱橙 / 酸柠，
//   色相彼此拉开 120° 级，换章一眼读作"换了个世界"。产品是 video-shotcraft，一章一个卖点（一句话出片 / 踩点剪辑 / 自动交付）。
// - 版式：左栏 120px 安全边距起排，眉题（章号 + 名称）→ 116px 超粗两行标题 → 40px 说明；
//   右栏一张为镜头设计的大字 UI 卡（和 agent 对话 / 踩点时间线 / 交付流水线），字号 ≥ 30px；色板本身左上受光、右下压暗，
//   卡片投带色相的两层软阴影（同一光向），平面海报里也有前后景。
// - 推入：26f 重 ease-out（快进慢停的"哐"），整摞按速度做纵向方向性模糊；新章上缘 2px 受光边 +
//   压在旧章上的 56px 接触影。推入窗口内章内元素全部静止（钉死），标题在落定前 ~8f 才从线下升起，
//   UI 卡的小动作（打字中 → 消息出现 / 说话声波 / 自动化逐步打勾）都放在 hold 里，避开推入。
//
// 时间表（30fps，170f）
//   0–22    第 0 章：近黑底「Meet video-shotcraft.」已在画面，标题 0f 起逐行升起，2–20f 落定
//   22–48   推入 01 钴蓝（26f 重 ease-out，~34f 已到 95%）→ 34f 标题升起 → 36–48f 第三条消息"打字中"→ 48f 弹入
//   48–66   hold（读）
//   66–92   推入 02 朱橙 → 78f 标题 → 声波与计时全程在跳，82f 起第二个镜头亮环
//   92–110  hold
//   110–136 推入 03 酸柠（深色字）→ 122f 标题 → 126/134/142f 三个步骤依次打勾（弹簧）
//   142–170 hold 28f：极缓推近 1.5%，尾帧是完整的章节海报
import React from 'react';
import { AbsoluteFill, staticFile, useCurrentFrame } from 'remotion';
import { EASE, FONT, Grain, SpeedBlur, bezier, mix, ramp, softShadow, velocity } from './_fixtures/Polish';
import { TextReveal, alpha, springAt, type } from './_fixtures/Look';
import { BRAND, PITCH, ShotcraftMark, ShotcraftWordmark } from './_fixtures/Brand';

const H = 1080;

export const BOTTOM_PUSH_STACK_WIPE_DURATION = 270;

const PUSH_STARTS = [45, 114, 183];
const PUSH_DUR = 26;
const heavyEaseOut = bezier(0.12, 0.9, 0.2, 1); // 快进慢停（md 钉死的推入曲线）

type Chapter = {
  num: string; name: string; title: string; sub: string;
  hi: string; base: string; lo: string; shade: string; ink: string; ink2: string;
};
const CHAPTERS = [{"num": "", "name": "前后对照", "title": "同一件事\n两种做法", "sub": "先看原来的路径  再看调整后", "points": [], "hi": "#faf2e7", "base": "#f3e9da", "lo": "#e6d7c1", "shade": "#8d6340", "ink": "#30251c", "ink2": "#756450"}, {"num": "", "name": "原来怎么做", "title": "每次\n从头开始", "sub": "重复准备占用了太多精力", "points": ["重新收集材料", "重新搭建结构", "重新检查格式"], "hi": "#ff9b42", "base": "#f07a1a", "lo": "#d65b09", "shade": "#77300b", "ink": "#ffffff", "ink2": "rgba(255,255,255,.85)"}, {"num": "", "name": "做了什么调整", "title": "把重复\n整理成模板", "sub": "保留稳定部分  开放变化部分", "points": ["固定常用结构", "标出可替换内容", "写清调用条件"], "hi": "#bc4d2a", "base": "#9f3c20", "lo": "#7d2a16", "shade": "#421608", "ink": "#fff9ef", "ink2": "rgba(255,249,239,.85)"}, {"num": "", "name": "现在怎么用", "title": "按需修改\n再复用", "sub": "复用之后仍要检查是否适合当前任务", "points": ["先确认任务相似", "再替换具体内容", "最后核对结果"], "hi": "#fff6dc", "base": "#f3e3b9", "lo": "#e2ca92", "shade": "#88703f", "ink": "#392d17", "ink2": "#78633e"}];

const pushP = (f: number, i: number) => ramp(f, PUSH_STARTS[i], PUSH_DUR, heavyEaseOut);
const stackY = (f: number) => PUSH_STARTS.reduce((s, _, i) => s + pushP(f, i), 0) * H;
// 每章"落定"帧（标题起升的参照）；第 0 章 = 0
const landAt = (i: number) => (i === 0 ? -10 : PUSH_STARTS[i - 1] + 12);

const SANS = FONT.sans;

// ───────────── UI 卡（为镜头设计：少元素、大字、强对比） ─────────────
const ContentCard: React.FC<{i:number;frame:number}> = ({i,frame}) => {
 const c=CHAPTERS[i];
 const holdAt=PUSH_STARTS[i-1]+PUSH_DUR;
 return <div style={{width:760,padding:'44px',boxSizing:'border-box',fontFamily:SANS,color:'#34291e'}}>
 <div style={{fontSize:28,color:'#a55722',marginBottom:16}}>{c.name}</div>
 <div style={{fontSize:42,lineHeight:1.3,marginBottom:34}}>{c.sub}</div>
 {c.points.map((p,k)=> {
 const reveal=ramp(frame,holdAt+k*5,8,EASE.out);
 return <div key={p} style={{height:94,display:'flex',alignItems:'center',gap:24,borderTop:'1px solid #e8dfd4'}}>
 <div style={{width:42,height:42,borderRadius:21,display:'flex',alignItems:'center',justifyContent:'center',background:reveal>.5?'#ef7a1c':'#f0e5d5',color:'white',fontSize:25,transform:`scale(${.9+.1*reveal})`}}>{reveal>.5?'✓':'·'}</div>
 <div style={{fontSize:32,color:'#46392b'}}>{p}</div>
 </div>})}
 </div>;
};

// ───────────── 章节 ─────────────
const ChapterScene: React.FC<{ i: number; frame: number }> = ({ i, frame }) => {
  const c = CHAPTERS[i];
  const land = landAt(i);
  const dark = false;
  const cardBg = 'linear-gradient(180deg, #ffffff 0%, #fff9ef 100%)';
  return (
    <AbsoluteFill style={{ background: `linear-gradient(176deg, ${c.hi} 0%, ${c.base} 44%, ${c.lo} 100%)`, overflow: 'hidden', fontFamily: SANS }}>
      {/* 受光：左上柔光斑 + 右下压暗（同一光向，和卡片阴影一致） */}
      <AbsoluteFill style={{
        background: `radial-gradient(ellipse 62% 70% at 18% 6%, rgba(255,255,255,${dark ? 0.06 : 0.2}) 0%, rgba(255,255,255,0) 70%), ` +
          `radial-gradient(ellipse 70% 70% at 100% 100%, ${alpha(c.shade, dark ? 0.5 : 0.3)} 0%, ${alpha(c.shade, 0)} 70%)`,
      }} />
      {/* 左栏：眉题 / 标题 / 说明 */}
      <div style={{ position: 'absolute', left: 120, top: 150, display: 'flex', alignItems: 'center', gap: 20 }}>
        <div style={{ ...type(30, 700, { caps: true }), color: c.ink, letterSpacing: '0.14em' }}>{c.name}</div>
      </div>
      <div style={{ position: 'absolute', left: 116, top: 268, ...type(i === 0 ? 114 : 108, 850), color: c.ink, letterSpacing: '-0.038em', lineHeight: 0.98 }}>
        <TextReveal text={c.title} by="line" variant="rise" start={land} each={18} gap={5} />
      </div>
      <div style={{
        position: 'absolute', left: 120, top: i === 0 ? 640 : 560, width: 620, ...type(40, 500), lineHeight: 1.28, color: c.ink2,
        opacity: ramp(frame, land + 8, 14, EASE.out), transform: `translateY(${((1 - ramp(frame, land + 8, 16, EASE.snappy)) * 18).toFixed(2)}px)`,
      }}>{c.sub}</div>
      {/* 页脚：品牌 + 章节刻度（章内绝对坐标） */}
      <div style={{ position: 'absolute', left: 120, bottom: 96, display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{ display: 'flex', gap: 10, marginLeft: 30 }}>
          {[1, 2, 3].map((k) => (
            <div key={k} style={{ width: k === i ? 64 : 28, height: 8, borderRadius: 4, background: c.ink, opacity: k === i ? 0.95 : 0.28 }} />
          ))}
        </div>
      </div>

      {/* 右栏 UI 卡（钉在章内坐标） */}
      {i > 0 && (
        <div style={{
          position: 'absolute', right: 120, top: '50%', transform: 'translateY(-50%)', borderRadius: 36, overflow: 'hidden',
          background: cardBg,
          boxShadow: `inset 0 1px 0 rgba(255,255,255,${i === 2 ? 0.1 : 0.9}), ${softShadow(48, { color: c.shade, strength: 1.6 })}`,
        }}>
          <ContentCard i={i} frame={frame} />
          
          
        </div>
      )}
    </AbsoluteFill>
  );
};

export const BottomPushStackWipe: React.FC = () => {
  const frame = useCurrentFrame();
  const progress = PUSH_STARTS.map((_, i) => pushP(frame, i));
  const vy = -velocity(stackY, frame);
  const settle = 1 + 0.015 * ramp(frame, 242, 28, EASE.smooth); // 尾段极缓推近
  return (
    <AbsoluteFill style={{ overflow: 'hidden', background: CHAPTERS[0].base }}>
      <style>{`@font-face{font-family:MiSans;src:url("${staticFile('MiSans-Heavy.otf')}")} *{font-family:MiSans!important}`}</style>
      <AbsoluteFill style={{ transform: `scale(${settle.toFixed(4)})` }}>
        <SpeedBlur vx={0} vy={vy} amount={0.1} max={22}>
          {CHAPTERS.map((_, i) => {
            const pushedIn = i === 0 ? 1 : progress[i - 1];
            const pushedOut = i < CHAPTERS.length - 1 ? progress[i] : 0;
            const y = (1 - pushedIn) * H - pushedOut * H;
            if (y <= -H || y >= H) return null;
            const moving = pushedIn < 1;
            return (
              <AbsoluteFill key={i} style={{ transform: `translateY(${y.toFixed(2)}px)` }}>
                <ChapterScene i={i} frame={frame} />
                {i > 0 && moving && (
                  <>
                    {/* 接缝：压在旧章上的接触影（近实远虚） */}
                    <div style={{
                      position: 'absolute', top: -56, left: 0, right: 0, height: 56,
                      background: `linear-gradient(to top, ${alpha(CHAPTERS[i].shade, 0.42)}, ${alpha(CHAPTERS[i].shade, 0.12)} 40%, ${alpha(CHAPTERS[i].shade, 0)})`,
                    }} />
                    {/* 新章上缘 2px 受光边：色板是一块有厚度的整料 */}
                    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'rgba(255,255,255,0.45)' }} />
                  </>
                )}
              </AbsoluteFill>
            );
          })}
        </SpeedBlur>
      </AbsoluteFill>
      <Grain opacity={0.06} blend="overlay" />
    </AbsoluteFill>
  );
};
