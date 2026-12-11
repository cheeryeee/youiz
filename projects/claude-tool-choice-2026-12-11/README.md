# 普通人需要用最强的 AI 吗

成片版：1920×1080，30 fps，6869 帧，228.97 秒（约 3 分 49 秒）。

最终视频：`out/claude-tool-choice-2026-12-11-1080p-final.mp4`。字幕：`transcript/subtitles.srt`。

[在线预览](https://cheeryeee.github.io/youiz/final/2026-12-11/)。入口是 `src/Video.tsx`；分镜见 [transcript/storyboard.md](transcript/storyboard.md)，素材使用表见 [transcript/assets-to-replace.md](transcript/assets-to-replace.md)。

本版内容：

- CameraFlight 总览标题为黄橙色，移入独立区域，避免遮住卡片文字。
- 91 条字幕无语句标点，保留 `Opus 5.5` 型号小数点，原时间不变。
- 第一轮 / 六轮最终 QQ2005 截图替换占位；GPT 对照按用户要求复用最终图。
- 只使用用户提供的真实图片与视频，删除其余未提供素材位。
- 旁白配低于人声的卡片音效；案例视频静音，此次无 BGM。

素材索引在独立仓库 [youiz-materials](https://github.com/cheeryeee/youiz-materials)：[视频](https://github.com/cheeryeee/youiz-materials/blob/main/catalog.json)、[图片](https://github.com/cheeryeee/youiz-materials/blob/main/image-catalog.json)、[原始口播](https://github.com/cheeryeee/youiz-materials/blob/main/audio-catalog.json)。各条记录保留固定 ID、标签、SHA256 和使用项目；完整视频与原始口播从索引中的新仓库 Release 地址下载。

本地复现：安装 `package.json` 依赖，将仓库 `library/fonts/` 复制至 `public/fonts/`；在仓库根运行 `python scripts/prepare_card_sfx.py --output projects/claude-tool-choice-2026-12-11/public/sfx`。按素材 ID 将两张图片和两条视频放入 `public/materials/`，将原始口播放到 `public/narration.mp3`。

`npm run studio` 打开本地预览。整片重新导出可执行 `node render.mjs --output out/claude-tool-choice-2026-12-11-1080p-v2.mp4`，再执行 `python scripts/normalize_audio.py --replace` 校准最终音轨。音频检查见 [transcript/audio-delivery-report.json](transcript/audio-delivery-report.json)，最终画面与文件检查见 [transcript/final-delivery-verification.json](transcript/final-delivery-verification.json)；旧草稿不作为本版交付文件。
