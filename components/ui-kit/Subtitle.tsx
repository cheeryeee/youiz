import React from "react";
import { continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

// 口播字幕：统一用得意黑（Smiley Sans Oblique，SIL OFL 1.1），规范见 library/fonts/README.md
// 使用前把 library/fonts/smiley-sans/SmileySans-Oblique.ttf.woff2 复制到 Remotion 项目的 public/fonts/

export const SUBTITLE_FONT = "Smiley Sans";
// 得意黑缺字时的回退字体
export const SUBTITLE_FONT_STACK = `"${SUBTITLE_FONT}", "PingFang SC", "Microsoft YaHei", sans-serif`;

// 模块加载时注册字体，渲染等字体就绪再开始，避免前几帧用回退字体
if (typeof document !== "undefined" && typeof FontFace !== "undefined") {
  const handle = delayRender("加载得意黑字体");
  const face = new FontFace(SUBTITLE_FONT, `url(${staticFile("fonts/SmileySans-Oblique.ttf.woff2")}) format("woff2")`);
  face
    .load()
    .then((f) => {
      document.fonts.add(f);
      continueRender(handle);
    })
    .catch((err) => {
      console.error("得意黑字体加载失败", err);
      continueRender(handle);
    });
}

export interface SubtitleCue {
  start: number; // 秒
  end: number; // 秒
  text: string;
}

interface SubtitleProps {
  cues: SubtitleCue[];
  fontSize?: number; // 1080p 下的字号
  bottom?: number; // 距底边（px），落在画面底部 15% 内
}

export const Subtitle: React.FC<SubtitleProps> = ({ cues, fontSize = 54, bottom = 50 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const cue = cues.find((c) => t >= c.start && t < c.end);
  if (!cue) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: 100,
        right: 100,
        bottom,
        textAlign: "center",
        fontFamily: SUBTITLE_FONT_STACK,
        fontSize,
        fontWeight: 400, // 得意黑只有一个字重，不要设粗体，否则浏览器会伪加粗
        letterSpacing: fontSize * 0.02,
        color: "#FFFFFF",
        textShadow: "0 0 6px #000, 0 0 6px #000, 3px 3px 0 #000",
      }}
    >
      {cue.text}
    </div>
  );
};

export default Subtitle;
