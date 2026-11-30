# 柚子 youiz

### 用 AI Agent，把口播稿变成动态视频。

视频制作 Skill · 可检索视觉库 · 关键帧与音频审看

[快速开始](#快速开始) · [使用 Skill](#使用-skill) · [English](README.en.md)

---

柚子 youiz 是一套面向 AI 口播视频的制作工作流与素材库。覆盖日常 AI 内容分享和财经解读两大方向，组件通用、风格统一，同一套素材可以在不同主题间复用。

把稿件、录音和素材交给 Agent，让它逐句选择画面、适配组件、生成关键帧，再完成动画、声音与视频输出。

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

从文字强调、步骤讲解，到录屏聚焦和数据图表，按你要表达的内容选择画面。

| 组件 | 说明 | 适用 |
|------|------|------|
| T01 系列 | 大字标题、关键词强调 | 开场、要点 |
| T03 系列 | 步骤流程、分步讲解 | 教程、操作指引 |
| T05 系列 | 对比展示、前后对照 | 工具对比、效果对比 |
| T08 系列 | 要点卡片、信息归纳 | 总结、核心观点 |
| T09 系列 | 录屏操作、界面演示 | 工具演示、实操 |
| T12 系列 | 章节过渡、段落切换 | 结构化长视频 |
| T14 系列 | 数字/价格、数据展示 | 财经数据、价格对比 |
| T15 系列 | 图表走势、趋势变化 | 行业分析、数据解读 |
| T17 系列 | 终端/代码运行 | 技术演示 |
| T20 系列 | 内容进场、交接动画 | 开场、段落过渡 |

## 怎么制作一条视频

| ① 准备内容 | ② 确认画面 | ③ 输出视频 |
|------------|-----------|-----------|
| 提供口播稿、录音和图片／录屏素材 | Agent 给出逐段建议，从视觉库选择组件，并生成真实内容关键帧 | 按反馈调整，检查动画、声音和衔接，渲染完整视频 |

## 快速开始

**只想先看效果？** 浏览 `library/catalog.json` 查看可用组件列表。

**想在本地使用？** 准备 Python 3.11+、Node.js 22+、npm 和 Git，然后运行：

```bash
git clone https://github.com/cheeryeee/youiz.git
cd youiz
cd apps/library
npm ci
npm run build
cd ../..
python3 scripts/library_server.py
```

打开 http://127.0.0.1:3061/design/。端口被占用时，加上 `--port 3063`。

### 下载预览与素材

```bash
python3 scripts/assets.py status
python3 scripts/assets.py download
python3 scripts/assets.py verify
```

## 使用 Skill

在下载好的仓库中，让 Codex 或其他编程 Agent 读取 `skills/youiz-remotion-output/SKILL.md`。保留仓库目录结构，方便 Agent 找到组件、素材和工具。

可以从这句话开始：

> 请读取 skills/youiz-remotion-output/SKILL.md。这是我的口播稿、录音和素材。请根据每段内容，从视觉库选择合适的组件，展示参考并说明理由。方向确定后，生成真实内容关键帧供我检查，再继续制作视频。

音频和字幕处理入口：`skills/audio-subtitle-roughcut/SKILL.md`。

### 按用途查找组件

```bash
python3 scripts/catalog.py --use explain --query "三个要点列表" --limit 3
python3 scripts/catalog.py --query "两个工具价格对比" --limit 5
python3 scripts/catalog.py --id T14a --full
```

## 项目结构

```
youiz/
├── apps/library/          # 在线视觉库前端
├── components/projects/   # 组件项目文件
├── docs/                  # 文档
│   ├── assets.md          # 素材安装说明
│   ├── reuse.md           # 源码使用指南
│   └── architecture.md    # 项目结构说明
├── library/               # 素材库数据
│   ├── catalog.json       # 组件目录（核心）
│   ├── demo/              # 示例文件
│   └── fonts/             # 字体文件
├── scripts/               # 工具脚本
│   ├── catalog.py         # 组件检索
│   ├── assets.py          # 素材管理
│   └── library_server.py  # 本地预览服务器
├── skills/                # Agent Skill
│   ├── youiz-remotion-output/    # 视频制作 Skill
│   ├── audio-subtitle-roughcut/  # 音频字幕粗剪
│   └── remotion-best-practices/  # Remotion 最佳实践
├── tests/                 # 测试
├── .gitignore
├── LICENSE
└── README.md
```

## 更多文档

[素材安装](docs/assets.md) · [源码使用](docs/reuse.md) · [项目结构](docs/architecture.md) · [参与贡献](CONTRIBUTING.md)

## 许可

柚子 youiz 原创代码、Skill、模板与文档采用 [MIT License](LICENSE)，允许商用、修改和再分发。

第三方代码、字体、音效、图片、录屏、视频及品牌素材按各自原许可使用。具体范围见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。
