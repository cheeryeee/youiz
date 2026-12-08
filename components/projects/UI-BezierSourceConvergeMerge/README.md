# UI-BezierSourceConvergeMerge 四要素汇聚

保留 Shotcraft `bezier-source-converge-merge` 的四条贝塞尔曲线、节点沿路径移动、数据包、汇聚吞并、曲线擦除和结尾平移。当前实例只替换内容：四个来源为“聊天、生图、代码、视频”，汇聚点为“DOT”。

## 什么时候用

当口播说明四个要素合并成一个功能，或四个项目属于同一个功能时使用。例如：“聊天、生图、代码、视频，这四个能力最后汇聚成 DOT。”

## 什么时候不用

- 只是并列列出几个要点，但没有合并或归属关系时，用 GlassCard。
- 需要展示真实网站、录屏或素材时，使用对应素材组件。

## 使用

```tsx
import BezierSourceConvergeMerge from './components/projects/UI-BezierSourceConvergeMerge';

<BezierSourceConvergeMerge />
```

默认时长 168 帧（5.6 秒），适用于 1920×1080、30fps Remotion Composition。

## 预览

![UI-BezierSourceConvergeMerge 预览](../../../docs/gallery/clips/ui-bezier-source-converge-merge.jpg)

Video: `docs/gallery/clips/ui-bezier-source-converge-merge.mp4`.

声音已内置：弹出、轮换与合拢落定按 `bezier-source-converge-merge` 时间表触发；先运行 `scripts/prepare_card_sfx.py --output <工程>/public/sfx`。不要再外加同一条声音。规范与来源见 `library/sfx/README.md`。
