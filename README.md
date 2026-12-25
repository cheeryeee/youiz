# 柚子 youiz

### 用 AI Agent，把口播稿变成动态视频。

视频制作 Skill · 可检索视觉库 · 关键帧与音频审看

[快速开始](#快速开始) · [使用 Skill](#使用-skill) · [English](README.en.md)

---

柚子 youiz 是一套面向 AI 口播视频的制作工作流与素材库。覆盖日常 AI 内容分享和财经解读两大方向，组件通用、风格统一，同一套素材可以在不同主题间复用。

把稿件、录音和素材交给 Agent，让它逐句选择画面、适配组件、生成关键帧，再完成动画、声音与视频输出。

## 制作入口

| 分区 | 解决的问题 | 示例 |
|---|---|---|
| [视觉组件](https://cheeryeee.github.io/youiz/gallery/) | 画面里放什么 | 人物圆窗、证据卡、对比图 |
| [MotionLab 动效](https://cheeryeee.github.io/youiz/motion-lab/) | 元素和镜头怎么动 | 入场、运镜、转场；[源码](docs/motion-lab/) |
| [整片规范](styles/xingxingren/STYLE.md) | 全片怎样组织和验收 | 星星人风格、[执行指令](styles/xingxingren/AGENTS.md)、[审片表](styles/xingxingren/REVIEW.md) |

例如：选证据卡作为组件，搭配推进动效，再按整片规范核对来源和停留时间。组件与动效分别维护，不重复计数。旧仓库保留，此处为独立副本。

## 能做什么

- **按内容选画面**：根据每句口播，在文字强调、流程步骤、数据对比、录屏演示和作品展示中选择合适的表达。
- **改成你的内容**：结合组件源码，替换文字与素材，调整布局、动作和口播节奏。
- **先看关键帧，再做视频**：用真实内容确认画面，支持随音频查看关键帧、逐段记录修改意见。
- **完成视频输出**：通过 Remotion 合成画面，检查动态、声音和段落衔接后导出视频。
- **处理录音与字幕**：可选用音频字幕粗剪 Skill，整理录音、纠正字幕并检查剪切位置。

## 内容方向

| 方向 | 适用场景 | 示例 |
|------|---------|------|
| AI 内容分享 | 工具测评、教程讲解、产品介绍、技巧分享 | "这个 AI 工具帮你 10 分钟做完一周的活" |
| 财经解读 | 行业分析、数据解读、趋势预测、概念科普 | "三张图看懂这个月的市场变化" |

两个方向共用同一套组件库，文字强调、数据图表、步骤流程等组件天然通用。

## 画面预览

[**打开创作素材库**](https://cheeryeee.github.io/youiz/resources/)：组件动态预览、145 首分段配乐试听、29 条已选音效、3 种音乐转场和最新使用规范。支持场景、调性筛选与素材编号复制。

[最新规范与 1080p 动态检查页](https://cheeryeee.github.io/youiz/gallery/production-standards.html) · [制作规范源码](skills/youiz-remotion-output/references/production-standards.md)

顶部标题默认 TopTitle：英文小字在上、中文居中在下、两侧金色装饰，中文约 62px（1080p），重点黄色、其余白色。背景使用黑底可见但柔和的 FlowBg 流动橙红渐变。真实图片用 MediaFrame：等比贴边圆角、弹性入场、当前项金色生长描边，其余灰边。旧通用背景已移除。原卡保留各自确认的背景、布局和动画，按口播触发词出场。每个都有源码和演示视频（`docs/gallery/clips/`）。

| 组件 | 观众看到的变化 | 口播在讲 |
|------|---------------|---------|
| `CameraFlight` 镜头飞行 | 相机在空间里飞到每一步，最后拉远看全貌 | 第一步、然后、最后 |
| `SubtopicCards` 小类进度卡 | 一排红卡，讲到哪项哪张变黄 | 一个大类下的几个小类 |
| `GlassCard` 玻璃类别卡 | 3–5 张彩色卡依次弹出 | 并列列举几个同类 |
| `ChromeCard` 深色科技卡 | 几张卡并列，正在讲的那张变金 | 带图标、序号、英文名的几项 |
| `RankBars` 排行榜 | 条形按比例生长，数值滚到终值 | 谁比谁多、排名 |
| `StitchPlate` 缝线底板 | 一句话托在深色板上 | 金句、定义、结论、抛问题 |
| `AccentTitle` 大标题 | 大号粗体 MiSans，白字配黄色重要名词，无英文装饰小字 | 开场、章节大字 |
| `BackdropTitle` / `RecedeStack` | 标题垫底 / 上一句退后 | 连续讲同一主题 / 承接上一句 |
| `FlowBg` / `Subtitle` / `Sfx` | 背景 / 字幕 / 音效 | 每期都用 |

## 怎么制作一条视频

**教程类视频最新要求（2026-12-13）**：以真实录屏为主，在录屏基础上增加重点标注、局部放大和必要说明，尽量少调用卡片。具体做法待用户补充；详见 [制作规范](skills/youiz-remotion-output/references/production-standards.md)。

| ① 准备内容 | ② 确认画面 | ③ 输出视频 |
|------------|-----------|-----------|
| 提供口播稿、录音和图片／录屏素材 | Agent 给出逐段建议，从视觉库选择组件，并生成真实内容关键帧 | 按反馈调整，检查动画、声音和衔接，渲染完整视频 |

## 快速开始

```bash
git clone https://github.com/cheeryeee/youiz.git
cd youiz
python3 scripts/catalog.py                 # 列出可用组件
```

在线看组件效果：打开 `docs/gallery/clips/` 里的演示视频，或个人站的组件页。

字体和音效：把 `library/fonts/` 复制到 Remotion 项目的 `public/fonts/`，`library/ui-kit/` 复制到 `public/ui-kit/`；新增动作音效默认读取 [Shouzhuo SFX](skills/shouzhuo-sfx/SKILL.md)，按动画时间轴程序合成；下载素材兼容路线见 `library/sfx/README.md`。

## 使用 Skill

让 Claude Code、Codex 或其他编程 Agent 读取 `skills/youiz-remotion-output/SKILL.md`。保留仓库目录结构，方便 Agent 找到组件、素材和工具。

可以从这句话开始：

> 请读取 skills/youiz-remotion-output/SKILL.md。这是我的口播稿、录音和素材。请根据每段内容，从组件库选择合适的组件，展示候选并说明理由。方向确定后，生成真实内容关键帧供我检查，再继续制作视频。

网页版 GPT 等不能读仓库的 AI：把 `skills/gpt-instructions/LIBRARY-GPT.md` 发给它。

音频和字幕处理入口：`skills/audio-subtitle-roughcut/SKILL.md`。

### 按画面查找组件

```bash
python3 scripts/catalog.py --query "三个步骤 流程"
python3 scripts/catalog.py --id UI-CameraFlight
python3 scripts/catalog.py --status all --query 价格   # 含参考条目，只作参考
```

## 项目结构

```
youiz/
├── components/
│   ├── ui-kit/            # 通用组件源码（ready）
│   └── projects/          # 整片案例；Fred 的组件（external）
├── library/
│   ├── catalog.json       # 组件目录，唯一事实源；每条带 status
│   ├── ui-kit/            # 组件素材与用法
│   ├── fonts/  sfx/       # 字体、音效
│   └── videos/manifest.json
├── skills/
│   ├── youiz-remotion-output/    # 视频制作 Skill
│   │   ├── SKILL.md              # 入口与硬规则
│   │   ├── DESIGN.md             # 设计语言
│   │   └── references/           # 组件选择、组件手册、音画同步、交付门禁、新做组件
│   ├── gpt-instructions/         # 给网页版 GPT 的单文件说明
│   ├── video-breakdown/          # 参考视频拆解与复刻
│   ├── audio-subtitle-roughcut/  # 音频字幕粗剪
│   └── fredtalk-spec/            # FredTalk 规范副本（参考）
├── presets/shotcraft/     # 124 张镜头卡，逐张改写成自己的组件
├── docs/gallery/clips/    # 组件演示视频与封面
└── scripts/catalog.py     # 组件检索
```

`presets/shotcraft/cards/` 的全部镜头卡和用户规范保留。参考实现 `demos/`、`lib/` 不参与成片渲染，改为按需恢复：`python scripts/reference_sources.py`。脚本从固定 Git 提交恢复并逐文件校验；本地已有历史时不需要联网，也不覆盖用户修改。所有 ready 组件可直接使用，无需恢复参考源码。

## 更多文档

[素材安装](docs/assets.md) · [源码使用](docs/reuse.md) · [项目结构](docs/architecture.md) · [参与贡献](CONTRIBUTING.md)

## 许可

柚子 youiz 原创代码、Skill、模板与文档采用 [MIT License](LICENSE)，允许商用、修改和再分发。

第三方代码、字体、音效、图片、录屏、视频及品牌素材按各自原许可使用。具体范围见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。

## 默认动作音效 / Default motion SFX

新增固定时间轴动作音效默认先读 [Shouzhuo SFX Skill](skills/shouzhuo-sfx/SKILL.md)，MIT、零第三方Python依赖，程序合成而非录音素材。原声优先，主动作配声、装饰留白，select仅点睛且≤30%。CardSfx与新轨同一动作不重复；替换助手生成旧效果轨不授权删除其他原生声音。[集成用法](library/sfx/shouzhuo-workflow.md)。
