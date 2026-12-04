# 给 GPT 的库说明（youiz）

把这一份连同 GitHub 链接一起发给 GPT。它讲的是：这个库是什么、画面必须遵守什么规则、能用哪些组件、每个组件长什么样、做个人站展示页时怎么排。

## 1. 这是什么库

柚子 youiz 是一套口播视频组件库：每个组件是一个 Remotion React 组件，统一浅色流动背景、统一字体和配色，按口播里的触发词出场。

- 仓库：https://github.com/cheeryeee/youiz （公开，分支 `docs/require-library-reuse`）
- 组件目录（事实源）：https://cdn.jsdelivr.net/gh/cheeryeee/youiz@docs/require-library-reuse/library/catalog.json
- 设计规则：https://cdn.jsdelivr.net/gh/cheeryeee/youiz@docs/require-library-reuse/library/DESIGN.md
- 组件用法：https://cdn.jsdelivr.net/gh/cheeryeee/youiz@docs/require-library-reuse/library/ui-kit/README.md
- 选组件指南：https://cdn.jsdelivr.net/gh/cheeryeee/youiz@docs/require-library-reuse/skills/youiz-remotion-output/COMPONENT-GUIDE.md

## 2. 硬规则

1. **画面只能用 `status: "ready"` 的组件。** `reference`（REF4-*、shotcraft 卡）只是参考，`external`（Fred 的组件）不用。
2. **背景只用浅色流动渐变（FlowBg），不用黑底、深灰底、纯白平底。** 深色只出现在卡片里。
3. **主色橙 `#F07A1A`**（深色卡上用 `#FFC48A`），墨色 `#1d1d22`。一屏只有一处橙色重点。
4. 字体：大标题玄宗体、标题/卡片阿里妈妈数黑体、字幕得意黑、英文 HarmonyOS Sans。不要换字体，不要用系统默认字体做标题。
5. **不要自己写卡片、自己调颜色、自己写阴影或渐变**去替代已有组件。没有合适的就报告缺口。
6. 每个动作必须挂在一个口播触发词上；落位后至少停 1 秒。
7. 相邻两句不用同一个组件，同一组件全片不超过 3 次。

违反以上任何一条的画面都不算合格。

## 3. 能用的组件（全部 `ready`）

| 组件 | 用在哪 | 演示视频 | 封面 |
| --- | --- | --- | --- |
| UI-GlassCard | 并列列举 3–5 个同类名词，讲完就过 | https://cdn.jsdelivr.net/gh/cheeryeee/youiz@docs/require-library-reuse/docs/gallery/clips/ui-glasscard.mp4 | https://cdn.jsdelivr.net/gh/cheeryeee/youiz@docs/require-library-reuse/docs/gallery/clips/ui-glasscard.jpg |
| UI-SubtopicCards | 一个大类下有 2–5 个小类，后面要逐项展开 | https://cdn.jsdelivr.net/gh/cheeryeee/youiz@docs/require-library-reuse/docs/gallery/clips/ui-subtopiccards.mp4 | https://cdn.jsdelivr.net/gh/cheeryeee/youiz@docs/require-library-reuse/docs/gallery/clips/ui-subtopiccards.jpg |
| UI-StitchPlate | 一句要被读进去的金句、定义、结论；抛问题加水印 | https://cdn.jsdelivr.net/gh/cheeryeee/youiz@docs/require-library-reuse/docs/gallery/clips/ui-stitchplate.mp4 | https://cdn.jsdelivr.net/gh/cheeryeee/youiz@docs/require-library-reuse/docs/gallery/clips/ui-stitchplate.jpg |
| UI-ChromeCard | 并列几项带图标、序号、英文名；金=正在讲 | https://cdn.jsdelivr.net/gh/cheeryeee/youiz@docs/require-library-reuse/docs/gallery/clips/ui-chromecard.mp4 | https://cdn.jsdelivr.net/gh/cheeryeee/youiz@docs/require-library-reuse/docs/gallery/clips/ui-chromecard.jpg |
| UI-RankBars | 几个对象比数值大小、排名 | https://cdn.jsdelivr.net/gh/cheeryeee/youiz@docs/require-library-reuse/docs/gallery/clips/ui-rankbars.mp4 | https://cdn.jsdelivr.net/gh/cheeryeee/youiz@docs/require-library-reuse/docs/gallery/clips/ui-rankbars.jpg |
| UI-ChapterTitle | 进入新章节，一章一色，常驻左上 | https://cdn.jsdelivr.net/gh/cheeryeee/youiz@docs/require-library-reuse/docs/gallery/clips/ui-chaptertitle.mp4 | https://cdn.jsdelivr.net/gh/cheeryeee/youiz@docs/require-library-reuse/docs/gallery/clips/ui-chaptertitle.jpg |
| UI-CameraFlight | 按顺序讲 2–5 步，讲到哪步飞哪张 | https://cdn.jsdelivr.net/gh/cheeryeee/youiz@docs/require-library-reuse/docs/gallery/clips/ui-cameraflight.mp4 | https://cdn.jsdelivr.net/gh/cheeryeee/youiz@docs/require-library-reuse/docs/gallery/clips/ui-cameraflight.jpg |
| UI-AccentTitle | 页面上的大标题 | https://cdn.jsdelivr.net/gh/cheeryeee/youiz@docs/require-library-reuse/docs/gallery/clips/ui-accenttitle.mp4 | https://cdn.jsdelivr.net/gh/cheeryeee/youiz@docs/require-library-reuse/docs/gallery/clips/ui-accenttitle.jpg |
| UI-BackdropTitle | 标题放大当背景，讲这个标题下的细节时用 | https://cdn.jsdelivr.net/gh/cheeryeee/youiz@docs/require-library-reuse/docs/gallery/clips/ui-backdroptitle.mp4 | https://cdn.jsdelivr.net/gh/cheeryeee/youiz@docs/require-library-reuse/docs/gallery/clips/ui-backdroptitle.jpg |
| UI-RecedeStack | 新内容盖上来，上一句压暗退后 | https://cdn.jsdelivr.net/gh/cheeryeee/youiz@docs/require-library-reuse/docs/gallery/clips/ui-recedestack.mp4 | https://cdn.jsdelivr.net/gh/cheeryeee/youiz@docs/require-library-reuse/docs/gallery/clips/ui-recedestack.jpg |
| UI-FlowBg | 所有画面的底，浅色流动渐变 | https://cdn.jsdelivr.net/gh/cheeryeee/youiz@docs/require-library-reuse/docs/gallery/clips/ui-flowbg.mp4 | https://cdn.jsdelivr.net/gh/cheeryeee/youiz@docs/require-library-reuse/docs/gallery/clips/ui-flowbg.jpg |
| CURSOR-SITE | 整片案例，说明多场景怎么串 | https://cdn.jsdelivr.net/gh/cheeryeee/youiz@docs/require-library-reuse/docs/gallery/clips/zhijian-cursor.mp4 | https://cdn.jsdelivr.net/gh/cheeryeee/youiz@docs/require-library-reuse/docs/gallery/clips/zhijian-cursor.jpg |

所有视频都是 1920×1080、无音轨、可直接在网页里循环播放。

## 4. 做个人站展示页时

- 数据从 catalog.json 读，只取 `status: "ready"`；不要自己编卡片。
- 每张卡：标题 `name`、封面 `poster`、视频 `video`、时长 `duration`、标签 `tags`、分类。
- 视频用 `<video muted loop playsinline preload="none" poster="封面">`；鼠标悬停或滚进视口时播放，离开暂停；不要一打开就加载全部视频。
- 卡片 16:9，不裁切。
- **页面本身也照库的风格做**：浅色流动底（可以 CSS 复刻：`linear-gradient(135deg,#EDEFF5,#F4EFE8 55%,#EAEFF4)` 加几团模糊色块）、深色卡片放在浅底上、橙色 `#F07A1A` 只做强调。不要黑底、不要紫色渐变、不要玻璃拟态以外的装饰。
- 字体：标题用得意黑或思源黑体粗体，正文用系统黑体；不要用衬线字体做中文标题。

## 5. 常见错误

- 把 `REF4-*` 当组件做进页面或视频——它们没有源码。
- 用黑底展示视频。
- 自己设计一套卡片样式去装视频。
- 视频全部自动播放、同时加载。
- 把卡片做成正方形或 4:3 裁掉画面。
