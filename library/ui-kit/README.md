# UI Kit：固定视觉元素

跨视频通用的透明底 PNG 素材、背景做法和使用规范。素材随仓库提交，组件源码在 `components/ui-kit/`。

最新画面要求见 [2026-12-09 横屏 B-roll 固化规范](../../skills/youiz-remotion-output/references/production-standards.md)，含 TopTitle、MediaFrame、弹性入场、图片贴边及中文检查；它覆盖旧的极淡背景、禁止英文和禁止弹跳规则。

什么时候用哪个组件，见 `skills/youiz-remotion-output/references/component-guide.md`；每个组件的写法见 `references/components.md`；设计规则见 `skills/youiz-remotion-output/DESIGN.md`。

在 Remotion 项目里使用时，把本目录复制到项目的 `public/ui-kit/`，把 `library/fonts/` 复制到 `public/fonts/`，再导入对应组件。字体分工见 `library/fonts/README.md`。

## 1. 玻璃类别卡 `glass-cards/`

![样例](glass-cards/ref.png)

代码复刻（CSS 画，不再贴 PNG）：渐变磨砂卡，左侧图标圆、右侧文字，轻微倾角。5 种配色对应不同图标含义，用 `n={1..5}` 选：

| n | 配色 | 图标 | 配什么内容 |
|---|---|---|---|
| 1 | 紫玫渐变 | ✦ 星光 | 风格、封面、美化 |
| 2 | 橙金 | ▶ 播放 | 视频、动画 |
| 3 | 珊瑚 | ▤ 档案盒 | 素材、案例、资料 |
| 4 | 青蓝 | ✓ 对勾 | 完成、结果 |
| 5 | 紫色 | 〜 流线 | 流程、时间轴、字幕 |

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

## 2. 背景 `backgrounds/`

B-roll 画面后面的底层有三种做法。整期选一种当默认底，另外两种按内容穿插。

### 3.1 流动渐变底（默认，推荐）

2026-12-09 修订：略偏蓝的黑色 `#080B12`，搭配可见但柔和的橙色、红色流动渐变。默认 `opacity={0.65}` 控制强度（0–1），高模糊、大范围扩散、无硬边，不能淡到看不见；最终以真实渲染检查，不把控制参数当作屏幕像素透明度。两种光层共用宽高各 1/10 的画布处理并缓存，只在尺寸或 `blur` 变化时重绘，再放大回原尺寸，以位移保持漂移；处理像素量约减少到 1/100，文字和卡片保持原分辨率。保留 `blur`、`opacity` 和 `video` 模糊底，整片加速幅度以实测为准。渐变应提供可见的柔和层次，不出现强光斑、鲜艳色团或额外纹理。

```tsx
<FlowBg />          // components/ui-kit/FlowBg.tsx
<FlowBg video={<OffthreadVideo src={staticFile("broll/x.mp4")} />} />
```

B-roll 和新标题使用这一版偏蓝黑底柔和流动橙红渐变；用户确认的原卡保留各自背景，不强制换底。旧浅色彩色流动底和纯橙渐变已移除，不再提供切换。旧 `theme` 参数仅为源码兼容保留，传入旧值也使用当前背景，新调用无需传入。

顶部用 TopTitle：上英文小字、下中文，两侧装饰，中文约 62px（1080p），重点黄其余白。独立大字页仍可用 AccentTitle。引用图片用 MediaFrame，详见固化规范。

```tsx
<AccentTitle title="Codex 全流程使用教学" highlight="Codex" size={148} />
```

### 3.1.1 深色流动渐变底（千禧年视频默认）

黑色 `#080B12` 底色上叠加扩散暖色光晕，适合复古 Windows、QQ2005 和模拟恐怖教程。使用 `<FlowBg theme="dark" blur={150} opacity={1.35} />`。运动按 30fps 基准归一化，30fps 与 60fps 输出的实际运动时长一致。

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

## 3. 小类进度卡 `subtopic-cards/`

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

## 4. 缝线底板 `stitch-plate/`

![参考](stitch-plate/ref.png)

深色磨砂圆角板，细亮金属描边，内缩一圈虚线缝线，像一块皮质名牌。透明底。

**用途**：郑重地托住**一句话**——金句、定义、规范、引言、一条结论。比普通暗色卡片更有分量，适合想让观众停下来读的那一句。不要塞进长段落或多行列表，那种用玻璃卡或面板。

- 板上文字默认白色粗体 MiSans，大字号、居中。板内强调沿用组件配色，不额外加解释文字。
- 一屏最多一块，别和玻璃卡挤在一起。
- 深色板，放在当前偏蓝黑底极淡橙红渐变上，保留自带投影和描边。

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

**水印 + 流光变体**：`watermark` 在内容后面垫一个大号低透明度水印（问号、序号、关键字都行）；`sheen`（默认开）是一层缓慢漂移的低透明度渐变流光，让底板不死板。都用 CSS 现画，不用贴图。

```tsx
<StitchPlate width={1300} watermark="?">
  <div style={{ fontSize: 86, fontWeight: 900 }}>他到底在卖什么</div>
  <div style={{ fontSize: 44, fontWeight: 300, letterSpacing: 8, color: "rgba(255,255,255,0.6)" }}>WHAT IS HE SELLING</div>
</StitchPlate>
```

加 `watermark="?"` 适合"抛问题""悬念"这类画面；常规金句、定义不加水印就好。

**板上文字配色**（和全片一致）：主词白色；想强调的关键词金色 `#F5C542` 或红色 `#EF4444`；英文/副标题用浅灰 `rgba(255,255,255,0.6)`、HarmonyOS 细体、全大写、宽字距。水印默认极淡的白（`rgba(255,255,255,0.07)`），别抢正文。

## 5. 深色科技卡 `chrome-cards/`

统一一套"外框语言"：角标、◇装饰线、大号序号水印、金=激活/灰=未激活。四组画面都由同一个 `ChromeCard` 组合出来，配色令牌在 `components/ui-kit/chrome.tsx`（金 `#F8C770`、深底 `#20242D`、灰条 `#2B2D35`）。全部 CSS 画，不贴图。

### 6.1 通用卡 `ChromeCard`

一个组件覆盖三种家族，用 props 切换。`layout="card"` 竖卡、`layout="bar"` 横条；`active` 走金色高亮，`accent` 选 `gold/blue/grey` 描边；`number` 大号序号水印，`icon` 图标圆，`pill` 底部药丸，`subtitle` 英文副标题（自动大写）。

![三卡特征行](chrome-cards/ref-feature-row.png)

**① 三卡特征行**（做动画 / 一句话出片 / 做自己的 skill）：三张竖卡并排，中间一张 `active` 金色高亮，`number` 大号序号垫底，`icon` 图标圆，`pill` 底部标签。

```tsx
<ChromeCard width={300} title="一句话出片" subtitle="One Prompt to Film" number="01" icon="✺" pill="video-toolkit" active />
```

![编号流程卡](chrome-cards/ref-process.png)

**② 编号流程卡 01–06**（找选题 / 写稿 / 配音…）：一排竖卡，已做的 `active` 金色、未做的灰色，`number` 大号序号，`subtitle` 放英文 slug。相邻已做卡之间可连金色线（在布局层画）。

```tsx
<ChromeCard width={210} height={300} title="配音" subtitle="fred-voice-tts" number="03" active accent="gold" />
<ChromeCard width={210} height={300} title="剪口误" subtitle="audio-subtitle-roughcut" number="04" accent="grey" />
```

![竖排标签卡](chrome-cards/ref-label-bars.png)

**③ 竖排标签卡**（产品演示 / 更新介绍 / 竖屏短视频）：`layout="bar"` 横条，中文大字 + 英文副标题双行，蓝或金描边，底部两角带角标。

```tsx
<ChromeCard width={560} layout="bar" title="产品演示" subtitle="Product Demo" accent="blue" />
<ChromeCard width={560} layout="bar" title="竖屏短视频" subtitle="Vertical Shorts" active />
```

### 6.2 排行榜 `RankBars`

![排行榜](chrome-cards/ref-rank-bars.png)

排名 + 图标 + 名称/副标题 + 数值的横向条形榜，条长按数值占比，第一名金色发光、数值落在金条内。条从左生长，数值等宽字体滚动到终值。适合"谁和谁比多少""星数/播放量排行"。

```tsx
<RankBars width={1500} title="5 个仓库的 GitHub 星数" subtitle="GitHub Stars · 2026-11-29"
  note="单位：千星" source="Source: GitHub API"
  items={[
    { name: "anthropics/skills", sub: "Official", value: 202.1, icon: "AI" },
    { name: "video-use", sub: "browser-use", value: 31.7, icon: "◎" },
  ]} />
```

**配色/字体规律**：激活一律金 `#F8C770`，描边次级用蓝 `#5B8DEF`；大号序号和数值保留原组件的斜体等宽、半透明垫底；标题与用户提供的原有英文内容使用 MiSans，不自动添加英文副标题。`animateFrom` 给帧号即从该帧入场（卡上浮、条生长、数值滚动），传 `null` 不动。

## 6. 镜头飞行 `CameraFlight`

任意节点（卡片、文字、图片）散在 3D 空间里，口播讲到哪一步，相机就飞到哪个节点把它正对屏幕，最后拉远成总览。一个组件覆盖“分步讲流程”的所有画面。改编自 shotcraft 的 basic-3d-scene，规范见 `skills/youiz-remotion-output/DESIGN.md` 第 2.4 节。

![镜头飞行](backgrounds/cameraflight-ref.jpg)

```tsx
<CameraFlight
  nodes={[
    { at: 0, width: 1000, height: 400, children: <ChromeCard width={1000} height={400} layout="bar" title="先选题" subtitle="PLAN" number="01" active accent="gold" animateFrom={null} /> },
    { at: toFrame(3.2), width: 1000, height: 400, children: <ChromeCard ... title="再制作" subtitle="BUILD" number="02" ... /> },
  ]}
  overviewAt={toFrame(8.0)}
  overviewTitle="三步做完一条视频"
/>
```

- `at`：开始飞向该节点的帧，取口播说到这一步的时间；第一张通常 0。
- `width/height`：节点原生尺寸，相机对正时就是屏幕像素，字不会糊。
- `pose`：可选，手动给位置/旋转/缩放；不传就按圆弧自动排（第一张在下方正中，其余在上方散开）。
- `overviewAt`：拉远总览的帧；`overviewTitle` 在下方出一行大字。总览取景自动按所有节点的包围盒计算。
- `fly`：每段飞行帧数，默认 30；有旋转的段不要短于 28。
- `children` 可以是任何 React 节点：`ChromeCard`、`GlassCard`、一段文字 `div`、`Img`。
- 只负责相机；节点内容自己做入场，`animateFrom` 建议传 `null`，由相机运动承担。


## AxisRescaleCard 超出预期的数据

![确认版](../../docs/gallery/clips/ui-axisrescalecard.jpg)

[播放确认版预览](../../docs/gallery/clips/ui-axisrescalecard.mp4)

用于“数据突然超出预期、某一天直接破顶”。例如“今年英伟达一路下跌，在一月六号这一天直接破顶了”。该例子的数值是示意数据。

这张卡固定使用用户截图对应的原始版本：浅灰背景、白色圆角卡片、墨黑折线、琥珀色破顶段。**只替换文字和数字，所有文字均用粗体 MiSans**。背景、卡片位置和尺寸、边框、圆角、阴影、线条、间距和动画不修改；不增加水印或解释性小字。此卡不套用 FlowBg 或沙色海报版本。

使用前把 `library/fonts/misans/` 复制到项目 `public/fonts/misans/`。组件会等待内置的 MiSans Heavy 字体文件加载完成，不依赖系统字体。字体许可见同目录 `MiSans-License.txt`。

```tsx
import {AxisRescaleCard, AXIS_RESCALE_CARD_DURATION} from '../../components/ui-kit/AxisRescaleCard';

// 在 1920×1080 / 30fps 的 Sequence 中调用，持续 160 帧。
<AxisRescaleCard
  title="英伟达 · 01/06 破顶"
  heading="英伟达"
  subheading="12/26 — 01/06"
  data={[96, 90, 82, 74, 66, 58, 50, 42, 34, 28, 22, 340]}
  labels={['12/26', '12/27', '12/28', '12/29', '12/30', '12/31', '01/01', '01/02', '01/03', '01/04', '01/05', '01/06']}
  peakLabel="340"
/>
```

只开放内容字段：`title`、`heading`、`subheading`、`data`、`labels`、`initialRange`、`finalRange`、`ticksBefore`、`ticksAfter`、`zeroLabel`、`peakLabel`；`fontSrc` 仅用于指定相同 MiSans 字体文件的位置。固定 12 个点和 12 个日期标签；每组刻度 4 个。修改量程时同步修改两组刻度，检查文字不重叠，不改原布局来容纳长文。

上游来源：[video-shotcraft cc4cdf4](https://github.com/vincentwei1021/video-shotcraft/blob/cc4cdf4/demos/data/chart-live-moves/AxisRescaleShockV2.tsx)，Apache-2.0。用户已确认保留该版本的所有外观和动效，仅改文字数字及字体。

## OptionSelectCard 要素单选展开

![确认版](../../docs/gallery/clips/ui-optionselectcard.jpg)

[播放用户确认的实例](../../docs/gallery/clips/ui-optionselectcard.mp4)

有 3～5 个选项、原因或要素，列举后开始解释某一项时使用。先展示全部；讲第几项就选中第几项，下方显示这一项的具体内容。比如“英伟达股价上涨有五个原因：时间、地点、人物、环境、政治。第一点，时间”。

保留用户看到的原版浅灰背景、黑白按钮、排列、材质和动画，只替换原有文字，统一粗体 MiSans。此卡不套用 FlowBg、橙色或全局标题字体；不加 logo、水印、额外小字，不换成带光标、勾选和大价格的新版。

```tsx
import {OptionSelectCard, OPTION_SELECT_CARD_DURATION} from '../../components/ui-kit/OptionSelectCard';

// 1920×1080 / 30fps，默认 240 帧（8 秒）。
<OptionSelectCard
  title="英伟达股价上涨有五个原因"
  options={['时间', '地点', '人物', '环境', '政治']}
  selectedIndex={0}
  detail="时间点很关键： 财报发布后， 市场上调了 未来的增长预期。"
/>
```

| 参数 | 用法 |
| --- | --- |
| `title` | 原卡上方的标题 |
| `options` | 3～5 个短标签；3 项一行、4 项为 3+1、5 项为 3+2 |
| `selectedIndex` | 从 0 开始；讲第二项传 1，讲第五项传 4；下排项目同样收束到原来的展示位置 |
| `detail` | 下方具体解释；用空格分成几个显现组，沿用原逐组加深动画，不增加其他说明层 |
| `selectAt` | Sequence 内的选中触发帧，默认 72.16（约 2.4 秒）；按口播触发词设置，后续动作间隔保持原值 |
| `fontSrc` | 同一 MiSans Heavy 字体文件的 URL，默认 `staticFile('fonts/misans/MiSans-Heavy.otf')` |

复制 `library/fonts/misans/` 到项目 `public/fonts/misans/`。组件等待字体加载后再测量和渲染，避免字体未就绪时选项偏位。`OPTION_SELECT_CARD_MOTION_DURATION` 为 165 帧，默认 `OPTION_SELECT_CARD_DURATION` 为 240 帧；延后触发时，相应延长 Sequence，让说明显现完并保留阅读时间。需要讲另一项时，复用此卡，换 `selectedIndex` 和 `detail`。

文案保持简短；先精简过长解释，不通过改布局、缩字或添加图层来容纳。预览中的行情表述仅是演示文案。完整使用规则见 [原卡的用户确认规范](../../presets/shotcraft/cards/interaction/chip-grid-single-select-blackout.md#用户确认规范)。

上游来源：[video-shotcraft c05d484](https://github.com/vincentwei1021/video-shotcraft/blob/c05d484/demos/interaction/chip-grid-single-select-blackout/ChipGridSingleSelectBlackout.tsx) 和同提交的 `Motion.tsx`，Apache-2.0。

## CircleIrisTransition 圆形扩张转场

![确认版](../../docs/gallery/clips/ui-circleiristransition.jpg)

[播放用户确认的实例](../../docs/gallery/clips/ui-circleiristransition.mp4)

用于从一个页面过渡到另一个页面。例如讲“钢铁是怎样炼成的”，先按原片列表布局展示一行行数据，再从第二行的圆形扩张转入“每年死亡比率”界面。当前可复用组件包含这两页：列表页、圆环指标页。按口播更换内容，不把它误当作仅展示百分比的静态卡。

保留原片灰阶、白色列表、深灰指标页、全部位置和动画，文字统一粗体 MiSans。此卡明确允许第二页沿用原深灰整屏，不套用 FlowBg、橙色或其他标题字体；不增加 logo、水印和额外说明层。

```tsx
import {CircleIrisTransition, CIRCLE_IRIS_TRANSITION_DURATION} from '../../components/ui-kit/CircleIrisTransition';

// 1920×1080 / 30fps，默认 300 帧（10 秒）。默认完整实例可直接使用：
<CircleIrisTransition />

// 对齐口播切换的那一句；其他内容参数按本期真实数据同步替换。
<CircleIrisTransition
  title="钢铁是怎样炼成的"
  heading="每年死亡比率 · 示意数据"
  percent={0.8}
  decimals={1}
  ringLabel="2025 年"
  transitionAt={105}
/>
```

| 参数 | 内容 |
| --- | --- |
| `title`、`badge` | 第一页标题与原右上角文字槽 |
| `rows` | 固定五行 `readonly [标签, 数值][]`，沿用原列表布局；第二行圆形为转场锚点 |
| `heading` | 第二页右侧标题 |
| `detailLines` | 第二页右侧三行具体内容 |
| `metrics` | 下方三张统计卡，每项 `{label, value}` |
| `percent` | 0～100 的占比，圆环和中央数字共同驱动；`0.8` 表示 `0.8%` |
| `decimals` | 数字保留 0、1 或 2 位小数，默认 1 |
| `ringLabel` | 圆环下方原标签位置，如年份 |
| `transitionAt` | 光圈开始扩张的本地帧号，默认 105，最早为 30；前 30 帧保留原脉冲引导 |
| `fontSrc` | 相同 MiSans Heavy 字体文件的 URL，默认 `staticFile('fonts/misans/MiSans-Heavy.otf')` |

复制 `library/fonts/misans/` 到项目 `public/fonts/misans/`，组件自动等待字体加载。`CIRCLE_IRIS_TRANSITION_MOTION_DURATION=140`；默认 `CIRCLE_IRIS_TRANSITION_DURATION=300` 包含前后阅读停留。`transitionAt+45` 完成扩张、`transitionAt+70` 完成圆环读数；延后触发时延长 Sequence，给最终数字留至少一秒阅读时间，动画本身不拉伸。

圆心固定 `(308, 384.8)`，两页圆形、遮罩和圆环严格同心。只改原有文字、数据和口播触发时刻，不改变布局、配色、比例、圆角、间距或转场路径。默认钢铁数据全部为演示值；实际使用需同步替换人数、百分比、年份、下方统计和数据标识。完整规范见 [原卡的用户确认规范](../../presets/shotcraft/cards/transition/circle-match-iris.md#用户确认规范)。

上游来源：[video-shotcraft c05d484](https://github.com/vincentwei1021/video-shotcraft/blob/c05d484/demos/transition/circle-match-iris/CircleMatchIris.tsx) 和同提交 `demos/_fixtures/Fixtures.tsx`，Apache-2.0。


## 卡片声音（2026-12-08 用户确认）

所有已有和后续卡片必须有声音。`CardSfx` 默认内置于卡片；逐张弹出配 pop，移动配 swipe，最终重合/汇聚落定另配 merge。使用前运行 `python scripts/prepare_card_sfx.py --output <工程>/public/sfx`；在线来源、唯一归属与导出验证见 `library/sfx/README.md`。不要重复添加外层 `<Sfx>`。动态图按实际 props 触发，密集克隆不漏配。

本次补齐并恢复注册此前已确认的 `T05s`、`UI-AvatarBracketCarousel`、`UI-BezierSourceConvergeMerge`，以及 Claude 八种用法 `UI-ClonerDepthEcho`。直接 import 对应 `components/projects/<ID>/index.tsx`；调用方式与素材准备见各目录 README。声音试听见 `docs/gallery/approved-sound.html`。


## 声音优先级与音量（2026-12-08 用户修订）

- 自带音效优先：保留原音轨、音色和时点，不覆盖、不重复叠加。先审听、标记已有声音，再只补缺失动作。禁止为了统一而删除原 Sfx。
- 按对象与动作选声，不能每张卡片套同一套：文字用短轻敲击或轻空气声；卡片按材质用软弹出、纸片声；数据用 UI 轻点；转场用轻 whoosh；合拢用独立低沉落定声。字幕和背景不逐字配声。
- card-cues.json 每个动作指定 sound，action 只表示动作种类。保留每张弹出和最终合拢的落点；密集事件用更轻增益，避免叠加变响。
- 新增效果默认增益约 0.025～0.045，CardSfx 上限 0.08；这些参数不是“低于人声”的保证。成片必须按实际口播校准：活跃语音期间音效响度至少低 12 dB，必要时进一步降低并使用 CardSfxNarration 的 ducking；合成后试听，确保人声始终清晰。无口播预览不得宣称已验证相对人声音量。
- 离线混音默认完整保留有声音轨；只有显式 --add-to-native 才能在保留原立体声/口播的基础上补已确认缺失的点。--replace-audio 只可用于已核实为本工具生成的旧效果轨，禁止对原生音效或人声使用。
- 音效优先从现成网站/开源库挑选，禁止临时自行合成后代替素材检索。本轮 16 种分别来自 Wyzowl SFX Kit、Kenney Interface Sounds 和 Mixkit；来源、原文件 SHA256、许可和适用动作见 library/sfx/card-sources.json。Wyzowl 上游本身为代码合成音效，明确标注，不冒充实录。


## 主题开场 `UI-CollabTopicOpener`（2026-12-09 已确认）

用于视频开头引出一个主题：前导句按当前库普通标题规范；破折号后的正式主题在原卡中框逐字打出，周围六便签替换相关文字。原 logo 去掉或换 youiz / 用户提供的标识；保留原冷白画布、布局、配色、工具条和五光标运动，全部使用粗体 MiSans，不加解释小字或水印。

直接 import `components/projects/UI-CollabTopicOpener` 的 `CollabTopicOpener`；卡片216帧，完整确认例 `CollabTopicOpenerExample` 为396帧，均为横屏1920×1080 / 30fps。`topic`、`notes`、`brand`、`titleBreak` 和触发帧可改；声音内置且随触发帧同步，避免重复叠加。完整参数与示例见组件目录 README；预览为 `docs/gallery/clips/ui-collabtopicopener.mp4`。

新片前导继续遵守当前 DESIGN 与 production-standards；确认版示例的前导背景只作该例复现，不回退全局新规范。


## 数据变化 · 拉升揭示全局 `UI-CraneRiseReveal`（2026-12-11 已确认）

口播提到数据变化时即可选用，不限股票；按口播对象上网核实数据、统计口径、日期、单位和来源。

保留瓷白舞台、钴蓝追踪行、原窗口布局、特写拉升至全局、逐行洗光和运动模糊；logo 为 youiz；数字可见计数、条形同步增长，最终落在真实数据；不加“仅供参考”等解释性文字。

从 `components/projects/UI-CraneRiseReveal` import `CraneRiseReveal`，传入 `data`（`SectorDataset`）。可修改 title、eyebrow、tabs、searchLabel、nameLabel、levelLabel、changeLabel、directionLabel、barLabel、amountLabel 及原数据字段；默认仍为已确认的股票实例。字段 turnoverYi 是条形/数值列，其他主题须统一数据单位并同步改 amountLabel。涨跌百分比和方向必须反映真实变化，不能用一次快照编造历史走势。当前布局 12 行，追踪第 10 行；更多数据应分镜，不挤缩原布局。

1920×1080 / 30fps；动作基准 165 帧，确认示例 195 帧（6.5 秒），末段保留读数时间。数字和 KPI 必须在可见时段计数，条形同步增长；不允许只移动镜头、数字静止。改变口播时重新对齐触发帧并检查可读性。

声音由组件内 CardSfx 管理（轻扫、逐行数据点、落定、UI 轻点），避免重复叠加；先运行 `scripts/prepare_card_sfx.py` 将所需音效准备到当前项目 public/sfx。复制 library/fonts/misans 和 library/fonts/smiley-sans 到 public/fonts 相应目录，确保粗体 MiSans 实际加载。依赖 react、remotion、@remotion/motion-blur（示例为 4.0.419）。保留组件目录的 LICENSE-shotcraft / NOTICE-shotcraft.md。

确认预览：`docs/gallery/clips/ui-cranerisereveal.mp4`；数据与来源在组件目录 example-data.json 和 research/。实例是 2026-12-11 午间新浪行业分类，48 行业中展示 12 行业，15 涨 33 跌。后续使用应按口播重新查数，不自动沿用这份快照。


## 过程发展 · 节点圆角配图 `UI-ProcessLandscape`（2026-12-11 已确认）

口播展示历史过程、衰败过程、进程发展或事件演变时选用；按口播上网核实节点和时间。

每个节点文字旁各配一张矩形圆角图片，图片与节点一起出现、随镜头透视缩放；保留原暗场、黄绿流线、支流汇入、景深、标签立杆和前飞运镜。标识用 youiz、文字用粗体 MiSans。

直接 import `components/projects/UI-ProcessLandscape` 的 `ProcessLandscape`。1920×1080 / 30fps，360 帧 / 12 秒；原动作拉长至10秒，末段2秒供阅读。适合讲时间线、历史进程、盛衰变化、阶段发展；不是仅作抽象品牌开场。每个节点必须独立配图，不能只在大标题旁放一张总图。

`nodes` 使用 `LabelSpec[]`：trib/u 为沿用原支流的定位；id 为年份或阶段，note 为事件，appear 为原版180帧时间轴的出现帧（实际输出帧约除以0.6），image 为 public/images 下的文件名，caption 标明配图对象。默认四个槽位已验证，修改内容可沿用 DEFAULT_PROCESS_NODES 的 trib/u/appear；不要凭空加密节点。`eyebrow/title/subtitle` 可替换；sound 默认开启，组件内置音效，外层不得重复叠加。

图片是节点文字旁的横向矩形，104×78 基准尺寸、10px 圆角，并随该节点透视缩放。优先真实人物、地点、史料图；查明出处与许可，保存原始来源。无确切年份应明确标注，不能按出场顺序编造历史先后；不能拿相关人物像冒充没有可靠画像的当事人。例中关羽像对应杜氏事件的相关人物，写本图对应何晏著述，缩略图内均标明实际对象。

复制组件 assets/images 到当前项目 public/images；复制 library/fonts/misans 和 library/fonts/smiley-sans 到 public/fonts 对应子目录；用 scripts/prepare_card_sfx.py 准备 public/sfx。依赖 react、remotion（示例4.0.419）。原版授权文件、图片许可及史料来源随组件保留。默认示例研究与原文见组件 research/，图像裁切仅用于构图。

预览：`docs/gallery/clips/ui-processlandscape.mp4`。四个节点为纳张济遗孀、张绣反叛、纳杜氏、纳尹氏；前三段男女关系加一次反叛后续，不能说成四次外遇；尹氏年份未载。首、中、末关键帧和完整解码已检查。


## 碎片章节过渡 `UI-FractureSection`（2026-12-11 已确认）

视频中段进入一个大点、准备展开其下小内容时使用，也可作转场；标题根据视频主题或当前口播内容替换。

默认压暗图片，中央粗体 MiSans 标题分行上浮、去模糊并淡入；碎片散开时文字同步渐隐。保留原暗场、25块碎片聚合/飞散与运动模糊，图片保持原比例。

导入 `components/projects/UI-FractureSection` 的 `FractureSection`。1920×1080 / 30fps，210帧 / 7秒。默认标题“三分钟搞懂\n小白需要的AI工具”；传 `title` 替换，用换行控制两行居中。`imageSrc` 接受 staticFile() 返回值或图片 URL，`imageAspect` 必须传原图宽/高，默认396/345；`imageDim` 默认0.58。宽图在380×230设计框内完整显示，不拉伸。标题优先两行短句，需留足阅读时间；长标题先改写或重新断行并检查关键帧。

第86/93帧两行依次入场，第163–190帧随碎片消散渐隐，最后清空。保持默认动画节奏；外层 Sequence 控制口播触发点。`sound` 默认true，内置 sweep、soft-land、text-air，外部不要重复叠加。无口播演示只验证音轨完整，实际成片需校准音效低于人声。

复制 assets/images 到项目 public/images，library/fonts/misans 与 library/fonts/smiley-sans 到 public/fonts 对应目录，执行 scripts/prepare_card_sfx.py 准备 public/sfx。依赖 react、remotion、@remotion/motion-blur（演示4.0.419）。保留 LICENSE-shotcraft 与 NOTICE-shotcraft.md。示例图片来自用户上传，来源及校验值见 image-source.json；后续按内容替换素材。

用法：`<FractureSection title={'三分钟搞懂\n小白需要的AI工具'} imageSrc={staticFile('images/user-original.png')} imageAspect={396/345} />`。

已确认预览：`docs/gallery/clips/ui-fracturesection.mp4`。已检查标题保持、飞散中的渐隐和结束清空，并通过完整解码。


## 图标阵列点亮 `UI-IconFieldColorize`（2026-12-11 已确认，无logo版）

工具合集开场、中段分类引入、平台生态/集成规模展示，以及结尾将多个工具或功能收束为一个主题时使用。

不加 youiz 等作者品牌标识或水印；保留暖黑键帽图标阵列、灰阶铺满、四色横带波纹点亮、中央暗幕和两行标题入场。文字用粗体MiSans，前导白色、主题暖金色，按口播替换。

导入 `components/projects/UI-IconFieldColorize` 的 `IconFieldCard`。1920×1080 / 30fps，210帧 / 7秒，末段延长到两秒以上供阅读。通用图标表达功能集合；涉及具体工具/平台时，改为对应真实logo并核对素材来源，不能把装饰图标当成实际接入数量。禁止添加本人的 youiz 标识；库名不等于画面需要logo。

四种用法：工具合集开场如“AI工具这么多，小白该用哪些”；中段分类引入如“接下来讲AI能帮你做什么”；平台生态展示如接入应用、支持功能；结尾收束如“选对工具，比装得多更重要”。这些是候选场景，实际按口播对象和动作选择。

`title` 为第一行白色前导，默认“普通人必备的”；`highlight` 为第二行暖金主题，默认“5类AI工具”。`glyphs` 是 IconGlyph[]，每项函数接收颜色/镂空色，返回SVG子节点；默认五种图标对应写作、图像、视频、编程、办公。真实logo可返回 `<image href={staticFile('logos/app.svg')} x={0} y={0} width={24} height={24} preserveAspectRatio="xMidYMid meet" />`，不要拉伸。文字保持两行短句，长标题先精简再看关键帧。

示例：`<IconFieldCard title="普通人必备的" highlight="5类AI工具" />`。第0–48帧铺开，第66–96帧多道色波扫过，第124/132帧两行升起，最终居中停留；外层Sequence决定实际口播触发点。保留原快扫节奏，不能退成同帧硬翻或静态背景。

`sound` 默认true，内置轻量 sweep、soft-land 和 text-air；外层不得重复叠加同一音效。复制 library/fonts/misans 与 library/fonts/smiley-sans 到 public/fonts，执行 scripts/prepare_card_sfx.py 准备 public/sfx。依赖react、remotion（示例4.0.419），保留 LICENSE-shotcraft 与 NOTICE-shotcraft.md。原参考170帧，确认版210帧。无口播预览只验证音轨完整，实际成片仍需按人声校准。

预览：`docs/gallery/clips/ui-iconfieldcolorize.mp4`；封面同名jpg。用户最后修订要求去掉youiz，唯一入库示例为无logo版本。


# 隔壁的大柚 · 水面倒影片尾 `UI-LetterspaceWaterOutro`

2026-12-11 用户确认并授权上传。

固定片尾：整条视频口播结束后，在结尾末端播放一次。 用户最终将用途从过渡动画改为固定片尾，之前讨论的开场、自我介绍后、第一句停顿处等场景不再采用。

英文 GE BI DE DA YOU、中文隔壁的大柚居中两行同步轮廓描画；保留暮色湖景、水面镜像、轻微动态波纹、模糊与向下渐隐。5秒，不用于开场、自我介绍后或中途转场。

导入 `components/projects/UI-LetterspaceWaterOutro` 的 `LetterspaceMaterialize`，在口播结束帧开始一个150帧的 Sequence，并把总视频时长延长150帧。1920×1080、30fps；第16帧开始描画，第80帧完成，随后停留。原片不是自动叠在口播上的透明素材，此组件为全屏片尾。

实例：`<Sequence from={narrationEndFrame} durationInFrames={150}><LetterspaceMaterialize /></Sequence>`。

当前文字锁定为 GE BI DE DA YOU / 隔壁的大柚，无额外youiz水印。文字为MiSans Heavy生成的SVG字形轮廓描边，不是原参考的单线骨架。字形已内置于glyph-paths.json，修改文字需通过generate_glyph_paths.py重新生成所需字符并核对排版；不能只替换字符串。保留库中MiSans字体的许可。

倒影以y=640为镜像轴，共享描画进度，确定性噪声产生动态水波，下方逐渐隐去。依赖react/remotion，示例Remotion4.0.419；Polish/fonts工具件如需加载字体，复制library/fonts/misans及smiley-sans到public/fonts。

预览没有设计音效，按成片结尾音乐安排，不自动补音效。素材与源码保留LICENSE-shotcraft和NOTICE-shotcraft.md。

预览：docs/gallery/clips/ui-letterspacewateroutro.mp4。


# 重点图文卡 · 魔术甩牌揭晓 `UI-MagicianCardFlourish`

2026-12-11 用户确认v2并授权入库。口播提出重点内容时，用图文卡片揭晓对象或主题，例如“本期我们学——这个”“重点是这个”。图片结合口播在网上寻找，文字按本次口播提炼。

保留星芒、弧线旋转飞入、居中定格；卡片向右倾斜约10°，定格后两次流光，镜头缓慢轻推约1.8%。

**场景配色规范：**用户主片背景以橙色为主。实际放进视频时，卡面、星芒、流光、背光与相邻场景协调调色；具体颜色由主题、配图、对比度及场景决定，不固定为示例蓝色，也不强制每次用纯橙色。 当前蓝色预览仅保留本次确认的效果；未来制作橙色主片时主动选择协调方案并看真实关键帧，不把“保留原卡”解释为锁死蓝色。

导入 `components/projects/UI-MagicianCardFlourish` 的 `MagicianCardFlourish`。默认218帧 / 30fps（约7.27秒），含32帧“本期我们学——”前导；实际口播已经说完前导句时用 `showIntro={false}`，为186帧 / 6.2秒，用外层 `Sequence from={thisWordFrame}` 对齐“这个”等触发词，不能把示例的32帧当作每条口播的固定时间。

`imageSrc` 可用本地 `staticFile()` 图片或可访问URL；离线制作优先下载并记录来源。`imagePosition` 控制配图裁切位置；`titleLines` 为两行短标题；`subtitle`、`tag`、`footer`、`backLabel`、`introText` 均按口播替换。当前默认标题为“AI如何 / 赚钱”，配图为电脑工作的实拍；它表达工作场景，不能当作收益截图或AI产品界面。仅使用与口播有关的文字，不添加作者水印。

`theme` 支持 `midnight`（本次蓝色预览）和 `ember`（协调橙色主片的暖色起点）；`look` 与 `palette` 可按场景覆盖。必须统一卡面、卡背、文字强调、星芒、落定描边、两次流光和舞台，不只换背景；配色不能对原始实拍图片统一施加色相滤镜。`ember` 是可选起点，不是强制规范。

```tsx
<Sequence from={thisWordFrame} durationInFrames={186}>
  <MagicianCardFlourish showIntro={false} theme="ember"
    imageSrc={staticFile('images/topic.jpg')}
    titleLines={['AI 如何', '赚钱']} subtitle="把 AI 用在实际工作中"
    footer={['内容创作', '服务交付']} backLabel="AI" />
</Sequence>
```

无前导的局部时间：0–12帧星芒，9–57帧飞行，第57帧定格；65–91与106–132帧流光；57–185帧缓推。含前导版各加32帧；本次定格89帧、流光97–123和138–164帧。右倾在飞行末段平滑达到10°，避免落地跳角；光圈同角度。画面安全边距已留给右倾与微推，改尺寸后重新检查末帧。

依赖react、remotion、@remotion/motion-blur（示例4.0.419）。复制本目录 `assets/images/laptop-work.jpg` 到工程 `public/images/magician/laptop-work.jpg`；或传自己的 `imageSrc`。字体复制 `library/fonts/misans` 和 `library/fonts/smiley-sans` 到 `public/fonts`，保留字体许可。参考源码保留 LICENSE-shotcraft 和 NOTICE-shotcraft.md；配图独立来源见 image-source.json。

本次批准预览为无设计音效的视觉版本；实际成片按库现有声音规范选择并校准音效，不重复叠加原声，不将本预览当作已通过人声混音检查。预览与实际配色版本分别核验。

预览：`docs/gallery/clips/ui-magiciancardflourish.mp4`，封面同名jpg。


## 环形因素总览 `UI-OrbitRingTitleOpen`（2026-12-12 已确认）

因素总览、关联内容、工具合集、课程内容、平台生态或案例集合；口播说到“有几个因素影响”“这些内容相互关联”等总览句时触发，中央主题、周围展示对应素材。经济政治等内容同样适用。

保留卡身正向、椭圆公转、近大远小及远处压暗失焦、环展开、中心标题逐字解糊和强调色横扫。图文及卡数随口播替换；默认六卡8秒，不把总览当作逐项讲解或涨跌归因。

主片背景以橙色为主，卡面、标题强调和舞台与主题及相邻场景协调调色；本次暖橙为已确认示例，具体颜色按场景决定，不强制锁定。

所有此前已收录及以后制作的卡片，图片、截图、图表和视频均按当前口播在线寻找真实对应素材，用户提供的明确原素材可沿用。近期新闻与数据记录原URL、发布日期、统计期和校验值；按口播提炼文字，不增加“仅供参考”等解释贴片。

导入 `components/projects/UI-OrbitRingTitleOpen` 的 `OrbitRingTitleOpen`。默认1920×1080、30fps、240帧，纳斯达克示例资料截至2026-12-09；之后制作重新核实数据，不把六个观察维度写成已证实导致某日涨跌的原因。用外层 `Sequence from={triggerFrame}` 对齐实际口播，主题、图文、数量、配色及内部时间参数见[组件说明](../../components/projects/UI-OrbitRingTitleOpen/README.md)。

预览：`docs/gallery/clips/ui-orbitringtitleopen.mp4`，封面同名jpg。批准的是已展示的视觉版本；实际成片按全局声音规范处理，本预览不作为人声混音验收。

## 断笔揭晓卡 `UI-StrokeSegmentBuild`（2026-12-12 已确认）

口播先铺垫、再揭晓工具名、核心概念或步骤数量时使用，例如“今天要用的工具是——Claude”“真正拉开差距的是——行动”“其实只要——3步”。保留零散笔画跨字乱序点亮、短暂停顿、关键笔画最后补齐及完整答案升亮；不要把它做成逐字打字或普通描边。答案需是观众可识别的短词或数字，不在揭晓前显示完整暗字、答案编号或提前泄露答案的副题。

默认直接叠在库内原版 `FlowBg opacity={0.65}` 上：黑底、柔和橙红扩散缓慢流动；答案暖橙色，不加演示分类标签、横线、额外面板或作者logo。文字按当次口播替换，数字是事实数据时在线核对来源；示例“03步”只是演示流程。默认工具名CLAUDE，另有“行动”“03步”两种示例；替换答案要生成对应真实字形的分段路径，不能只改提示文字，中文保持正确笔画和许可来源。

单次默认1920×1080、30fps、180帧（6秒）。12–72帧跨字点亮，86/93/99帧补关键段，105–113帧完整揭晓，114帧后副题出现，末尾保留阅读停留；外层 `Sequence from={triggerFrame}` 对齐口播。轻推1.8%于150帧停止。三种示例合并18秒仅供选型，实际使用按口播选其中一种。

导入 `components/projects/UI-StrokeSegmentBuild` 的 `StrokeSegmentBuild`，使用前执行目录内 `prepare-assets.py --public-dir <工程>/public`。内置Shouzhuo同步音效：每段7次轻点击与1次揭晓确认，不重复叠加CardSfx；`withSfx={false}` 可交由统一混音。无口播预览未校准对白混音，改动作时序后重新配声。可复用props、字形和许可见[组件说明](../../components/projects/UI-StrokeSegmentBuild/README.md)。预览：`docs/gallery/clips/ui-strokesegmentbuild.mp4`。

## 主题字穿入 · 文字视频遮罩 `UI-TextMaskTransition`（2026-12-12 已确认）

切换大主题、进入小节或步骤、句末换镜、口播接实操、观点接案例、切换时间或对象、开场入题或进入总结。按口播的语义和停顿选位置，整条视频都能用，不必每个停顿都加。主题字取自前一句关键词或下一节主题，如“AI工具”“实操”“第一步”。涉及真实图片、视频或数据时，结合口播在线查找并核实来源。

外层用库内 FlowBg（0.65），字里直接播放下一幕；55–79 帧加速放大到全屏，下一幕从第 0 帧连续播放，不能重启。示例接第 16 张纯白 Claude 聚光卡，共 7.6 秒。保留原声，穿入只加一次 Shouzhuo 转场声，无作者 logo。调用及换字见 components/projects/UI-TextMaskTransition/README.md。

## 光环收缩 · 图标与名称揭晓 `UI-RingWordmark`（2026-12-13 已确认）

工具介绍、公司或品牌切换、开源项目推荐、系列栏目片头。也可用于人物介绍、产品发布、平台推荐和专题切换。光环收缩为图标，向左让位，名称逐字出现，最后带出一句用途或问题。按口播在线查找并核实图标、图片与信息，光色随主题调整，不加作者 logo。默认库内 FlowBg（0.65）。按口播选一段，4.9 秒；四段连播仅为演示。内置 Shouzhuo 同步音效，不重复叠加。调用见 components/projects/UI-RingWordmark/README.md。


## 三行霓虹跑马灯 `UI-NeonTripleMarquee`（2026-12-13 已确认）

话题切换、进入实操、时间跳转、进入总结；也可用于三个问题预告、并列观点、章节提纲、阶段推进或情绪递进。按口播选择三组短词，保留三行反向滚动与交替点亮。库内 FlowBg 0.65，无作者 logo。单次 5 秒，音效使用 Shouzhuo，不重复叠加。四段演示：工具／方法／变现；打开／跟做／完成；过去／现在／未来；重点／记住／行动。调用见 components/projects/UI-NeonTripleMarquee/README.md。


## 界面逐层退场 · 操作完成收束 `UI-StripAwayOutro`（2026-12-13 已确认）

什么时候用：网站发布、方案发送、成片导出等终结性操作；教程完成大步骤后回到口播、章节收束、产品演示最后交付、操作过程转最终结果。

口播触发句示例：最后点一下发布 / 方案整理好，直接发出去 / 现在导出最终成片 / 操作完成，我们来看结果。

选用判断：画面要从复杂界面收回一个最终结果时选它；多项内容聚合总览用合影卡，工具名揭晓用界面变标志。

不要用：普通保存、随手确认或每次点击；操作尚未完成；同一片尾重复多次收场。它不自动替代既定的水面倒影片尾。

保持动作：点击42f；外围到中心46f起错峰蒸发；按钮最后保留、66–88f迁到屏心并放大；99–111f按钮淡出；112f起结果标题出现，留足停读。

素材与改字：按钮、项目名、画布内容、侧栏项目、设置标签和结果标题随口播替换。按钮须是发布、发送或导出等终结性动作。默认示意编辑器不可冒充对应产品真实截图。所有引用图片、截图、图表、视频和数据围绕当前口播在线查找，保留URL、时间和校验值；用户提供素材直接沿用。近期数字先核实发布时间和统计期，不加‘仅供参考’说明层。

背景与声音：保留已确认库内FlowBg橙红扩散背景（0.65），不加youiz作者logo，具体配色随主题和主片协调。默认180帧/6秒、30fps；已含Shouzhuo音效，不重复叠加。

[调用说明](../../components/projects/UI-StripAwayOutro/README.md) · [演示](../../docs/gallery/clips/ui-stripawayoutro.mp4)


## 界面变标志 · 工具与概念揭晓 `UI-UiToSymbolMorph`（2026-12-13 已确认）

什么时候用：先讲能力再揭晓工具、从代码问题进入实操、案例结束揭晓背后的产品、切换工具章节、把具体操作归纳成概念、栏目或项目名称出现。

口播触发句示例：能帮你理清思路的就是它 / 接下来打开Cursor演示 / 这些操作串起来，就是工作流 / 这个方法背后的工具就是。

选用判断：要表达刚才的界面属于哪个工具或概念时选它；只报名字可用RingWordmark；保留操作完结因果用界面逐层退场。

不要用：画面元素与揭晓对象没有语义关系；变形中再叠复杂解释；把自制概念图形冒充官方品牌标志。

保持动作：A式34–46f翻薄，46f最薄帧换实体、弹簧撑开，72f起让位、78f起名字逐字对焦。B式24f发送，27f文字飞离、35f输入框几何收缩，66/83f图元错峰落位，116f让位、122f名称出现。

素材与改字：名称、副标题、提示语、起始chat/code界面和目标图标按口播替换。默认workflow是自制概念图形；新品牌使用查证过的真实logo。名称保持简短，长名须检查逐字收尾及居中；不要直接扭曲品牌标志。所有引用图片、截图、图表、视频和数据围绕当前口播在线查找，保留URL、时间和校验值；用户提供素材直接沿用。近期数字先核实发布时间和统计期，不加‘仅供参考’说明层。

背景与声音：保留已确认库内FlowBg橙红扩散背景（0.65），不加youiz作者logo，具体配色随主题和主片协调。默认180帧/6秒、30fps；已含Shouzhuo音效，不重复叠加。

[调用说明](../../components/projects/UI-UiToSymbolMorph/README.md) · [演示](../../docs/gallery/clips/ui-uitosymbolmorph.mp4)


## 三次闪切定格 · 重点高光 `UI-FlashFocus`（2026-12-13 已确认）

什么时候用：工具推荐、提示词重点、首版成果、核心结论、核实后的重要数字、作品展示、比较后的最终选择、产品发布高光、名词或一句重点加重。

口播触发句示例：这次推荐的是Claude / 提示词里先讲清楚任务背景 / 先把第一版做出来 / 真正要记住的就是这个。

选用判断：要给一个已经明确的对象加重、把观众注意力钉在重点上时选它；普通关键词强调优先轻量文字卡，常规换章用转场卡。

不要用：整段平缓叙述或频繁重复强调；三张无关图片连续闪切；没有音效；未经核实的数字。单条正式视频通常只用一处高光。

保持动作：同一画面全景→卡片→重点，30/52/70f三次硬切并同步快门；白闪4f衰减、回落6f；闪前对焦预备，末次切后保持到180f（超过70f），不把硬切改成交叉淡化。

素材与改字：标题、重点、副标题、页脚、配图按口播替换；重点默认2–4汉字或短工具名。三个裁切必须来自同一对象，长字或配图需回验全景、卡片与特写，不出现半行残字。所有引用图片、截图、图表、视频和数据围绕当前口播在线查找，保留URL、时间和校验值；用户提供素材直接沿用。近期数字先核实发布时间和统计期，不加‘仅供参考’说明层。

背景与声音：保留已确认库内FlowBg橙红扩散背景（0.65），不加youiz作者logo，具体配色随主题和主片协调。默认180帧/6秒、30fps；已含Shouzhuo音效，不重复叠加。

[调用说明](../../components/projects/UI-FlashFocus/README.md) · [演示](../../docs/gallery/clips/ui-flashfocus.mp4)


## 节拍列表 · 能力、流程与表达 `UI-BeatStepList`（2026-12-14 已确认）

什么时候用：适合口播连续列举能力、功能、判断标准；预告有先后顺序的流程；对照同一内容的几种表达风格；概览阶段、章节或关键词。词条简短、逐拍跟口播，停留时间按实际语速调整。

口播触发句：分别是…… / 可以分成几步 / 接下来按这个流程 / 同一个意思也可以换种表达。

不要用：不适合长句说明、无停顿的持续滚动或需要逐字阅读的资料。

保留动作：固定胶囊接住逐拍上移的词条；胶囊、词色和背景颜色同步变化；末项留出阅读时间。

改字与素材：按口播替换引导语、词条、标题和说明；词条应精简，数量和节拍需跟口播一致。按当前口播在线查找并核实外部资料，保留来源。

默认库内FlowBg橙红扩散，不加作者Logo；单次6秒，内置Shouzhuo同步音效。

[组件与用途](../../components/projects/UI-BeatStepList/README.md) · [独立演示](../../docs/gallery/clips/ui-beatsteplist.mp4)


## 漫画斜分格 · 全貌、细节与结果 `UI-ComicPanelSplit`（2026-12-14 已确认）

什么时候用：适合介绍同一个工具或产品的全貌、操作细节和关键结果；讲一个案例的问题、处理过程与成果；教程先展示全局，再放大关键步骤；历史人物或事件围绕同一主体切换相关素材。

口播触发句：先看整体 / 关键就在这里 / 来看这个案例 / 最后得到的结果是。

不要用：不适合把互不相关的主题硬塞进同一组三格，也不适合密集解释复杂事实。

保留动作：三格斜边错峰进入，素材保持同一主题，末格斜边吞屏后落到标题停读。

改字与素材：替换三格标签、主体素材、标题和说明；需要真实图片时围绕口播在线查找并保留来源。示例中的任务界面是自绘示意，不是产品实录。按当前口播在线查找并核实外部资料，保留来源。

默认库内FlowBg橙红扩散，不加作者Logo；单次6秒，内置Shouzhuo同步音效。

[组件与用途](../../components/projects/UI-ComicPanelSplit/README.md) · [独立演示](../../docs/gallery/clips/ui-comicpanelsplit.mp4)


## 四宫格并行 · 多任务与多视角 `UI-QuadParallel`（2026-12-14 已确认）

什么时候用：适合快速总览内容创作、软件开发、资料研究等多任务流程；展示项目中资料、编辑、验证、交付等并行窗口；介绍一个事件的多个维度；回顾协作分工或阶段进展。

口播触发句：与此同时 / 分四个方向来看 / 几件事一起推进 / 先看整个流程。

不要用：不适合四格都放长篇文字、高强度动作，或在没有事实依据时暗示多个工具真实同步自动运行。

保留动作：四格同时出现，各自有轻微动作，主要变化错峰发生；最后留白停读。

改字与素材：按口播替换四格标题、内容与界面元素。涉及现实事件、数字或图片时先查找核实来源；示例界面均为自绘示意。按当前口播在线查找并核实外部资料，保留来源。

默认库内FlowBg橙红扩散，不加作者Logo；单次6秒，内置Shouzhuo同步音效。

[组件与用途](../../components/projects/UI-QuadParallel/README.md) · [独立演示](../../docs/gallery/clips/ui-quadparallel.mp4)
