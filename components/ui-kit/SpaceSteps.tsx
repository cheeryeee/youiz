import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { ChromeCard } from "./ChromeCard";
import { FONTS } from "./fonts";

// 空间三步：几张卡散在 3D 空间里，各有位置和姿态；口播说到哪一步，相机飞过去对正那张卡，
// 最后拉远成总览。相机 = 当前卡姿态的逆变换。改编自 presets/shotcraft/cards/camera/basic-3d-scene.md。
// 背景透明，叠在 FlowBg 上用。

export interface SpaceStep {
  title: string;
  subtitle?: string; // 英文副标题
  at: number; // 相机开始飞向这张卡的帧（第一张通常是 0）
}

export interface SpaceStepsProps {
  steps: SpaceStep[]; // 2–4 张
  overviewAt?: number; // 拉远总览的帧；不传就停在最后一张
  overviewTitle?: string; // 总览时下方的大字
  fly?: number; // 每段飞行帧数
}

type Pose = { x: number; y: number; z: number; ry: number; rz: number; s: number };
// 每站一个新的变换维度：原点 → 右上后方 + 左转 → 右下更远 + 侧躺 → 第四张左下
const POSES: Pose[] = [
  { x: 0, y: 0, z: 0, ry: 0, rz: 0, s: 1 },
  { x: 1500, y: -240, z: -600, ry: -34, rz: 0, s: 1 },
  { x: 2400, y: 760, z: -800, ry: 0, rz: 90, s: 1 },
  { x: 900, y: 1300, z: -500, ry: 24, rz: 0, s: 1 },
];
const CW = 1000;
const CH = 400;
const PERSP = 2600;
const HOP = 0.3; // 飞行途中额外拉远，让观众看见空间里的其他卡
const EASE = Easing.bezier(0.62, 0, 0.16, 1);

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ramp = (f: number, a: number, d: number) =>
  interpolate(f, [a, a + d], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE });

// 总览姿态：所有卡的包围盒中心，缩放到全部装进画面
const overviewPose = (n: number): Pose => {
  const ps = POSES.slice(0, n);
  const xs = ps.map((p) => p.x), ys = ps.map((p) => p.y);
  const cx = (Math.min(...xs) + Math.max(...xs)) / 2;
  const cy = (Math.min(...ys) + Math.max(...ys)) / 2;
  const span = Math.max((Math.max(...xs) - Math.min(...xs) + CW) / 1600, (Math.max(...ys) - Math.min(...ys) + CW) / 820);
  return { x: cx, y: cy + 120 * span, z: -400, ry: 0, rz: 0, s: span * 1.1 };
};

const camTransform = (c: Pose) =>
  `scale(${1 / c.s}) rotateZ(${-c.rz}deg) rotateY(${-c.ry}deg) translate3d(${-c.x}px,${-c.y}px,${-c.z}px)`;
const poseTransform = (p: Pose) => `translate3d(${p.x}px,${p.y}px,${p.z}px) rotateY(${p.ry}deg) rotateZ(${p.rz}deg) scale(${p.s})`;

export const SpaceSteps: React.FC<SpaceStepsProps> = ({ steps, overviewAt, overviewTitle, fly = 30 }) => {
  const frame = useCurrentFrame();
  const n = Math.min(steps.length, POSES.length);
  const targets = [...POSES.slice(0, n), ...(overviewAt != null ? [overviewPose(n)] : [])];
  const starts = [...steps.slice(0, n).map((s) => s.at), ...(overviewAt != null ? [overviewAt] : [])];

  // 相机：开场从 1.06 倍缓推到位，然后逐段飞
  const cam: Pose = { ...targets[0], s: mix(1.06, 1, ramp(frame, starts[0], 30)) };
  let af = 0; // 0..n，小数 = 飞行途中
  let hop = 0;
  for (let i = 1; i < targets.length; i++) {
    const u = ramp(frame, starts[i], fly);
    af += u;
    (Object.keys(cam) as (keyof Pose)[]).forEach((k) => {
      cam[k] = mix(cam[k], targets[i][k], u);
    });
    if (i < n && u > 0 && u < 1) hop = HOP * Math.sin(Math.PI * u);
  }
  cam.s *= 1 + hop;
  const over = overviewAt != null ? ramp(frame, overviewAt, fly) : 0;
  const titleIn = overviewAt != null ? ramp(frame, overviewAt + fly - 8, 20) : 0;

  return (
    <AbsoluteFill style={{ perspective: PERSP, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: "50%", top: "50%", transformStyle: "preserve-3d", transform: camTransform(cam) }}>
        {steps.slice(0, n).map((s, i) => {
          const d = Math.min(1, Math.abs(Math.min(af, n - 1) - i));
          const focus = Math.max(1 - d, over * 0.9);
          return (
            <div
              key={i}
              style={{
                position: "absolute", left: -CW / 2, top: -CH / 2,
                transform: `${poseTransform(POSES[i])} translateZ(${(1 - d) * 18}px)`,
                opacity: 0.25 + 0.75 * focus,
                filter: focus < 0.98 ? `blur(${(1 - focus) * 7}px)` : undefined,
              }}
            >
              <ChromeCard width={CW} height={CH} layout="bar" title={s.title} subtitle={s.subtitle} number={`0${i + 1}`} active={d < 0.5 && over < 0.5} accent={d < 0.5 ? "gold" : "grey"} animateFrom={null} />
            </div>
          );
        })}
      </div>
      {overviewTitle && (
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 110, textAlign: "center", fontFamily: FONTS.heading, fontSize: 96, color: "#1d1d22", opacity: titleIn, transform: `translateY(${(1 - titleIn) * 30}px)` }}>
          {overviewTitle}
        </div>
      )}
    </AbsoluteFill>
  );
};

export default SpaceSteps;
