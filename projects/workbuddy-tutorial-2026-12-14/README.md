# WorkBuddy 教程 · 2026-12-14 录屏聚焦版

[在线预览](https://cheeryeee.github.io/youiz/final/2026-12-14/) · [成片](https://github.com/cheeryeee/youiz-materials/releases/download/materials-2026-12-14/WorkBuddy-tutorial-screenfocus-1080p.mp4) · [素材包](https://github.com/cheeryeee/youiz-materials/releases/download/materials-2026-12-14/WorkBuddy-retake-20261214-used-assets.zip) · [制作规范](https://github.com/cheeryeee/youiz/blob/main/skills/youiz-remotion-output/references/tutorial-recording-focus.md)

完整使用12月14日新口播，删除三处重复起句。前1865帧解码画面与用户确认预览一致。后续以实录、真实文档和标注清楚的演示数据呈现，重点孔洞保留同一时刻原画面。无新增背景音乐；沿用开头原生音效，固定片尾只出现一次。

## 恢复与重新导出

1. 下载素材包，解压到本目录。包内保留 public/ 相对路径、out/ 已确认开头、original-documents/ 原始文件及 manifest.json。
2. 从素材库按 ID `MAT-20261214-workbuddy-tutorial-narration` 下载原始 MP3，保存为 `public/full-retake/narration.mp3`，SHA256 见清单。
3. 安装 FFmpeg、Python、Pillow。运行 `python projects/full-retake-plan.py` 生成镜头，再运行 `python projects/finish-full-retake.py` 生成字幕、遮罩、正文与完整成片。
4. 成片路径 `out/WorkBuddy-tutorial-screenfocus-1080p.mp4`。QA脚本包含本机预览复制步骤，换电脑时改为自己的导出目录。

库组件的静态透明叠加状态随素材包保存；其源码在 src/FullOverlayCards.tsx 和 src/FocusOverlay.tsx。开场使用 UI-CollabTopicOpener。首次制作字幕由新音频转写并校对，时间表与剪辑记录见 projects/full-retake-edit.json；验收见 projects/full-retake-qa.json。

Git只存工程、规范、小型清单和封面。成片、原始口播和使用素材包存于独立 youiz-materials 仓库 Release。
