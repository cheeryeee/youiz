# WorkBuddy 完整教程 · 2026-12-13

[在线成片预览](https://cheeryeee.github.io/youiz/final/2026-12-13/) · [完整 MP4 Release](https://github.com/cheeryeee/youiz/releases/tag/workbuddy-tutorial-2026-12-13-v2) · [中文字幕](../../docs/final/2026-12-13/workbuddy-tutorial.zh-CN.srt)

本期参考用户提供的 [Leaf 整理的 WorkBuddy 教程原文](https://x.com/leaf_sanren/status/2127711989682295062)，操作与画面按本次演示整理。

1920×1080、30fps，完整时间轴 14030 帧，467.666667 秒。保留用户原声速度，使用库内组件、无语句标点字幕与低于口播的动作音效，加入用户指定的低音量背景音乐。口播结束后只播放一次 150 帧固定水面倒影片尾。

## 归档内容

- `src/`：实际分段场景、字幕与 Remotion 入口。
- `components/`：本期实际使用的库内组件工作副本，保留原有许可。
- `projects/`：制作、音频处理、合片与检查脚本，以及动作表。
- `library/sfx/card-cues.json`：兼容 CardSfx 的声音事件配置。
- `render*.mjs`、`review-render.mjs`：本期渲染入口。
- `audits/`：最终合片、复盘段和收尾段的校验记录，已移除本机文件路径。

这里保存制作源码。`public/` 是本地渲染工作副本，包含录屏、图片、字体和处理后音频，没有进入本仓库；`node_modules/`、`out/` 与原始媒体也未收录。原项目未生成 package-lock，依赖版本已在 package.json 中固定；归档补充最小 tsconfig 供源码检查。

分段重新构建需要恢复对应的 `public/` 工作副本；克隆源码本身不能直接重新导出相同成片。历史 Python 脚本保留当次本地制作路径，换机器使用时需先配置或调整这些路径。观看本次结果可直接使用上面的完整 MP4 Release。

## 素材索引

真实素材统一在独立仓库 [youiz-materials](https://github.com/cheeryeee/youiz-materials) 中按稳定 ID 检索。完整原始录屏和口播放在 [materials-2026-12-12 Release](https://github.com/cheeryeee/youiz-materials/releases/tag/materials-2026-12-12)，图片在该仓库的 `images/`。每条素材的 SHA256、配对和使用场景以该仓库 `catalog.json`、`audio-catalog.json`、`image-catalog.json` 为准。

| 稳定素材 ID | 对应内容 |
| --- | --- |
| `MAT-20261212-workbuddy-folder-demo` | 新建文件夹与选择工作目录录屏 |
| `MAT-20261212-workbuddy-browser-research-demo` | 浏览器设置、B站资料收集录屏 |
| `MAT-20261212-workbuddy-model-selection-demo` | 对话模型选择录屏 |
| `MAT-20261212-workbuddy-desktop-task` / `MAT-20261212-workbuddy-desktop-settings` | 电脑操控指令与系统信息实录 |
| `MAT-20261212-workbuddy-audio-request` / `MAT-20261212-workbuddy-audio-transcript` | 录音整理指令与逐字稿实录 |
| `MAT-20261213-workbuddy-settings-source` | 六项功能设置完整原始录屏 |
| `MAT-20261212-workbuddy-tutorial-narration-02` 至 `-05` | 准备工作、浏览器、电脑与录音整理原声 |
| `MAT-20261213-workbuddy-tutorial-narration-06` | 六项功能及后半段内容复盘口播 |
| `MAT-20261213-workbuddy-closing-narration` | 本次上传的收尾口播，以 SHA256 区分同名文件 |

复盘段 `Segment8` 的三条作品数字为演示数据。比率由明确给定的数字手工计算，用组件说明复盘方法；这些画面不是 AI 实际执行复盘后的截图，不代表真实账号运营结论，也不表示定时任务或微信回传已经验证成功。

## 时间轴

| 起始帧 | 时间 | 章节 |
| --- | --- | --- |
| 0 | 00:00.000 | 开场 |
| 614 | 00:20.467 | 准备工作 |
| 1999 | 01:06.633 | 浏览器操控 |
| 3785 | 02:06.167 | 电脑操控 |
| 5517 | 03:03.900 | 录音转文档 |
| 7777 | 04:19.233 | 其余六项功能 |
| 10881 | 06:02.700 | 内容复盘与下周选题 |
| 13266 | 07:22.200 | 收尾 |
| 13880 | 07:42.667 | 固定片尾 |

恢复工作副本与依赖后，`node render.mjs --id=WorkBuddySegment7 --out=out/segment7.mp4` 可渲染六项功能；复盘使用 `node review-render.mjs`，收尾使用 `node render-closing.mjs --id=WorkBuddyClosing --out=out/WorkBuddy-closing-1080p.mp4`。主入口也已注册 `WorkBuddyContentReview` 和 `WorkBuddyClosing` 两项 composition。

`projects/review8-finalize.py` 检查复盘段，`projects/finalize-closing9.py` 处理收尾最终输出，`projects/assemble-complete.py` 按帧与48kHz音频样本拼接并检查AAC解码峰值，`projects/export-complete-text.py` 导出全片字幕，`projects/preview-complete.py` 更新本地预览页面。运行前请核对上述素材路径与本地 Chrome、ffmpeg 环境；源码归档的静态检查不替代成片的完整解码、接缝、画面和声音检查。


## 本次修订 v2

开头改用图1指定的 CollabTopicOpener，正文增加真实操作演示并使用多种最新库组件。加入用户提供的低音量配乐，人声期间继续压低。详见 [镜头与声音方案](projects/revision-shot-plan.md)、[最终检查](audits/revision-delivery-audit.json) 和 [音乐混音检查](audits/revision-audio-audit.json)。

`node render-revision.mjs --resume` 生成替换段；`python projects/revision-finish.py base mix video mux sheets` 沿用上一版 MP4 的未改区间完成精确拼接。需要恢复原工作素材、独立素材仓库 v2 ZIP，以及上一版 Release 的完整 MP4。脚本中本机路径在其他机器使用前需要调整。新增原始音乐和派生素材在 [materials-2026-12-13](https://github.com/cheeryeee/youiz-materials/releases/tag/materials-2026-12-13)；素材 ID、官方标志来源和校验值见 [素材索引](audits/revision-assets-manifest.json)。
