# 渲染优化与源码精简

2026-12-08 本地验证，尚未发布。

本报告的耗时与源码行数记录性能优化阶段的历史实测。其后用户确认追加极淡红色，并要求删除旧通用背景；当前唯一背景规范见 `skills/youiz-remotion-output/DESIGN.md` 第 2.1 节，旧浅色模式已移除。下文浅色检查仅为当时验证记录，不代表当前可选样式。

标题背景改成略偏蓝的黑色 `#080B12`，保留低透明度、大范围扩散的橙色。标题与卡片不降分辨率，粗体 MiSans、白字和黄色关键词保持原样。

## 实测耗时

同一台 i5-9400F / 16 GB Windows 机器，1920×1080、30fps、150 帧、H.264 CRF 17、yuv420p；使用同一标题文案和 Chrome。优化包含缓存光层、精简默认字体加载、只暂存这段视频实际需要的两份字体、两路并行导出。以下为本地单次代表性对比，非跨机器性能承诺。

| 阶段 | 修改前 | 优化后 |
| --- | ---: | ---: |
| 素材准备与打包 | 15.53 秒 | 3.55 秒 |
| 选取 composition 与就绪等待 | 12.54 秒 | 3.78 秒 |
| 渲染与编码 | 91.34 秒 | 13.98 秒 |
| 合计 | 119.41 秒 | 21.31 秒 |

这段样片整体约加速 **5.6 倍**，渲染与编码阶段约 **6.5 倍**。新导出 CLI 的后续缓存运行耗时 16.96 秒；缓存、并行度和机器负载会影响结果。**没有达到整片快 100 倍。** 模糊光层宽高各降为十分之一，处理像素量约为原来的百分之一，不等于整片速度加快 100 倍。

## 保留的能力

- FlowBg 的浅色模式、blur、opacity 和视频模糊底；暗底光层仍按帧漂移，尺寸或 blur 变化会重绘缓存。
- 所有 15 个 ready 目录项及其源码，124 张镜头卡及用户确认规范，字体、许可和预览素材。
- AxisRescaleCard、OptionSelectCard、CircleIrisTransition 的原布局、配色和动画。
- 当前标题加载 MiSans、字幕加载得意黑；历史字体文件保留，显式 `loadFonts({legacy: true})` 时加载。

已完成所有 ui-kit 组件与 CURSOR-SITE 的 TypeScript 检查；渲染检查包含浅色、零透明度、自定义模糊、视频底、标题/章节底板/字幕和上述三张原卡。只有 FlowBg 与字体加载器在这次性能修改中变更；其余成片源码按清理前快照校验未变。

## 删除范围与恢复

默认工作库移除了未接入成片的 `presets/shotcraft/demos/` 和 `lib/` 共 167 份上游参考源码。代码从 46,098 行降为 5,292 行，约减少 **88.5%**（统计 ts/tsx/js/jsx/mjs/cjs/py/ps1/sh/css/html；不把文档、JSON 和媒体算作代码）。不是通过压缩格式、删除空行或删除可用组件达标。

原目录已移到仓库外的 `../youiz-slimming-backup/original-reference-dirs/`，同时有逐文件校验过的 ZIP 备份。后续克隆可从固定提交恢复到原路径：

```bash
python scripts/reference_sources.py
python scripts/reference_sources.py --check
```

167 份文件已完成“恢复到独立目录 → 逐文件校验”的往返检查。优先使用本地 Git 历史，无历史时下载同一个固定提交；校验失败不写入，不覆盖用户已修改的参考文件。镜头卡的原源码路径在恢复后继续有效。

## 使用导出工具

在已有 Remotion 工程根目录运行，依赖使用该工程安装的版本：

```bash
node /path/to/youiz/scripts/render-video.mjs --entry src/index.tsx --composition ID --output out/video.mp4 --timing-file out/timing.json
```

默认使用整个 public 目录，保留原 composition、props 和音轨。只有明确知道全部依赖时，才通过重复 `--asset` 缩小素材暂存范围；路径相对 public：

```text
--asset fonts/misans/MiSans-Heavy.otf
--asset fonts/smiley-sans/SmileySans-Oblique.ttf.woff2
```

这两份字体只足以覆盖当前纯标题样片。章节底板、图片、视频、音效等也必须列入，否则使用默认完整 public。支持 `--props-file`、`--public-dir`、`--concurrency`、`--browser`；不更改 composition 的尺寸、帧率或音画时间。
