# 第三方声明

柚子 youiz 使用了以下第三方资源，按各自许可使用：

## 框架与工具

| 名称 | 许可 | 用途 |
|------|------|------|
| [Remotion](https://www.remotion.dev/) | 见官方许可 | 视频合成与渲染 |
| [React](https://react.dev/) | MIT | UI 组件 |
| [Next.js](https://nextjs.org/) | MIT | 视觉库前端 |

## 字体

使用的字体文件按各自许可协议使用，详见 `library/fonts/README.md`。

## 音效与素材

第三方音效、图片和视频素材按各自原始许可使用。自行添加素材时请确认使用权限。

- `library/sfx/`：来自 [Mixkit Free Sound Effects](https://mixkit.co/free-sound-effects/)，按 [Mixkit 音效免费许可](https://mixkit.co/license/#sfxFree) 使用。可用于视频作品；不得把单个音效作为素材库或独立素材再次分发或出售，因此仓库不包含音效文件，只有规范和本地生成脚本。

## 镜头预设

- `presets/shotcraft/`：导入自 [video-shotcraft](https://github.com/vincentwei1021/video-shotcraft)（提交 c358f0c），按 Apache License 2.0 使用，许可证全文与改动说明见该目录的 `LICENSE` 和 `NOTICE.md`。

## 原版轴爆表卡片与 MiSans

- `components/ui-kit/AxisRescaleCard.tsx` 保留了 [video-shotcraft 提交 cc4cdf4 的 AxisRescaleShockV2](https://github.com/vincentwei1021/video-shotcraft/blob/cc4cdf4/demos/data/chart-live-moves/AxisRescaleShockV2.tsx) 和 Fixtures 配色/标题样式，按 Apache License 2.0 使用；许可全文见 `presets/shotcraft/LICENSE`。修改限于内容 props、文字数字、粗体 MiSans 和字体加载，原布局与动画不变。
- `library/fonts/misans/MiSans-Heavy.otf` 为 MiSans 字体，权利归小米科技有限责任公司；此软件使用 MiSans 字体，原协议随附于 `library/fonts/misans/MiSans-License.txt`。

- `components/ui-kit/OptionSelectCard.tsx` 改编自 [video-shotcraft c05d484 的 ChipGridSingleSelectBlackout](https://github.com/vincentwei1021/video-shotcraft/blob/c05d484/demos/interaction/chip-grid-single-select-blackout/ChipGridSingleSelectBlackout.tsx) 以及同提交的 `demos/_fixtures/Motion.tsx`，按 Apache License 2.0 使用；全文见 `presets/shotcraft/LICENSE`。保留原外观和动画，修改为可复用的内容、3～5 项、选中索引、口播触发帧、MiSans 字体加载和末尾阅读停留。

- `components/ui-kit/CircleIrisTransition.tsx` 改编自 [video-shotcraft c05d484 的 CircleMatchIris](https://github.com/vincentwei1021/video-shotcraft/blob/c05d484/demos/transition/circle-match-iris/CircleMatchIris.tsx) 及同提交 `demos/_fixtures/Fixtures.tsx`，按 Apache License 2.0 使用；全文见 `presets/shotcraft/LICENSE`。保留原两页布局、配色和动画，修改为可替换文字、数据、口播触发帧、MiSans 加载和阅读停留。

## Shouzhuo SFX Skill

`skills/shouzhuo-sfx/` 原样收录 [Shouzhuo03/Shouzhuo-SFX-skill](https://github.com/Shouzhuo03/Shouzhuo-SFX-skill) 的 `shouzhuo-sfx/`，固定提交 `ef093457066554da4afbbdcc1d3f03b925de54ac`。MIT许可与版权完整保存在 [LICENSE](skills/shouzhuo-sfx/LICENSE)，逐文件来源与SHA256见 [UPSTREAM.json](skills/shouzhuo-sfx/UPSTREAM.json)。四引擎为零第三方Python依赖的程序合成，非录音素材；未收录上游下载演示WAV。本库集成规范单独记录，不修改上游Skill文件。


## 单一主角聚焦卡

`components/projects/UI-SpotlightHeroCard/` 改编自 video-shotcraft 的 spotlight-hero-card，适用 Apache-2.0；固定来源和修改说明见该目录的 `NOTICE-shotcraft.md`，许可证全文见 `LICENSE-shotcraft`。第三方工具品牌图标的来源与校验记录见该目录的 `image-sources.json`，代码许可不授予品牌素材权利。预览中的同步音效由 MIT 许可的 [Shouzhuo SFX](skills/shouzhuo-sfx/SKILL.md) 程序合成。

## 断笔成字揭晓卡

`components/projects/UI-StrokeSegmentBuild/` 改编自 video-shotcraft 的 stroke-segment-build 动作，Apache-2.0许可全文和改动说明随组件保留。拉丁字母和数字几何为新绘制；“行动”字形中心线来自固定版本的 [chanind/hanzi-writer-data](https://github.com/chanind/hanzi-writer-data)，原始数据及Arphic Public License完整保存在该目录`sources/`。组件代码许可不替代字形或MiSans字体的各自许可。动作音效由MIT许可的Shouzhuo SFX程序合成，源版本、时间表及SHA256随组件保留。

## UI-TextMaskTransition

Motion adapted from video-shotcraft text-as-mask, pinned by presets/shotcraft/reference-sources.json at 9d412d27146fea348d7c94b85bad686a082e8022 (Apache-2.0). New Chinese title artwork, FlowBg overlay, continuous destination and Shouzhuo SFX (MIT). See LICENSE-shotcraft and LICENSE-shouzhuo. Font: library/fonts/misans/MiSans-License.txt. Destination: UI-SpotlightHeroCard.

UI-RingWordmark: new implementation inspired by video-shotcraft logo-shrink-wordmark-lockup (Apache-2.0); synthesized Shouzhuo SFX (MIT). Brand marks from Lobe Icons and Devicon; chart from Lucide. See components/projects/UI-RingWordmark for sources and licenses.


## UI-NeonTripleMarquee

Motion inspired by video-shotcraft neon-triple-marquee, Apache-2.0. New Chinese examples use shared FlowBg and MiSans Heavy (license in assets/). Shouzhuo SFX is MIT. Original reference silent audio is excluded. Sources and SHA256 in source.json.


## Approved Shotcraft cards 23–25

UI-StripAwayOutro, UI-UiToSymbolMorph, UI-FlashFocus: video-shotcraft motion references, Apache-2.0; Shouzhuo generated SFX, MIT. Fonts remain under library/fonts licenses. Tool SVG source URLs and SHA256 are in each package sources.json; the Claude/Cursor marks remain their owners trademarks. UI layouts and conceptual flow symbol were authored for these examples.

## Approved Shotcraft cards 26–28

UI-BeatStepList, UI-ComicPanelSplit, UI-QuadParallel: motion references from video-shotcraft, Apache-2.0; synchronized Shouzhuo SFX, MIT. Font and icon licenses, source URLs, and checksums are retained in each component package. Brand marks remain the property of their respective owners; interface mockups are original illustrations.
