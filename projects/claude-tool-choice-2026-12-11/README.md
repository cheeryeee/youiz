# 普通人需要用最强的 AI 吗

1920×1080，30 fps，6869 帧，约 3 分 49 秒。

当前状态：返修代码与素材已准备，按用户要求暂停重新生成整片。`out/` 中现有 MP4、关键帧和 Downloads 旧草稿尚未包含本次改动。

本次改动：

- CameraFlight 总览标题为黄橙色。
- 91 条字幕去语句标点，保留 `Opus 5.5` 型号小数点，原时间不变。
- 第一轮 / 六轮最终 QQ2005 截图替换占位；GPT 对照按用户要求复用最终图。
- 案例区只展示两条用户提供的视频，删除其余未提供素材位。
- 卡片音效按实际口播校准，开启 `CARD_SFX_MIX`；案例视频静音。
- 本次暂不处理背景音乐。

入口是 `src/Video.tsx`；分镜见 `transcript/storyboard.md`，素材表见 `transcript/assets-to-replace.md`。

素材归档在仓库 [library/materials](../../library/materials/README.md)。稳定 ID、标签、SHA256 与使用场景都在索引中。公开源代码不包含原始口播或本机绝对路径。

首次准备：安装 `package.json` 依赖，将仓库 `library/fonts/` 复制至 `public/fonts/`；在仓库根运行 `python scripts/prepare_card_sfx.py --output projects/claude-tool-choice-2026-12-11/public/sfx`；将两张归档图片与两条 Release 视频按 ID 复制到本项目 `public/materials/`，并提供 `public/narration.mp3`。

`npm run studio` 在 http://localhost:3131 预览。只有恢复生成后才执行 `npm run render`。纯音频校准报告见 `transcript/audio-verification.json`，覆盖开场 8.8 秒及六卡叠加预算，不代表整条新成片已验收。
