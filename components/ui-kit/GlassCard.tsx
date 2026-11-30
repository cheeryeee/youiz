// 玻璃类别卡：5 张透明底卡片，左侧自带图标，右侧空白区加文字（规范见 library/ui-kit/README.md）
// 适用：同一画面要并列多个类别/要点时。坐标都是原图像素：bbox = 卡片实体范围，text = 可写字区域。
// 使用前把 library/ui-kit/glass-cards/*.png 复制到 Remotion 项目的 public/ui-kit/glass-cards/
import React from "react";
import { Img, staticFile } from "remotion";
import { FONTS } from "./fonts";

type Spec = { file: string; w: number; bbox: [number, number, number, number]; text: [number, number, number, number]; tilt: number };

export const CARDS: Record<1 | 2 | 3 | 4 | 5, Spec> = {
  1: { file: "ui-kit/glass-cards/1-purple-rose-sparkle.png", w: 1774, bbox: [94, 175, 1678, 746], text: [640, 250, 1600, 680], tilt: 1.5 }, // 紫玫，调节+星光
  2: { file: "ui-kit/glass-cards/2-orange-gold-play.png", w: 1536, bbox: [90, 269, 1411, 782], text: [500, 340, 1330, 700], tilt: -2 }, // 橙金，播放
  3: { file: "ui-kit/glass-cards/3-coral-archive.png", w: 1774, bbox: [102, 173, 1672, 746], text: [660, 250, 1590, 680], tilt: 2 }, // 珊瑚，档案盒
  4: { file: "ui-kit/glass-cards/4-cyan-check.png", w: 1254, bbox: [53, 434, 1182, 911], text: [400, 500, 1120, 860], tilt: -4.5 }, // 青蓝，对勾
  5: { file: "ui-kit/glass-cards/5-purple-flow.png", w: 1254, bbox: [79, 419, 1176, 865], text: [480, 470, 1120, 810], tilt: -1.5 }, // 紫色，流线
};

export const glassHeight = (n: keyof typeof CARDS, width: number) => {
  const [x0, y0, x1, y1] = CARDS[n].bbox;
  return (width * (y1 - y0)) / (x1 - x0);
};

export const GlassCard: React.FC<{
  n: keyof typeof CARDS; width: number; text: React.ReactNode; size?: number; style?: React.CSSProperties;
}> = ({ n, width, text, size, style }) => {
  const s = CARDS[n];
  const [x0, y0, x1, y1] = s.bbox;
  const k = width / (x1 - x0);
  const [tx0, ty0, tx1, ty1] = s.text;
  const tw = (tx1 - tx0) * k;
  return (
    <div style={{ position: "relative", width, height: (y1 - y0) * k, overflow: "visible", ...style }}>
      <Img src={staticFile(s.file)} style={{ position: "absolute", left: -x0 * k, top: -y0 * k, width: s.w * k, maxWidth: "none" }} />
      <div style={{ position: "absolute", left: (tx0 - x0) * k, top: (ty0 - y0) * k, width: tw, height: (ty1 - ty0) * k,
        display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", 
        fontFamily: FONTS.heading, fontSize: size ?? Math.round(tw / 6.5), fontWeight: 900, color: "#FFFFFF", lineHeight: 1.15,
        textShadow: "0 2px 0 rgba(0,0,0,.35), 0 0 18px rgba(0,0,0,.35)", transform: `rotate(${s.tilt}deg)` }}>
        {text}
      </div>
    </div>
  );
};
