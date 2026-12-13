import {ApprovedCardSfx} from '../../ui-kit/CardSfx';
import React from "react";
import { AbsoluteFill, interpolate, interpolateColors, useCurrentFrame } from "remotion";

export interface T05sProps {
  /** Split each line into phrase-sized beats. */
  firstParts?: string[];
  secondParts?: string[];
  fontSize?: number;
  purple?: string;
  orange?: string;
  fontFamily?: string;
}

/**
 * T05s: two contrasting or complementary statements, separated by an aurora
 * bloom and a quick light-to-dark turn. All motion is frame-driven for stable
 * Remotion rendering and arbitrary seeking.
 */
export const T05s: React.FC<T05sProps> = ({
  firstParts = ["一方面，", "要钱。"],
  secondParts = ["另一方面，", "要脸。"],
  fontSize = 112,
  purple = "#7C5CFF",
  orange = "#D97A4A",
  fontFamily = 'MiSans, "Microsoft YaHei", sans-serif',
}) => {
  const frame = useCurrentFrame();
  const flip = interpolate(frame, [89, 100], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const rise = interpolate(frame, [5, 87], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const blobY = interpolate(rise, [0, 1], [32, -6]);
  const blobScale = interpolate(rise, [0, 1], [0.94, 1.2]) * interpolate(flip, [0, 1], [1, 0.94]);
  const firstText = firstParts.join("");
  const secondText = secondParts.join("");
  const fittedSize = Math.min(fontSize, 1500 / Math.max(firstText.length, secondText.length, 1));
  const secondHue = interpolateColors(flip, [0, 1], [purple, "#F5F5FA"]);

  const phraseStyle: React.CSSProperties = {
    position: "absolute",
    inset: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "0.12em",
    whiteSpace: "nowrap",
    fontFamily,
    fontSize: fittedSize,
    fontWeight: 700,
    letterSpacing: "0.035em",
  };

  return (
    <AbsoluteFill style={{ overflow: "hidden", background: interpolateColors(flip, [0, 1], ["#ECECEC", "#0A0A12"]) }}>
      <ApprovedCardSfx card="contrastive-phrase" />
      <AbsoluteFill style={{ opacity: 1 - flip, background: "radial-gradient(ellipse 70% 60% at 50% 8%, rgba(255,255,255,.72), transparent 70%)" }} />
      <AbsoluteFill style={{ opacity: flip, background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(70,72,120,.2), transparent 70%)" }} />

      <div style={{ position: "absolute", inset: "-12%", transform: `translateY(${blobY}%) scale(${blobScale})`, opacity: interpolate(flip, [0, 1], [1, 0.4]) }}>
        <div style={{ position: "absolute", left: "8%", bottom: "-38%", width: "90%", height: "85%", borderRadius: "50%", filter: "blur(80px)", background: `radial-gradient(circle, ${purple}D9 0%, ${purple}00 68%)` }} />
        <div style={{ position: "absolute", left: "22%", bottom: "-25%", width: "60%", height: "58%", borderRadius: "50%", filter: "blur(80px)", background: `radial-gradient(circle, ${orange}B3 0%, ${orange}00 66%)`, transform: `translateX(${Math.sin(frame / 22) * 42}px)` }} />
        <div style={{ position: "absolute", left: "-12%", bottom: "-35%", width: "64%", height: "60%", borderRadius: "50%", filter: "blur(80px)", background: "radial-gradient(circle, rgba(255,255,255,.72) 0%, rgba(255,255,255,0) 62%)", opacity: 1 - flip }} />
      </div>

      <div style={{ ...phraseStyle, color: "#16171C" }}>
        {firstParts.map((part, i) => {
          const out = interpolate(frame, [62 + i * 1.2, 65 + i * 1.2], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          return <span key={i} style={{ opacity: 1 - out, filter: `blur(${out * 8}px)`, transform: `translateY(${-out * 6}px)` }}>{part}</span>;
        })}
      </div>

      <div style={{ ...phraseStyle, color: "#F5F5FA" }}>
        {secondParts.map((part, i) => {
          const start = 109 + i * 1.5;
          const enter = interpolate(frame, [start, start + 4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          const hue = interpolateColors(enter * flip, [0, 1], [purple, "#F5F5FA"]);
          return <span key={i} style={{ opacity: enter, color: hue, filter: `blur(${(1 - enter) * 8}px)`, transform: `translateY(${(1 - enter) * 8}px)`, textShadow: `0 0 ${10 * (1 - enter * flip)}px ${purple}73` }}>{part}</span>;
        })}
      </div>

      <AbsoluteFill style={{ pointerEvents: "none", background: `radial-gradient(ellipse at center, transparent 40%, rgba(8,9,16,${0.07 + flip * 0.38}) 100%)` }} />
    </AbsoluteFill>
  );
};

export default T05s;
