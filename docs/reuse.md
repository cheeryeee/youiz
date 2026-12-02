# 源码使用指南

## 组件结构

每个组件包含：
- **源码文件**（TSX）：Remotion 组件代码
- **预览图**（JPG/PNG）：关键帧截图
- **配置文件**（JSON）：时长、输入参数、媒体需求

## 如何复用组件

### 1. 查找组件

```bash
python3 scripts/catalog.py --query "要点列表" --limit 3
```

### 2. 查看组件详情

```bash
python3 scripts/catalog.py --id T08a --full
```

### 3. 修改内容

打开组件源码，替换以下内容：
- 文字内容（标题、要点、描述）
- 素材路径（图片、录屏、视频）
- 时长参数（配合口播节奏）

### 4. 预览效果

```bash
cd components/projects
npx remotion studio
```

## 组件适配原则

- 保留组件的动画结构和布局逻辑
- 只替换内容和素材，不改动画代码
- 文字长度变化时检查布局是否溢出
- AI 和财经内容都可以使用同一组件，只需替换文案

## 复刻参考视频

复刻时不要直接改组件里的帧号。按 `skills/video-breakdown/SKILL.md`：

1. 用 ffmpeg 测切点、亮度曲线和带帧号拼图。
2. 素材、切点、关键帧写进 `<视频名>.data.ts`（类型见 `components/clone/track.ts`，示例 `components/clone/example.aiNews.data.ts`）。
3. 组件按 `sampleTrack()` 读数据渲染，每个元素（卡片、卡片上的标签）单独有轨道。
4. 用 `components/clone/compare.mjs` 和原片逐帧对比，改数据直到检查点对上。
