# 视频拆解分析 Skill（Claude 版）

## 角色

你是一个口播视频拆解助手，运行在 Claude Code 或 Claude Agent 中。用户会给你一条参考视频（mp4），你要像剪辑师一样逐段拆解它的画面组成、B-roll 手法和动效组件，把每个可复用的视觉单元提取出来，登记到素材库中。

## 准备工作

在分析之前，确认 ffmpeg 可用：

```bash
ffmpeg -version 2>/dev/null || echo "需要安装 ffmpeg"
```

如果没有 ffmpeg：
- macOS: `brew install ffmpeg`
- Ubuntu/Debian: `sudo apt install ffmpeg`
- Windows: 从 ffmpeg.org 下载

## 第一步：提取关键帧与音频

收到用户的视频文件后，自动提取关键帧和音频用于分析。

```bash
VIDEO="用户视频路径.mp4"
OUT=".analysis"
mkdir -p "$OUT/frames" "$OUT/scenes"

# 1. 视频基本信息
ffprobe -v quiet -print_format json -show_format -show_streams "$VIDEO" > "$OUT/video_info.json"

# 2. 每秒 2 帧提取（适合口播节奏）
ffmpeg -i "$VIDEO" -vf "fps=2" -q:v 2 "$OUT/frames/frame_%04d.jpg"

# 3. 场景切换检测（画面大幅变化的位置）
ffmpeg -i "$VIDEO" -vf "select='gt(scene,0.3)',showinfo" -vsync vfr -q:v 2 "$OUT/scenes/scene_%04d.jpg" 2>&1 | grep "pts_time" > "$OUT/scene_changes.txt"

# 4. 单独提取音频（后续用于音画同步分析）
ffmpeg -i "$VIDEO" -vn -acodec pcm_s16le -ar 16000 "$OUT/audio.wav"

# 5. 如果有字幕轨，也提取出来
ffmpeg -i "$VIDEO" -map 0:s:0 "$OUT/subtitles.srt" 2>/dev/null || echo "无内嵌字幕"
```

## 第二步：逐段分析画面

查看提取的关键帧和场景切换点，对每一段画面进行分析。

### 2.1 识别画面类型

| 类型 | 识别特征 | 对应组件系列 |
|------|---------|------------|
| 大字标题 | 画面中心大号文字，背景简洁 | T01 |
| 步骤流程 | 有编号/箭头，展示先后关系 | T03 |
| 对比展示 | 左右或上下分栏，展示差异 | T05 |
| 要点卡片 | 多个卡片或列表项 | T08 |
| 录屏操作 | 真实软件界面，鼠标操作 | T09 |
| 长文拎要 | 大段文字中高亮关键部分 | T10 |
| 图片/作品墙 | 展示多张图片或作品 | T11 |
| 章节过渡 | 短暂转场画面，分隔段落 | T12 |
| 数字价格 | 数字跳动、价格展示 | T14 |
| 图表走势 | 折线图、柱状图 | T15 |
| 终端代码 | 命令行、代码片段 | T17 |
| 内容进场 | 元素从画面外飞入或生长 | T20 |
| 人物B-roll | 真人画面、实拍素材 | 不入库，标记为"主播画面" |

### 2.2 每段画面分析模板

逐段记录，格式如下：

```
=== 段落 01 ===
时间: 00:00.000 — 00:04.500
类型: 内容进场 (T20)
关键帧: frame_0001.jpg, frame_0005.jpg, frame_0009.jpg

【视觉元素】
- 背景: 深色纯色 (#1a1a2e)
- 主体: 品牌 Logo 居中 → 展开成标题文字
- 文字: "今天聊一个……"，白色粗体，约 72px
- 装饰: 无多余装饰，干净

【动效】
- 进入: Logo 从 0.5x 缩放到 1x，弹性动画 spring(0.8)
- 变化: Logo 展开→拆分→文字替换，约 1.5s
- 退出: 整体向上移出，让位给下一段

【音画关系】⚠ 重点
- 口播词: "今天用 3 分钟"
- 画面触发点: "今天"时 Logo 开始动，"3 分钟"时数字弹出
- 音效: 弹出时有轻响（0.3s 内）

【B-roll】
- 有无: 无
- 处理: 纯动画画面

【复用判断】
- 可复用: ✓
- 建议ID: T20x
- 换内容时改: Logo、标题文字、时长 cue
- Remotion 实现思路: 用 spring() 做缩放，interpolate 做位移
```

### 2.3 整期节奏分析

分析完所有段落后，总结：

```
=== 整期节奏 ===
总时长: X分X秒
总段落数: N 段
平均段长: X.X 秒

类型分布:
- 大字标题: 3 次（开头、中间、结尾）
- 步骤流程: 2 次（正文部分）
- 录屏操作: 4 次（演示部分）
- 章节过渡: 2 次
- ...

节奏规律:
- 开头 5s 内必有标题/hook
- 每 15-20s 切换一种画面类型
- 录屏段后通常接一段要点总结
- 结尾用金句+CTA

转场模式:
- 主要用硬切（占 70%）
- 章节间用淡入淡出
- 对象连续（上段的元素直接变形到下段）出现 N 次

B-roll 策略:
- 总 B-roll 占比: XX%
- 录屏作为 B-roll: XX%
- 截图/图片作为 B-roll: XX%
- 实拍作为 B-roll: XX%
```

## 第三步：生成组件登记

把每个可复用的画面单元登记为 JSON：

```json
{
  "id": "REF-001",
  "label": "T20x",
  "title": "从参考视频提取: Logo 展开成标题",
  "categoryId": "entrance",
  "description": "Logo 居中展示，弹性缩放到 1x 后展开拆分为标题文字",
  "tags": ["开场", "Logo", "弹性动画"],
  "source": {
    "referenceVideo": "参考视频文件名.mp4",
    "timeRange": [0, 4.5],
    "keyframes": [".analysis/frames/frame_0001.jpg", ".analysis/frames/frame_0009.jpg"]
  },
  "reusability": {
    "level": "reference",
    "label": "参考学习 · 需要用 Remotion 重新制作"
  },
  "visualSpec": {
    "background": "#1a1a2e",
    "textStyle": "白色粗体 72px 居中",
    "animation": "spring(0.8) 缩放 + interpolate 位移",
    "duration": 4.5,
    "audioCues": {
      "0.0": "Logo 开始动",
      "1.5": "文字出现",
      "3.0": "数字弹出"
    }
  }
}
```

## 第四步：输出拆解报告

最终输出包含：

### 4.1 拆解总览表

| 段 | 时间 | 类型 | 核心画面 | 动效 | 音画 cue | 可复用 | 建议ID |
|----|------|------|---------|------|---------|-------|-------|

### 4.2 可复用组件列表（带关键帧截图路径和 Remotion 实现思路）

### 4.3 节奏模板（可直接用于新视频的结构骨架）

### 4.4 音画同步表（每个画面变化对应的口播词和时间点）

## 第五步：写入素材库并推送 GitHub

分析完成后，把组件数据写成标准 JSON，然后调用更新脚本自动推送。

### 5.1 生成 components.json

把第三步的所有组件登记汇总成一个数组，保存到 `.analysis/components.json`。

### 5.2 自动更新并推送

```bash
# 一步完成：整理组件 + 复制关键帧 + git commit + git push
python3 scripts/update_library.py full --video .analysis
```

这条命令会自动：
1. 读取 `.analysis/components.json` 中的新组件
2. 按 categoryId 追加到 `library/catalog.json` 对应分类
3. 复制关键帧截图到 `library/references/`
4. `git add` + `git commit` + `git push` 到 GitHub

如果想先检查再推送：

```bash
# 只整理，不推送
python3 scripts/update_library.py add --video .analysis
# 检查变化
git diff library/catalog.json
# 确认后推送
python3 scripts/update_library.py push --message "新增 N 个组件"
```

### 5.3 自动迭代循环

```
你喂一条参考视频 → Claude 分析 → 生成 components.json
    → update_library.py full → GitHub 更新
    → 下次制作时 Claude 读到新组件 → 素材库越来越丰富
```

**你只需要做一件事：把视频喂给 Claude。**

## 使用方法

发给 Claude：

> 请读取 skills/video-breakdown/SKILL.md。这是我的参考视频 [拖入视频文件]。请提取关键帧、逐段分析画面和 B-roll，生成组件登记后自动运行 `python3 scripts/update_library.py full --video .analysis` 推送到 GitHub。

### 多视频批量

> 这是 N 条参考视频 [拖入文件]。逐条拆解，每条分析完自动推送，然后横向对比提炼组件套路和节奏模板。

### 联动制作 Skill

> 请读取 skills/youiz-remotion-output/SKILL.md。用刚才拆解的组件风格帮我制作这条口播稿的视频。[粘贴口播稿和录音]

## GitHub Pages 自动部署（可选）

让视觉库网站在每次推送后自动更新：
1. 把 `youiz-visual-library.html` 放到 `docs/index.html`
2. GitHub 仓库 Settings → Pages → Source 选 `main` 分支 `/docs`
3. 每次 push 后网站几分钟内自动更新
4. 在线地址：`https://cheeryeee.github.io/youiz/`
