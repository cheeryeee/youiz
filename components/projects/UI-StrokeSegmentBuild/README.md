# 断笔成字 · 重点揭晓

用户于 2026-12-12 确认库背景版本并授权入库。正式默认是共享 `FlowBg`（`opacity={0.65}`），暖橙色笔画固定位置逐批亮起，最后认出完整答案。无演示分类标签、装饰横线和作者 logo。

每段 **6 秒 / 180 帧，1920×1080，30fps**。三段演示共 18 秒 / 540 帧。用于工具或产品名揭晓、核心概念揭晓、数量或步骤揭晓；不必在普通叙述中反复使用。

## 使用

先准备资源，`--public-dir` 可指向任意 Remotion 项目的 public 目录。脚本会验证字形、许可、音效、计划和共享字体的 SHA256，再复制三段音效及 MiSans/Smiley Sans 两个字体目录。

```powershell
python components/projects/UI-StrokeSegmentBuild/prepare-assets.py --public-dir ./public
```

```tsx
import {Sequence} from 'remotion';
import StrokeSegmentBuild, {StrokeSegmentBuildDemo} from './components/projects/UI-StrokeSegmentBuild';

// 外层 Sequence 的 from 根据口播来定，内部动画时钟从零开始。
<Sequence from={90} durationInFrames={180}>
  <StrokeSegmentBuild variant="tool" />
</Sequence>

// 18 秒预览：CLAUDE → 行动 → 03步。
<StrokeSegmentBuildDemo />
```

| 属性 | 默认 | 用途 |
| --- | --- | --- |
| `variant` | `tool` | `tool` / `concept` / `number` |
| `prompt` | 各示例提示句 | 顶部口播承接句 |
| `subtitle` | 各示例副题 | 揭晓后的补充信息 |
| `color` | 暖橙，按示例微调 | 揭晓笔画及单位颜色 |
| `unit` | number 为“步”，其余空 | 数字右侧单位，可传空字符串隐藏 |
| `artwork` | `ARTWORKS[variant]` | 自定义真实分段 SVG 路径和尺寸 |
| `withBackground` | `true` | 直接调用共享 `../../ui-kit/FlowBg`；关闭则透明 |
| `backgroundOffsetFrames` | tool 0 / concept 180 / number 360 | 背景相位偏移；默认与确认版逐帧一致。叠在主片共享背景上时可关闭内置背景 |
| `withSfx` | `true` | 播放内置同步音效；外部统一配声时关闭 |
| `sfxSrc` | `staticFile('sfx/stroke-segment/{variant}.wav')` | 自定义音频 URL，通常由 `staticFile()` 返回 |

默认导出和具名导出均为 `StrokeSegmentBuild`。另导出 `StrokeSegmentBuildDemo`、`STROKE_DEFAULTS`、`STROKE_DURATION`、`ARTWORKS` 及对应类型。

## 内容与运动规范

- 工具：今天要用的工具是—— / CLAUDE / 从这里开始，把想法做成第一版。
- 概念：真正拉开差距的是—— / 行动 / 先完成，再优化。
- 数量：把这件事拆开，其实只要—— / 03步 / 定目标、做第一版、再迭代。
- 笔画早期跨字激活于 12–72 帧，结构关键笔画于 86、93、99 帧补齐，105–113 帧完成亮度揭晓；副题自 114 帧开始出现。镜头到 150 帧累计仅推进约 1.8%。
- 答案是 SVG 分段路径，**不能直接改一个字符串就换字**。更换答案需提供可读的真实字形中线及合理分段，逐帧检查可辨认性；用 `artwork` 传入 `viewBox`、`width`、`height`、`strokeWidth`、`segments`，每段含 `d` 和 `start`。`id` 选择 tool / concept / number 以复用对应比例及端点风格。
- 新口播涉及真实数据、人物、产品状态或图片时，在线查找并核实相关资料。示例“03步”是一种操作安排，不是统计数据。
- 字形或动作时间改变后，用库内 Shouzhuo SFX skill 重做对齐音效；不要把内置 WAV 和另一套 CardSfx 叠加到同一个动作。每段现有 8 个线索：7 个轻点击，105 帧一个确认音。
- 本包没有口播，未校准真人对白。落到完整视频时需按具体口播调整 Sequence 起点和整段音量。

## 来源与许可

动效思路源自 Shotcraft `stroke-segment-build`，来源固定修订见 `NOTICE-shotcraft.md`，Apache-2.0 许可保留在 `LICENSE-shotcraft`。确认版以最初深灰底独立笔画参考为动作依据，并由用户选定改用库内 FlowBg；没有采用后续霓虹倒影造型。

CLAUDE 和 03 为新绘制的中线几何；“行动”使用 Hanzi Writer 的真实笔画中线，固定修订、原始 JSON、SHA256 与 Arphic Public License 均保存在 `sources/`。几何文件逐字复制自已确认示例。

声音由 Shouzhuo SFX 以固定版本程序合成，MIT 许可见 `LICENSE-shouzhuo`。`assets/sfx/` 同时保留 WAV、cue、source 和计划，未使用原参考视频音轨。字体沿用库内共享字库及其原许可。
