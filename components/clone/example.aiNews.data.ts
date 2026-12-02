// AI 新闻克隆的拆解数据。改节奏只改这里，再跑 scripts/compare.mjs 对比原片。
// 关键帧目前来自 v5 的估计值；用对比图逐帧校准后替换。
import type { TimelineEvent, VisualAsset } from "./track";

export const SOURCE_VIDEO = "ai-news-source.mp4";
export const DURATION = 300;

export const ASSETS: Record<string, VisualAsset> = {
  // 开场 9 段快切，截自每段中间帧
  ...Object.fromEntries([6, 15, 19, 23, 28, 32, 36, 40, 44].map((f, i) => [`clip${i + 1}`, { path: `ai-news/open/clip${i + 1}.jpg`, role: "evidence" as const, sourceAt: f / 30, hasEmbeddedText: true }])),
  wall: { path: "ai-news/open/wall.jpg", role: "title", sourceAt: 2.2, hasEmbeddedText: true },
  title: { path: "ai-news/title.jpg", role: "title", hasEmbeddedText: true },
  panel1: { path: "ai-news/panel1.jpg", role: "panel", hasEmbeddedText: false },
  panel2: { path: "ai-news/panel2.jpg", role: "panel", hasEmbeddedText: false },
  panel3: { path: "ai-news/panel3.jpg", role: "panel", hasEmbeddedText: false },
};

// 开场拆解（scene 检测 + 亮度曲线，见 out/breakdown/）：
//   0–46   10 段新闻素材硬切，切点 13/17/21/26/30/34/38/42，每段自带编号标签和字幕
//   46–61  「本周 AI 大事」标题墙放大进场，61–72 停住
//   72–83  交叉淡到「这周不聊八卦」标题页，停到 145
const CUTS = [0, 13, 17, 21, 26, 30, 34, 38, 42, 46];
const clips: TimelineEvent[] = CUTS.slice(0, -1).map((from, i) => ({
  id: `clip-${i + 1}`, from, to: CUTS[i + 1], asset: `clip${i + 1}`,
  track: { scale: [[0, 1.04], [CUTS[i + 1] - from, 1]] },
}));
export const OPENING: TimelineEvent[] = [
  ...clips,
  { id: "wall", from: 46, to: 84, asset: "wall", track: { scale: [[0, 0.82], [15, 1]], opacity: [[0, 1], [26, 1], [37, 0]] } },
  { id: "title", from: 72, to: 150, asset: "title", track: { opacity: [[0, 0], [11, 1], [73, 1], [78, 0]] } },
];

// 新闻卡段落：卡片标题 + 图 + 字幕
export type StoryEvent = TimelineEvent & { number: string; title: string; asset: string; caption: string };

export const STORIES: StoryEvent[] = [
  { id: "story-1", from: 145, to: 164, number: "01", title: "54GB 大模型压进手机", asset: "panel1", caption: "54GB 的大模型压进手机" },
  { id: "story-2", from: 164, to: 235, number: "02", title: "AI 认分子飙到 97%", asset: "panel2", caption: "AI 认分子从不到 4% 飙到 97%" },
  { id: "story-3", from: 235, to: 300, number: "03", title: "黎曼证明砍掉 99.5%", asset: "panel3", caption: "黎曼猜想证明被砍掉 99.5%" },
];

// 用于逐帧对比的检查点
export const CHECKPOINTS = [0, 15, 30, 45, 60, 75, 93, 110, 180, 250];
