import React from "react";
import { Audio, Sequence, staticFile } from "remotion";

// 音效：卡片和强调动作出现时配的短音效。规范见 library/sfx/README.md
// 使用前把 library/sfx/*.wav 复制到 Remotion 项目的 public/sfx/
// 所有文件已统一响度（有声部分 RMS -20 dBFS），这里的音量让音效比人声低 12–20 dB

export type SfxId =
  | "pop-01" | "pop-02" | "pop-03" | "pop-04"
  | "whoosh-01" | "whoosh-02" | "whoosh-03" | "whoosh-04"
  | "stamp-01" | "stamp-02" | "stamp-03" | "stamp-04"
  | "tick-01" | "tick-02" | "tick-03" | "tick-04"
  | "glitch-01" | "glitch-02" | "glitch-03" | "glitch-04"
  | "ding-01" | "ding-02" | "ding-03" | "ding-04";

// 各类默认音量（线性，1 = 原文件）。人声按 -16 LUFS 交付时，这些值让音效落在人声下方约 13–20 dB
const CATEGORY_VOLUME: Record<string, number> = {
  pop: 0.2,
  whoosh: 0.15,
  stamp: 0.25,
  tick: 0.1,
  glitch: 0.12,
  ding: 0.18,
};

// 任何音效都不能超过这个音量（约 -10.5 dB），保证不盖过人声
export const SFX_MAX_VOLUME = 0.3;

// 组件动作 -> 默认音效。新写组件时也从这里挑
export const SFX_CUES = {
  chapterTitle: "whoosh-01", // 章节标题卡滑入
  glassCard: "pop-04", // 玻璃卡每张弹出
  subtopicEnter: "whoosh-02", // 小类进度卡出场
  subtopicLit: "ding-03", // 小类卡变黄
  recede: "whoosh-02", // 退后叠层：新内容进场
  stamp: "stamp-04", // 盖章
  strike: "whoosh-03", // 划掉
  popWord: "pop-03", // 3D 金字 / 大字弹出
  bubble: "pop-02", // 问题气泡、消息弹出
  numberRoll: "tick-01", // 数字滚动期间（循环，按滚动时长截断）
  numberDone: "ding-04", // 数字停住
  colorBars: "glitch-01", // 彩条 / 信号故障 gag
  confirm: "ding-03", // 对勾、完成、结果出现
} as const satisfies Record<string, SfxId>;

export const sfxVolume = (id: SfxId, volume?: number) =>
  Math.min(volume ?? CATEGORY_VOLUME[id.split("-")[0]] ?? 0.15, SFX_MAX_VOLUME);

interface SfxProps {
  id?: SfxId; // 直接指定音效
  cue?: keyof typeof SFX_CUES; // 或按组件动作取默认音效
  at: number; // 触发帧（相对当前 Sequence），和动画开始同一帧，来自动作表触发词
  volume?: number; // 覆盖默认音量，仍受 SFX_MAX_VOLUME 限制
  duration?: number; // 播放帧数；滴答类必须给，用来截断循环
}

export const Sfx: React.FC<SfxProps> = ({ id, cue, at, volume, duration }) => {
  const sid: SfxId = id ?? SFX_CUES[cue ?? "glassCard"];
  const loop = sid.startsWith("tick") && duration !== undefined;
  return (
    <Sequence from={at} durationInFrames={duration} layout="none" name={`sfx ${sid}`}>
      <Audio src={staticFile(`sfx/${sid}.wav`)} volume={sfxVolume(sid, volume)} loop={loop} />
    </Sequence>
  );
};

export default Sfx;
