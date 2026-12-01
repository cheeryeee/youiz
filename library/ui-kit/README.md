# UI Kit：固定视觉元素

跨视频通用的透明底 PNG 素材、背景做法和使用规范。素材随仓库提交，组件源码在 `components/ui-kit/`。

什么时候用哪个组件，见 `skills/youiz-remotion-output/COMPONENT-GUIDE.md`。

在 Remotion 项目里使用时，把本目录复制到项目的 `public/ui-kit/`，把 `library/fonts/` 复制到 `public/fonts/`，再导入对应组件。字体分工见 `library/fonts/README.md`。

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

- 上行：中文标题，白色阿里妈妈数黑体，大字号，建议 2–8 字。
- 下行：英文意译，HarmonyOS Sans 细体，全大写，小字号，字距拉宽。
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

## 3. 背景 `backgrounds/`

B-roll 画面后面的底层有三种做法。整期选一种当默认底，另外两种按内容穿插。

### 3.1 黑色网点底

![参考](backgrounds/dot-grid-ref.png)

纯黑底，铺满均匀的灰色小圆点，四角略压暗。不抢内容，适合任何 B-roll，当整期默认底最稳。

```tsx
<DotGrid />  // components/ui-kit/DotGrid.tsx，1080p 下点距 37px、点半径 2px
```

### 3.2 标题放大当背景

讲到某个标题下的具体内容时，把这个标题放大铺在画面中间，透明度降到 6–10%，内容叠在上面。观众一眼知道现在讲的是哪一块。

```tsx
<BackdropTitle text="账号就是说明书" opacity={0.08} />  // components/ui-kit/RecedeStack.tsx
```

也可以换成和当前内容相关的素材图（产品界面、截图），压到 25–30% 不透明度当背景。

### 3.3 退后叠层：讲过的内容退到后面

![参考](backgrounds/recede-ref.png)

讲到新内容时，新内容在最上层进场；刚讲过的内容不切走，而是压暗（约 28% 不透明度）、轻微模糊、略缩小，留在后面当背景。参考图里，上一句展示的作品宫格退到后面，新的输入框在前面。

好处是上下文连续：观众能看到"刚才那个"和"现在这个"的关系，画面也不会每句都硬切。

```tsx
// components/ui-kit/RecedeStack.tsx；at 来自动作表的触发词帧
<RecedeStack
  layers={[
    { at: 0, node: <WorksGrid /> },
    { at: cue("还挺酷炫"), node: <PromptBox /> },
  ]}
/>
```

RecedeStack 的参数：`dim` 退后不透明度（默认 0.28）、`blur` 模糊 px（默认 6）、`scale` 缩放（默认 0.96）、`keep` 后面保留几层（默认 1，更早的淡出）。

## 4. 小类进度卡 `subtopic-cards/`

| 参考图 | 状态 |
|---|---|
| `ref-none-lit.png` | 全红：小类刚列出来，一个都还没讲 |
| `ref-1-lit.png` / `ref-2-lit.png` / `ref-3-lit.png` | 第 1 / 2 / 3 张黄：正在讲这一项 |
| `ref-all-lit.png` | 全黄：全部讲完 |

**结构**：深玫红圆角底板，粉红描边加外发光。左边约 27% 是标题区，中间一条两端渐隐的白色竖线，右边一排竖卡。每张竖卡有顶栏、中间圆形区、底栏。

**用途**：一个大类下面有几个小类，后面要一个个展开讲的时候用。左边写大类标题（一级标题），大字号白色粗体；右边每张卡是一个小类。

- **红卡**：还没讲到。
- **黄卡**：已经讲到。每讲到一个小类，对应的卡由红变黄，变的时候轻微放大一下。
- 卡片文字：底栏写小类名（2–6 字），顶栏写序号 01/02/03，圆形区放图标，不放时显示序号。黄卡上用深红字，红卡上用半透明白字。
- 卡片 2–5 张，3 张最好看。超过 5 个小类就拆成两组。

**组件**：`components/ui-kit/SubtopicCards.tsx`。用 CSS 画，没有用 PNG，因为卡片张数要能变、每张卡要能单独变色，参考图边缘的抠图毛边也会带进画面。参考图只用来对照颜色和比例。

```tsx
<SubtopicCards
  title={"三种\n变现方式"}
  items={[
    { name: "接广告", litAt: cue("先说广告") },
    { name: "卖课程", litAt: cue("再说课程") },
    { name: "做咨询", litAt: cue("最后是咨询") },
  ]}
/>
```

`mode="progress"`（默认）：讲过的卡保持黄色，黄卡越来越多，看得出讲到第几个。`mode="focus"`：只有正在讲的那张是黄的，和参考图 1/2/3 一样。

## 5. 缝线底板 `stitch-plate/`

![参考](stitch-plate/ref.png)

深色磨砂圆角板，细亮金属描边，内缩一圈虚线缝线，像一块皮质名牌。透明底。

**用途**：郑重地托住**一句话**——金句、定义、规范、引言、一条结论。比普通暗色卡片更有分量，适合想让观众停下来读的那一句。不要塞进长段落或多行列表，那种用玻璃卡或面板。

- 板上文字默认白色数黑体，大字号、居中。关键词可换成金色或红色。
- 一屏最多一块，别和章节标题卡、玻璃卡挤在一起。
- 深色板，放在网点底或暗背景上；别放在亮背景上，描边会看不清。

**组件**：`components/ui-kit/StitchPlate.tsx`。用 CSS 画，不用 PNG：尺寸、圆角、底色能调，边缘也没有抠图毛边。参考图只用来对照颜色和比例。

```tsx
<StitchPlate width={1300}>
  <div style={{ fontSize: 92, fontWeight: 900 }}>我给你的不是模板</div>
  <div style={{ fontSize: 60, fontWeight: 900, color: "#F5C542" }}>是方法</div>
</StitchPlate>

<StitchPlate width={760} height={150} style={{ display: "flex" }}>  {/* 自定高度，当标签条 */}
  <div style={{ fontSize: 56, fontWeight: 900 }}>记住这个规范</div>
</StitchPlate>
```

`width` 必填；`height` 不给按 2.28:1 算；`radius`、`color` 可调；`animate`（默认开）轻微放大淡入。

**撕边毛框 + 水印变体**（参考图 `stitch-plate/ref-torn.png`）：加 `torn` 给底板套一圈撕下来似的粗糙亮边；`watermark` 在内容后面垫一个大号低透明度水印（问号、序号、关键字都行）；`sheen`（默认开）是一层缓慢漂移的低透明度渐变流光，让底板不死板。撕边用 SVG 位移滤镜现画，不用贴图。

```tsx
<StitchPlate width={1300} torn watermark="?">
  <div style={{ fontSize: 86, fontWeight: 900 }}>他到底在卖什么</div>
  <div style={{ fontSize: 44, fontWeight: 300, letterSpacing: 8, color: "rgba(255,255,255,0.6)" }}>WHAT IS HE SELLING</div>
</StitchPlate>
```

撕边毛框适合"抛问题""悬念""打码遮住答案"这类画面，比光板更有戏。常规金句、定义用不带 `torn` 的光板就好。

**板上文字配色**（和全片一致）：主词白色；想强调的关键词金色 `#F5C542` 或红色 `#EF4444`；英文/副标题用浅灰 `rgba(255,255,255,0.6)`、HarmonyOS 细体、全大写、宽字距。水印默认极淡的白（`rgba(255,255,255,0.07)`），别抢正文。
