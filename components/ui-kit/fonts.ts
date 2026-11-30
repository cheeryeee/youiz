import { continueRender, delayRender, staticFile } from "remotion";

// 项目字体：分工见 library/fonts/README.md
// 使用前把 library/fonts/ 整个复制到 Remotion 项目的 public/fonts/（保留子目录）

type Face = { family: string; file: string; weight: string; format: string };

const FACES: Face[] = [
  { family: "XuanZongTi", file: "fonts/xuanzongti/XuanZongTi-v0.1.otf", weight: "100 900", format: "opentype" },
  { family: "Alimama ShuHeiTi", file: "fonts/alimama-shuheiti/AlimamaShuHeiTi-Bold.woff2", weight: "100 900", format: "woff2" },
  { family: "Smiley Sans", file: "fonts/smiley-sans/SmileySans-Oblique.ttf.woff2", weight: "100 900", format: "woff2" },
  { family: "HarmonyOS Sans", file: "fonts/harmonyos-sans/HarmonyOS_Sans_Thin.ttf", weight: "100", format: "truetype" },
  { family: "HarmonyOS Sans", file: "fonts/harmonyos-sans/HarmonyOS_Sans_Light.ttf", weight: "300", format: "truetype" },
  { family: "HarmonyOS Sans", file: "fonts/harmonyos-sans/HarmonyOS_Sans_Regular.ttf", weight: "400", format: "truetype" },
  { family: "HarmonyOS Sans", file: "fonts/harmonyos-sans/HarmonyOS_Sans_Medium.ttf", weight: "500", format: "truetype" },
];

// 单字重的字体把 weight 注册成 100–900 区间，任何 fontWeight 都直接用原字形，不会被浏览器伪加粗
const FALLBACK = `"PingFang SC", "Microsoft YaHei", sans-serif`;
export const FONTS = {
  display: `"XuanZongTi", "Alimama ShuHeiTi", ${FALLBACK}`, // 书法大标题：玄宗体
  heading: `"Alimama ShuHeiTi", ${FALLBACK}`, // 二级标题、章节卡、卡片标题：阿里妈妈数黑体
  subtitle: `"Smiley Sans", ${FALLBACK}`, // 口播字幕：得意黑
  accent: `"HarmonyOS Sans", "Helvetica Neue", Arial, sans-serif`, // 英文点缀：HarmonyOS Sans 细体
};

let loaded = false;
// 模块加载时注册全部字体，渲染等字体就绪再开始，避免前几帧用回退字体
export const loadFonts = () => {
  if (loaded || typeof document === "undefined" || typeof FontFace === "undefined") return;
  loaded = true;
  const handle = delayRender("加载项目字体");
  Promise.all(
    FACES.map((f) =>
      new FontFace(f.family, `url(${staticFile(f.file)}) format("${f.format}")`, { weight: f.weight })
        .load()
        .then((face) => document.fonts.add(face))
        .catch((err) => console.error(`字体加载失败：${f.file}`, err)),
    ),
  ).then(() => continueRender(handle));
};

loadFonts();
