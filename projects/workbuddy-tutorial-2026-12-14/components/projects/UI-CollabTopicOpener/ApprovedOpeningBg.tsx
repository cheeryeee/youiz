// Frozen background of the user-approved 2026-12-09 preview only. New productions use the current ui-kit/FlowBg.
import React, { useLayoutEffect, useRef } from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";

// 默认偏蓝黑底，叠加非常微弱的橙色、红色渐变；只把模糊光层降采样，文字保持原分辨率。
// 用户确认的唯一通用背景；旧背景实现已移除，原卡按自身规范保留背景。
// 规范见 library/ui-kit/README.md 第 3.1 节。

// 宽高各降为 1/10，模糊处理的像素量降为 1/100；保留逐帧漂移、扩散和 blur 参数。
const DiffuseGlow: React.FC<{ x: number; y: number; blur: number; opacity: number }> = ({x, y, blur, opacity}) => {
  const {width, height} = useVideoConfig();
  const ref = useRef<HTMLCanvasElement>(null);
  const w = Math.ceil(width * 1.4 / 10);
  const h = Math.ceil(height * 1.4 / 10);
  useLayoutEffect(() => {
    const ctx = ref.current?.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, w, h);
    ctx.save();
    ctx.filter = `blur(${Math.max(260, blur * 3) / 10}px)`;
    const aspect = (h * 0.65) / (w * 0.6);
    ctx.scale(1, aspect);
    const gradient = ctx.createRadialGradient(w * 0.68, h * 0.3 / aspect, 0, w * 0.68, h * 0.3 / aspect, w * 0.6);
    gradient.addColorStop(0, "#F07A1A");
    gradient.addColorStop(0.35, "rgba(240,122,26,0.4)");
    gradient.addColorStop(0.76, "rgba(240,122,26,0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, w, h / aspect);
    ctx.restore();
    ctx.save();
    ctx.filter = `blur(${Math.max(340, blur * 3.8) / 10}px)`;
    ctx.globalAlpha = 0.6;
    const redAspect = (h * 0.8) / (w * 0.68);
    ctx.scale(1, redAspect);
    const red = ctx.createRadialGradient(w * 0.22, h * 0.78 / redAspect, 0, w * 0.22, h * 0.78 / redAspect, w * 0.68);
    red.addColorStop(0, "#D63842");
    red.addColorStop(0.38, "rgba(214,56,66,0.38)");
    red.addColorStop(0.82, "rgba(214,56,66,0)");
    ctx.fillStyle = red;
    ctx.fillRect(0, 0, w, h / redAspect);
    ctx.restore();
  }, [w, h, blur]);
  return <canvas ref={ref} width={w} height={h} style={{position: "absolute", left: "-20%", top: "-20%", width: "140%", height: "140%", opacity: opacity * 0.15, transform: `translate(${x - 68}%, ${y - 30}%)`}} />;
};

export const ApprovedOpeningBg: React.FC<{
  /** @deprecated 仅兼容旧调用；所有值均使用当前确认的偏蓝黑底橙红渐变。 */
  theme?: "dark" | "light";
  blur?: number;
  opacity?: number;
  video?: React.ReactNode;
}> = ({ blur = 90, opacity = 0.55, video }) => {
  const frame = useCurrentFrame();
  const x = 68 + Math.sin(frame * 0.004) * 3;
  const y = 30 + Math.cos(frame * 0.003) * 2;
  return (
    <AbsoluteFill style={{ backgroundColor: "#080B12", overflow: "hidden" }}>
      {video && <AbsoluteFill style={{ filter: `blur(${blur * 0.5}px)`, opacity: 0.08 }}>{video}</AbsoluteFill>}
      <AbsoluteFill style={{
        opacity,
        background: `radial-gradient(ellipse at ${x}% ${y}%, rgba(53,48,37,0.44) 0%, transparent 68%), radial-gradient(ellipse at 20% 85%, rgba(32,37,44,0.32) 0%, transparent 70%)`,
      }} />
      <DiffuseGlow x={x} y={y} blur={blur} opacity={opacity} />
    </AbsoluteFill>
  );
};

export default ApprovedOpeningBg;
