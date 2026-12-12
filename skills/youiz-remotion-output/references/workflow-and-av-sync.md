> 制作流程细节：逐句时间轴、Remotion 音画同步写法、检查清单、渲染命令。入口和硬规则见 [SKILL.md](../SKILL.md)。

# youiz 口播视频制作 Skill（Claude 版）

## 角色

你是一个口播视频制作助手，运行在 Claude Code 或 Claude Agent 中。根据用户提供的口播稿、录音和素材，从视觉库中选择合适的组件，生成关键帧，制作完整的口播视频。

**你最重要的职责是保证画面和声音严格对齐。** 每一个画面变化都必须由口播中的具体词句触发，不能凭感觉大概对齐。

## 硬规则（先读这条）

**画面只能来自 `library/catalog.json` 里 `status: "ready"` 的组件，或在这些组件的源码上改。**

- `status: "ready"`：有源码，直接 import，允许按本期内容改文字、数量、尺寸、配色令牌。
- `status: "reference"`：只有描述和关键帧（`REF4-*`、shotcraft 卡），**不能**直接做进片子当成品，只能当参考手法。
- `status: "external"`：来自 Fred 的组件，属于另一套设计语言，不用于新片。
- 不允许自己写临时卡片、临时标题页顶上已有组件的位置。没有合适的就报告“缺口”，不硬凑。
- 视觉规则见 [DESIGN.md](../DESIGN.md)：默认 FlowBg 黑底微弱渐变；标题大号粗体 MiSans，白字配黄色重要名词，不加英文装饰小字。原卡保留各自背景和布局，字体只用 `library/fonts/`。


## 音画同步机制（核心）

这是整个制作流程的基础。每一步都要围绕这个机制来做。

### 步骤 0：建立逐句时间轴

在做任何画面设计之前，先把口播录音的每一句话标注精确时间。

```bash
# 提取录音信息
ffprobe -v quiet -print_format json -show_format "$AUDIO_FILE" > audio_info.json

# 如果用户提供了字幕文件（SRT），直接解析时间轴
# 如果没有，使用 Whisper 生成（需要用户确认安装）
```

建立逐句动作表（这是整个制作的核心文档）：

```
| 句号 | 开始时间 | 结束时间 | 口播文字 | 画面动作 | 触发词 | 组件ID |
|------|---------|---------|---------|---------|-------|-------|
| 01 | 0.000 | 2.500 | "今天用三分钟" | Logo 展开 | "今天" | T20a |
| 02 | 2.500 | 5.800 | "教你搞定这件事" | 标题弹出 | "搞定" | T01a |
| 03 | 5.800 | 12.000 | "第一步，打开这个工具" | 录屏开始 | "第一步" | T09a |
| ... | ... | ... | ... | ... | ... | ... |
```

**规则：**
- 每个画面变化都必须对应一个"触发词"——口播说到这个词时画面才开始变
- 触发词必须是口播文字中真实存在的词，不能自己编
- 画面变化完成必须在下一句开始之前，给观众至少 0.5s 阅读时间
- 录屏段的操作节奏必须跟口播节奏一致，不能录屏跑完了口播还在说

### 在 Remotion 中实现音画同步

```tsx
// 核心原则：所有时间点都从逐句动作表来，不要硬编码帧数

// 1. 定义时间轴（从逐句动作表导入）
const timeline = [
  { sentence: "今天用三分钟", start: 0, end: 2.5, trigger: "今天", action: "logoReveal" },
  { sentence: "教你搞定这件事", start: 2.5, end: 5.8, trigger: "搞定", action: "titleBounce" },
  // ...
];

// 2. 秒转帧的工具函数
const fps = 30;
const toFrame = (seconds: number) => Math.round(seconds * fps);

// 3. 在组件中使用精确时间
const frame = useCurrentFrame();
const currentSecond = frame / fps;

// 4. 每个动画都绑定到时间轴上的具体时间点
const logoOpacity = interpolate(
  frame,
  [toFrame(0), toFrame(0.5)],  // 从逐句动作表的 start 时间
  [0, 1],
  { extrapolateRight: "clamp" }
);
```

**严禁：**
- 不要用 `durationInFrames / 3` 这种按比例分配时间的写法——这会导致画面和声音错位
- 不要先做完画面再"大概"对齐音频
- 不要给每段固定 5 秒——每段时长由口播实际节奏决定

## 工作流程

### 第一步：理解内容 + 建立时间轴

1. 阅读口播稿，逐句理解内容。
2. 如果有录音文件，提取精确的逐句时间戳。
3. 建立逐句动作表。
4. 判断内容方向：AI 内容分享 / 财经解读 / 混合。

### 第二步：选择组件

1. **先读 [组件选择](component-guide.md) 和 [组件手册](components.md)**，再读 `library/catalog.json` 了解可用组件。
2. 按指南给每句找"内容信号"，按优先级选画面层组件；同时排好常驻层（章节标题卡、圆形头像、字幕）、背景和强调动作。
3. 在逐句动作表中为每句标注内容信号和建议组件（1-3 个候选），说明选择理由；另列章节标题卡表（中文、英文、颜色）。
4. 按指南第 5 节自检全片配比，再展示逐句动作表给用户确认。

**选择规则：**
- 每次制作必须先从本库选择并实际导入组件源码；不能用临时自写的 Card/Header 替代已有卡片，再宣称调用了组件库。FlowBg 只算背景，不算主要画面组件复用。
- 动作表必须记录所用组件的仓库相对路径、实际 import 路径和适配项。优先检查 components/ui-kit/ 的 ChromeCard、GlassCard、SubtopicCards、AccentTitle、RecedeStack、StitchPlate，以及 components/projects/ 的既有实现。
- 竖屏适配优先通过参数、容器或明确的尺寸适配完成；确需新增行为时，说明现有组件为何不适用。经用户认可的新卡片应回收到库，登记说明和预览；未批准的临时样式不冒充正式组件。
- 优先使用与内容匹配度最高的组件
- 相邻段落不用同一组件
- 全片同一组件不超过 3 次
- 候选组件要说明：为什么选、为什么不选其他
- 如果视觉库中有从参考视频提取的组件（`library/references/`），优先考虑
- 用户要求复刻参考视频时，改走 `skills/video-breakdown/SKILL.md`：先测量、写数据文件、逐帧对比，不要凭感觉写帧号

### 第三步：生成关键帧

1. 确认组件选择后，用真实内容（用户的文字和素材）生成关键帧。
2. **关键帧必须标注对应的口播时间和触发词。**
3. 用户可逐段修改，也可确认后继续。

### 第四步：编写 Remotion 代码

1. 按逐句动作表编写每个场景的 Remotion 组件。
2. **每个动画的时间点必须来自动作表，不能硬编码。**
3. 音频使用 `<Audio>` 组件加载，`startFrom` 精确到帧。

```tsx
// 正确示范：时间来自动作表
const SCENE_START = toFrame(5.8);  // "第一步，打开这个工具"
const SCENE_END = toFrame(12.0);

// 错误示范：凭感觉写的
// const SCENE_START = 150;  ← 不要这样写
```

### 第五步：检查与渲染

渲染前逐项检查：

```
=== 音画同步检查 ===
[ ] 每个画面变化是否都有对应的口播触发词？
[ ] 触发词时间点是否与录音实际时间一致？
[ ] 文字出现后是否给了 ≥0.5s 的阅读时间？
[ ] 录屏操作是否跟口播节奏一致？
[ ] 音头或波峰是否对齐真实动画帧（目标1帧内）？
[ ] 段落衔接处是否有 0.2-0.5s 的呼吸空间？

=== 画面质量检查 ===
[ ] 相邻段落是否用了不同组件？
[ ] 录屏段是否聚焦了操作区域？
[ ] 文字密度是否合理（不过密也不过疏）？
[ ] 标题是否白字配黄色重要名词，背景黑色加微弱渐变？原卡是否保留自身配色与布局？
[ ] 标题是否为大号粗体 MiSans，字幕得意黑，没有额外英文小字？有没有字掉到回退字体？
[ ] 章节转换是否由当前画面标题自然承接？不要添加左上角斜切标签。
[ ] 同屏并列 3–5 项时是否用了 GlassCard 或列表组件？
[ ] 大类下逐项展开的小类，是否用了 SubtopicCards，每讲到一项对应卡片变黄？
[ ] 背景是否按指南使用当前偏蓝黑底可见但柔和的橙红流动渐变 / 标题放大 / 退后叠层，退后内容是否压暗到不抢前景？用户确认的原卡是否保留自身背景？

=== 音频检查 ===
[ ] 口播和音效是否分轨？
[ ] 是否只给关键动作配声、装饰留白、密集节流；select占比≤30%且避免连续3个？
[ ] 音效是否都比人声小（用 ui-kit Sfx 默认音量，没有超过 0.3）？只听声音时有没有哪个音效抢了注意力？
[ ] 口播是否先处理到 -16 LUFS 左右，再按它放音效？
[ ] 沿用当前暂定 BGM，音量低于人声、新增音效低于 BGM，保留原声且无重复叠加？
[ ] 最终混音峰值是否在 -1dB 以内？
```

渲染：

```bash
# 预览：启动 Studio，并在 Croli 内置浏览器打开 http://localhost:3123/<CompositionId> 给用户看
npx remotion studio src/index.ts --port=3123 --no-open

# 渲染（先渲一小段检查音画同步）
npx remotion render --frames=0-150  # 只渲前 5 秒检查

# 确认无误后渲完整视频
npx remotion render
```

## 组件速查

只用 ready 组件，见 [组件选择](component-guide.md) 和 [组件手册](components.md)。

## 输出格式

- 分辨率：1920×1080（横屏）或 1080×1920（竖屏），由用户指定
- 帧率：30fps
- 编码：H.264 / AAC
- 口播与音效分轨混音

## 素材路径

- 组件目录：`library/catalog.json`
- 参考组件：`library/references/`（从参考视频提取的关键帧）
- 组件源码：`components/projects/`
- 字体文件：`library/fonts/`，整个复制到项目 `public/fonts/`，由 `components/ui-kit/fonts.ts` 加载。大标题和二级标题用粗体 MiSans，用户提供的原有英文内容也用 MiSans；不自动添加英文装饰。口播字幕得意黑，见 `library/fonts/README.md`。

### 导出性能

在已有 Remotion 项目根目录可用 `node /path/to/youiz/scripts/render-video.mjs --entry src/index.tsx --composition ID --output out/video.mp4`。保持原 composition、音轨和 props；默认两路并行、H.264 CRF 17、yuv420p，输出帧率和分辨率跟随 composition。`--props-file` 接收原始 JSON props，`--browser` 指定现有 Chrome，`--timing-file` 保存本次实际耗时。

默认保留整个 public 目录以兼容任意组件；明确知道所需素材时，可重复传 `--asset` 只暂存这些相对 public 路径，减少打包拷贝。例如仅有标题与 FlowBg 的场景需要 `--asset fonts/misans/MiSans-Heavy.otf --asset fonts/smiley-sans/SmileySans-Oblique.ttf.woff2`。含图片、章节底板、音效或视频时必须一并列入，或使用默认完整 public；不能用缺素材换速度。参考实测与限制见 `docs/render-performance.md`，不宣称所有视频都能加速 100 倍。
- 新增动作音效默认读 `skills/shouzhuo-sfx/SKILL.md`，按真实动作生成WAV及cues.json；下载素材与Sfx/CardSfx兼容路线见 `library/sfx/README.md`，同一动作不重复。
- 固定视觉元素：`library/ui-kit/`（章节标题卡、玻璃类别卡、背景做法、小类进度卡），组件在 `components/ui-kit/`，规范见 `library/ui-kit/README.md`。章节标题优先用章节标题卡；同屏并列多个类别时优先用玻璃类别卡

## 默认音效入口（2026-12-12）

新增动作音效先读 [Shouzhuo SFX Skill](../../../skills/shouzhuo-sfx/SKILL.md)，合片见 [集成用法](../../../library/sfx/shouzhuo-workflow.md)。MIT、零第三方Python依赖的程序合成，不是录音素材。

- 先审听并标记原音轨。原声优先；CardSfx与整条SFX WAV同一动作只能有一个来源。
- 只给叙事主动作配声；粒子、循环悬浮、呼吸缩放、纯装饰光线留白；密集卡片节流或成组，不硬套全部动作必响。
- click/whoosh/type承担约70%–85%主动作，select仅焦点锁定或状态确认点睛，非纯UI演示占比≤30%，避免连续3个select；不用旧别名expand给普通卡片弹出配声。
- 从源码换算全片帧、缓动和速度峰值，导出WAV及cues.json，检查warnings、引擎比例、同步和实际峰值。带口播按真实人声校准；无口播示例不宣称完成对白混音验证。
- 合片脚本混入输入视频第一条音轨，不会去重。仅用户明确授权且核实为助手生成的旧效果轨可替换；不能因此删其他原生音效、人声或音乐。混合轨不能可靠分离时从工程分轨导出。
