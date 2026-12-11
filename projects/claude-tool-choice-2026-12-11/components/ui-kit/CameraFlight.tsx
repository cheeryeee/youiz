import {CardSfx, CardSfxProvider} from './CardSfx';
import React, { ReactNode } from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { FONTS } from "./fonts";

// 镜头飞行：任意节点散在 3D 空间，口播讲到哪里相机就飞到哪个节点，最后拉远总览。
// 节点可以是组件、文字或图片，姿态（位置/旋转/缩放）可传；相机 = 当前节点姿态的逆变换。
// 基于 presets/shotcraft/cards/camera/basic-3d-scene.md 泛化。

export interface FlightNode {
  at: number; // 开始飞向此节点的帧（第一张通常 0）
  children: ReactNode; // 节点内容（例如 <ChromeCard ... />、一个 div 内的文字）
  width: number; // 内容原生宽（相机对正时 1:1 像素）
  height: number;
  pose?: { // 可选姿态，缺省用内置姿态表
    x?: number; y?: number; z?: number; ry?: number; rz?: number; s?: number;
  };
}

export interface CameraFlightProps {
  nodes: FlightNode[]; // 2–5 个
  overviewAt?: number; // 拉远总览的帧；不传就停在最后一个
  overviewTitle?: string; // 总览时下方的大字
  fly?: number; // 每段飞行帧数
  cameraPerspective?: number; // 视距
  hop?: number; // 飞行途中额外拉远比例
}

type Pose = { x: number; y: number; z: number; ry: number; rz: number; s: number };
// 默认姿态：第一张在画面下方正中，其余沿上方圆弧排开，各带一点左右转向
const defaultPoses = (n: number): Pose[] => {
  if (n === 2) {
    return [
      { x: 0, y: 430, z: 0, ry: 0, rz: 0, s: 1 },
      { x: 0, y: -430, z: 0, ry: -22, rz: 0, s: 1 },
    ];
  }
  const R = 1500, step = (Math.PI * 2) / n;
  return Array.from({ length: n }, (_, i) => {
    const a = Math.PI / 2 + i * step; // i=0 在正下方
    return { x: R * Math.cos(a), y: R * Math.sin(a) * 0.42, z: 0, ry: i === 0 ? 0 : i % 2 ? -22 : 22, rz: 0, s: 1 };
  });
};

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ramp = (f: number, a: number, d: number, easing = Easing.bezier(0.62, 0, 0.16, 1)) =>
  interpolate(f, [a, a + d], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing });

const camTransform = (c: Pose) =>
  `scale(${1 / c.s}) rotateZ(${-c.rz}deg) rotateY(${-c.ry}deg) translate3d(${-c.x}px,${-c.y}px,${-c.z}px)`;
const poseTransform = (p: Pose) => `translate3d(${p.x}px,${p.y}px,${p.z}px) rotateY(${p.ry}deg) rotateZ(${p.rz}deg) scale(${p.s})`;

// 总览：按所有节点旋转后的包围盒反算相机距离，留 240px 边距；画面下方 220px 留给总览大字
const overviewPose = (poses: Pose[], width: number, height: number): Pose => {
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  poses.forEach((p) => {
    const ry = (p.ry * Math.PI) / 180, rz = (p.rz * Math.PI) / 180;
    const cos = Math.abs(Math.cos(ry)), sin = Math.abs(Math.sin(ry));
    // 先绕 Y 转（宽被压缩、高不变），再绕 Z 转（宽高互换混合）
    const w = width * cos + height * sin, h = height * cos + width * sin;
    const ex = (w * Math.abs(Math.cos(rz)) + h * Math.abs(Math.sin(rz))) / 2 * p.s;
    const ey = (w * Math.abs(Math.sin(rz)) + h * Math.abs(Math.cos(rz))) / 2 * p.s;
    x0 = Math.min(x0, p.x - ex); x1 = Math.max(x1, p.x + ex);
    y0 = Math.min(y0, p.y - ey); y1 = Math.max(y1, p.y + ey);
  });
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  const s = Math.max((x1 - x0 + 240) / 1920, (y1 - y0 + 460) / 1080);
  return { x: cx, y: cy + 110 * s, z: 0, ry: 0, rz: 0, s };
};

export const CameraFlight: React.FC<CameraFlightProps> = ({
  nodes,
  overviewAt,
  overviewTitle,
  fly = 30,
  cameraPerspective = 2600,
  hop = 0.3,
}) => {
  const frame = useCurrentFrame();
  const n = nodes.length;
  const poses = nodes.map((node, i) => {
    const def = defaultPoses(n)[i];
    const p = node.pose || {};
    return { x: p.x ?? def.x, y: p.y ?? def.y, z: p.z ?? def.z, ry: p.ry ?? def.ry, rz: p.rz ?? def.rz, s: p.s ?? def.s };
  });
  const targets = overviewAt != null ? [...poses, overviewPose(poses, nodes[0].width, nodes[0].height)] : poses;
  const starts = overviewAt != null ? [...nodes.map((n) => n.at), overviewAt] : nodes.map((n) => n.at);

  // 相机：开场从 1.06 倍缓推到位，然后逐段飞
  const cam: Pose = { ...targets[0], s: mix(1.06, 1, ramp(frame, starts[0], 30)) };
  let af = 0; // 0..len-1，小数 = 飞行途中
  let hopVal = 0;
  for (let i = 1; i < targets.length; i++) {
    const u = ramp(frame, starts[i], fly);
    af += u;
    (Object.keys(cam) as (keyof Pose)[]).forEach((k) => {
      cam[k] = mix(cam[k], targets[i][k], u);
    });
    if (i < n && u > 0 && u < 1) hopVal = hop * Math.sin(Math.PI * u);
  }
  cam.s *= 1 + hopVal;
  const over = overviewAt != null ? ramp(frame, overviewAt, fly) : 0;
  // Wait for the overview camera to settle before using the separate bottom title band.
  const titleIn = overviewAt != null ? ramp(frame, overviewAt + fly, 20) : 0;

  return (
    <AbsoluteFill style={{ perspective: cameraPerspective, overflow: "hidden" }}>
      <CardSfx cues={[...nodes.map(node => ({at: node.at, action: 'swipe' as const})), ...(overviewAt === undefined ? [] : [{at: overviewAt + fly, action: 'merge' as const}])]} />
      <div style={{ position: "absolute", left: "50%", top: "50%", transformStyle: "preserve-3d", transform: camTransform(cam) }}>
        {nodes.map((node, i) => {
          const d = Math.min(1, Math.abs(Math.min(af, n - 1) - i));
          const focus = Math.max(1 - d, over * 0.9);
          return (
            <div
              key={i}
              style={{
                position: "absolute", left: -node.width / 2, top: -node.height / 2,
                transform: `${poseTransform(poses[i])} translateZ(${(1 - d) * 18}px)`,
                opacity: 0.25 + 0.75 * focus,
                filter: focus < 0.98 ? `blur(${(1 - focus) * 7}px)` : undefined,
              }}
            >
              <CardSfxProvider enabled={false}>{node.children}</CardSfxProvider>
            </div>
          );
        })}
      </div>
      {overviewTitle && (
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, textAlign: "center", fontFamily: FONTS.heading, fontSize: 64, lineHeight: 1, color: "#E9B94F", opacity: titleIn, transform: `translateY(${(1 - titleIn) * -12}px)` }}>
          {overviewTitle}
        </div>
      )}
    </AbsoluteFill>
  );
};

export default CameraFlight;
