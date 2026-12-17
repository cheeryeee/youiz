# 视觉库

| 文件 | 作用 |
| --- | --- |
| `catalog.json` | 组件事实源。每条带 `status`：`ready` 能用、`external` 不用于新片、`reference` 只作参考 |
| `ui-kit/` | 通用组件的素材与用法说明 |
| `fonts/` | 字体文件与分工 |
| `sfx/` | 音效规范 |
| `videos/manifest.json` | 每个组件的演示视频地址 |
| `assets/`、`demo/`、`references/` | 图片与旧参考，见各目录 README |

设计规则和制作入口在 `skills/youiz-remotion-output/`（`SKILL.md`、`DESIGN.md`、`references/`）。

定格拼贴视频可直接调用 [`youiz-stopmotion-collage`](../skills/youiz-stopmotion-collage/SKILL.md)：AI 焦虑同款的网点人物、撕纸分层、抖字、空间镜头和章节导航。含可复制的 Remotion 场景骨架，普通操作教程仍用录屏优先入口。

给外部 AI（GPT 等）用的单文件说明见 `skills/gpt-instructions/LIBRARY-GPT.md`。
