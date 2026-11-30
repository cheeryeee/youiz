# UI Kit：固定视觉元素

跨视频通用的透明底 PNG 素材和使用规范。素材随仓库提交，组件源码在 `components/ui-kit/`。

什么时候用哪个组件，见 `skills/youiz-remotion-output/COMPONENT-GUIDE.md`。

在 Remotion 项目里使用时，把本目录复制到项目的 `public/ui-kit/`，再导入对应组件。

## 1. 章节标题卡 `chapter-title/`

![样例](chapter-title/example.png)

| 文件 | 颜色 |
|---|---|
| `teal.png` | 青绿 |
| `red.png` | 红 |
| `blue.png` | 蓝 |
| `example.png` | 成品样例（青绿底，"为什么自己做 / WHY DO IT YOURSELF"） |

**底板**：横向圆角板，右端斜切，细亮描边加外发光，透明底。

**文字规范**：

- 上行：中文标题，白色粗黑体，大字号，建议 2–8 字。
- 下行：英文意译，全大写，小字号，字距拉宽。
- 两行左对齐，整体在板内偏左、垂直居中。左边距约为板宽的 19%，文字不要伸进右端的斜切区。

**用途**：一般当章节标题，替代 4.mp4 拆解里的左上角章节标签（`REF4-T12-001`）。其他需要醒目标签的地方也可以用。

一期视频里，每个章节固定一种颜色，章节之间换色。例如第一章青绿、第二章蓝、风险或转折章用红。

**组件**：`components/ui-kit/ChapterTitle.tsx`

```tsx
<ChapterTitle title="为什么自己做" subtitle="Why do it yourself" color="teal" width={520} />
```

## 2. 玻璃类别卡 `glass-cards/`

| 文件 | 图标 |
|---|---|
| `1-purple-rose-sparkle.png` | 紫玫渐变，调节滑块加星光 |
| `2-orange-gold-play.png` | 橙金，播放键 |
| `3-coral-archive.png` | 珊瑚渐变，档案盒 |
| `4-cyan-check.png` | 青蓝发光，界面对勾 |
| `5-purple-flow.png` | 紫色发光，流线 |

**用途**：一个画面里要并列很多类别或要点时用，比如"字幕 / 素材 / 动画 / 封面"、"三件事总结"。卡片左侧自带图标，右侧空白区加白色粗体文字。

**选卡建议**：按图标含义配内容。

- 播放：视频、动画
- 档案盒：素材、案例、资料
- 流线：流程、时间轴、字幕
- 对勾：完成、结果
- 调节星光：风格、封面、美化

同一画面里不要重复用同一张卡。

**组件**：`components/ui-kit/GlassCard.tsx`

```tsx
<GlassCard n={2} width={640} text="自己的账号" />
```
