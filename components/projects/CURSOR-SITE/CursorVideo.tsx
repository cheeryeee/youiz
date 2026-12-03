// 指尖工坊 · 免费鼠标皮肤介绍（1920×1080 60fps）。口播 public/cursor/voice.mp3，用户自录。
// 背景只用浅色 FlowBg；无 BGM，只配少量音效。
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { FlowBg } from "../../ui-kit/FlowBg";
import { Subtitle } from "../../ui-kit/Subtitle";
import { Sfx, SfxId } from "../../ui-kit/Sfx";
import { loadFonts } from "../../ui-kit/fonts";
import { CUES, f, SCENES, T } from "./data";
import { Show } from "./kit";
import { Create, Home, Install, Intro, Outro, Popular, States } from "./scenes";

loadFonts();

// [秒, 音效]；click 为本片合成的鼠标点击声
const SFX: [number, SfxId | "click"][] = [
  [0.1, "pop-01"], [T.baiseJiantou, "stamp-04"],
  [3.36, "whoosh-01"], [6.3, "click"],
  [T.jiutao, "pop-04"], [T.jiutao + 0.36, "pop-04"], [T.jiutao + 0.72, "pop-04"],
  [T.jiyikawa - 0.15, "pop-02"], [T.xiantiao - 0.1, "pop-02"],
  [13.2, "whoosh-02"], [T.bazhong, "ding-03"], [T.fugai, "pop-03"], [16.95, "pop-03"],
  [T.yijian, "click"], [19.15, "click"], [19.62, "ding-01"], [19.66, "whoosh-02"],
  [T.anzhuang, "click"], [20.85, "click"], [T.genghuan, "ding-03"],
  [21.98, "whoosh-01"], [24.4, "click"], [T.shengcheng, "pop-04"], [26.4, "ding-04"],
  [27.62, "whoosh-02"], [T.qu, "click"], [T.huanXinqing, "stamp-02"],
];

// 结尾那句由画面大字承担，不再重复字幕
const SUB_CUES = CUES.slice(0, -1);

export const CursorVideo: React.FC = () => (
  <AbsoluteFill>
    <FlowBg />
    <Show from={SCENES.intro[0]} to={SCENES.intro[1]}><Intro /></Show>
    <Show from={SCENES.home[0]} to={SCENES.home[1]}><Home /></Show>
    <Show from={SCENES.popular[0]} to={SCENES.popular[1]}><Popular /></Show>
    <Show from={SCENES.states[0]} to={SCENES.states[1]}><States /></Show>
    <Show from={SCENES.install[0]} to={SCENES.install[1]}><Install /></Show>
    <Show from={SCENES.create[0]} to={SCENES.create[1]}><Create /></Show>
    <Show from={SCENES.outro[0]} to={SCENES.outro[1]}><Outro /></Show>
    <Subtitle cues={SUB_CUES} />
    <Audio src={staticFile("cursor/voice.mp3")} />
    {SFX.map(([t, id], i) =>
      id === "click" ? (
        <Sequence key={i} from={f(t)} durationInFrames={12} layout="none">
          <Audio src={staticFile("sfx/click.wav")} volume={0.22} />
        </Sequence>
      ) : (
        <Sfx key={i} id={id} at={f(t)} />
      ),
    )}
  </AbsoluteFill>
);
