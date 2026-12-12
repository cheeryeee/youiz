# 给 GPT 的库说明（youiz）

把这一份连同 GitHub 链接一起发给 GPT。它讲的是：这个库是什么、画面必须遵守什么规则、能用哪些组件、每个组件长什么样、做个人站展示页时怎么排。

文字资料用 raw.githubusercontent 链接（总是最新）；视频和封面用 jsDelivr CDN 链接（适合网页播放，更新后最多 12 小时生效）。

## 1. 这是什么库

柚子 youiz 是一套口播视频组件库：每个组件是一个 Remotion React 组件。2026-12-09 更新：横屏 B-roll 顶部用 TopTitle，上英文小字下居中中文、两侧装饰，中文约 62px（1080p），重点黄其余白。FlowBg 黑底橙红渐变柔和、可见并流动；MediaFrame 图片圆角贴边、弹性弹出、当前项金色生长描边。原卡保留自身风格，按口播触发词出场。完整规则见 skills/youiz-remotion-output/references/production-standards.md。

- 仓库：https://github.com/cheeryeee/youiz （公开，`main` 分支）
- 组件目录（事实源）：https://raw.githubusercontent.com/cheeryeee/youiz/main/library/catalog.json
- 制作入口与硬规则：https://raw.githubusercontent.com/cheeryeee/youiz/main/skills/youiz-remotion-output/SKILL.md
- 设计规则：https://raw.githubusercontent.com/cheeryeee/youiz/main/skills/youiz-remotion-output/DESIGN.md
- 组件手册（每个组件的写法）：https://raw.githubusercontent.com/cheeryeee/youiz/main/skills/youiz-remotion-output/references/components.md
- 选组件指南：https://raw.githubusercontent.com/cheeryeee/youiz/main/skills/youiz-remotion-output/references/component-guide.md

## 2. 硬规则

1. **画面只能用 `status: "ready"` 的组件。** `reference`（REF4-*、shotcraft 卡）只是参考，`external`（Fred 的组件）不用。
2. **通用背景只使用 FlowBg 当前确认版：偏蓝黑底 `#080B12` 加可见但柔和的橙红流动渐变，高模糊、大范围扩散。** 默认强度 opacity=0.65（0–1），不再淡到看不见；用户确认的原卡保留原背景、布局和动画，不强制换底。
3. **独立标题白字 `#F5F5F3`，重要名词黄 `#E9B94F`。** 如“Codex 全流程使用教学”中只将 Codex 标黄。原卡内部配色不随之修改。
4. 顶部标题用 TopTitle 的紧凑粗体斜体 MiSans，上英文小字下中文；独立大字页可保留 AccentTitle。字幕用得意黑，不加额外解释、logo 或水印。真实图片用 MediaFrame，源宽高必须准确，边框不能套在有黑色留白的固定盒子上；中文用 UTF-8，交付前检查渲染乱码。
5. **不要自己写卡片、自己调颜色、自己写阴影或渐变**去替代已有组件。没有合适的就报告缺口。
6. 每个动作必须挂在一个口播触发词上；落位后至少停 1 秒。
7. 相邻两句不用同一个组件，同一组件全片不超过 3 次。

违反以上任何一条的画面都不算合格。

## 3. 能用的组件（全部 `ready`）

| 组件 | 用在哪 | 演示视频 | 封面 |
| --- | --- | --- | --- |
| UI-GlassCard | 并列列举 3–5 个同类名词，讲完就过 | https://cdn.jsdelivr.net/gh/cheeryeee/youiz@main/docs/gallery/clips/ui-glasscard.mp4 | https://cdn.jsdelivr.net/gh/cheeryeee/youiz@main/docs/gallery/clips/ui-glasscard.jpg |
| UI-SubtopicCards | 一个大类下有 2–5 个小类，后面要逐项展开 | https://cdn.jsdelivr.net/gh/cheeryeee/youiz@main/docs/gallery/clips/ui-subtopiccards.mp4 | https://cdn.jsdelivr.net/gh/cheeryeee/youiz@main/docs/gallery/clips/ui-subtopiccards.jpg |
| UI-StitchPlate | 一句要被读进去的金句、定义、结论；抛问题加水印 | https://cdn.jsdelivr.net/gh/cheeryeee/youiz@main/docs/gallery/clips/ui-stitchplate.mp4 | https://cdn.jsdelivr.net/gh/cheeryeee/youiz@main/docs/gallery/clips/ui-stitchplate.jpg |
| UI-ChromeCard | 并列几项带图标、序号、英文名；金=正在讲 | https://cdn.jsdelivr.net/gh/cheeryeee/youiz@main/docs/gallery/clips/ui-chromecard.mp4 | https://cdn.jsdelivr.net/gh/cheeryeee/youiz@main/docs/gallery/clips/ui-chromecard.jpg |
| UI-RankBars | 几个对象比数值大小、排名 | https://cdn.jsdelivr.net/gh/cheeryeee/youiz@main/docs/gallery/clips/ui-rankbars.mp4 | https://cdn.jsdelivr.net/gh/cheeryeee/youiz@main/docs/gallery/clips/ui-rankbars.jpg |
| UI-CameraFlight | 按顺序讲 2–5 步，讲到哪步飞哪张 | https://cdn.jsdelivr.net/gh/cheeryeee/youiz@main/docs/gallery/clips/ui-cameraflight.mp4 | https://cdn.jsdelivr.net/gh/cheeryeee/youiz@main/docs/gallery/clips/ui-cameraflight.jpg |
| UI-AccentTitle | 大号粗体 MiSans 标题，白字配黄色重要名词，无英文小字 | https://cdn.jsdelivr.net/gh/cheeryeee/youiz@main/docs/gallery/clips/ui-accenttitle.mp4 | https://cdn.jsdelivr.net/gh/cheeryeee/youiz@main/docs/gallery/clips/ui-accenttitle.jpg |
| UI-BackdropTitle | 标题放大当背景，讲这个标题下的细节时用 | https://cdn.jsdelivr.net/gh/cheeryeee/youiz@main/docs/gallery/clips/ui-backdroptitle.mp4 | https://cdn.jsdelivr.net/gh/cheeryeee/youiz@main/docs/gallery/clips/ui-backdroptitle.jpg |
| UI-RecedeStack | 新内容盖上来，上一句压暗退后 | https://cdn.jsdelivr.net/gh/cheeryeee/youiz@main/docs/gallery/clips/ui-recedestack.mp4 | https://cdn.jsdelivr.net/gh/cheeryeee/youiz@main/docs/gallery/clips/ui-recedestack.jpg |
| UI-FlowBg | 默认黑色微弱渐变，原卡保留各自背景 | https://cdn.jsdelivr.net/gh/cheeryeee/youiz@main/docs/gallery/clips/ui-flowbg.mp4 | https://cdn.jsdelivr.net/gh/cheeryeee/youiz@main/docs/gallery/clips/ui-flowbg.jpg |
| CURSOR-SITE | 整片案例，说明多场景怎么串 | https://cdn.jsdelivr.net/gh/cheeryeee/youiz@main/docs/gallery/clips/zhijian-cursor.mp4 | https://cdn.jsdelivr.net/gh/cheeryeee/youiz@main/docs/gallery/clips/zhijian-cursor.jpg |

所有视频都是 1920×1080、无音轨、可直接在网页里循环播放。

## 4. 做个人站展示页时

- 数据从 catalog.json 读，只取 `status: "ready"`；不要自己编卡片。
- 每张卡：标题 `name`、封面 `poster`、视频 `video`、时长 `duration`、标签 `tags`、分类。
- 视频用 `<video muted loop playsinline preload="none" poster="封面">`；鼠标悬停或滚进视口时播放，离开暂停；不要一打开就加载全部视频。
- 卡片 16:9，不裁切。
- **页面本身也照库的风格做**：偏蓝黑色底加非常微弱的橙色、红色渐变，低透明度、高模糊、大范围扩散；标题白色配黄色重要名词。不新增英文装饰、强彩色渐变或其他装饰。视频中的原卡保留其本来背景。
- 字体：标题用粗体 MiSans，英文同用 MiSans；不要用衬线字体做标题。

## 5. 常见错误

- 把 `REF4-*` 当组件做进页面或视频——它们没有源码。
- 为标题自动添加英文装饰小字，或把原卡强制改成统一黑底。
- 自己设计一套卡片样式去装视频。
- 视频全部自动播放、同时加载。
- 把卡片做成正方形或 4:3 裁掉画面。

## 默认动作音效 / Default motion SFX

新增固定时间轴动作音效默认先读 [Shouzhuo SFX Skill](../../skills/shouzhuo-sfx/SKILL.md)，MIT、零第三方Python依赖，程序合成而非录音素材。原声优先，主动作配声、装饰留白，select仅点睛且≤30%。CardSfx与新轨同一动作不重复；替换助手生成旧效果轨不授权删除其他原生声音。[集成用法](../../library/sfx/shouzhuo-workflow.md)。
