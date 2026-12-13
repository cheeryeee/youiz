## 光环收缩 · 图标与名称揭晓 `UI-RingWordmark`（2026-12-13 已确认）

工具介绍、公司或品牌切换、开源项目推荐、系列栏目片头。也可用于人物介绍、产品发布、平台推荐和专题切换。光环收缩为图标，向左让位，名称逐字出现，最后带出一句用途或问题。按口播在线查找并核实图标、图片与信息，光色随主题调整，不加作者 logo。默认库内 FlowBg（0.65）。按口播选一段，4.9 秒；四段连播仅为演示。内置 Shouzhuo 同步音效，不重复叠加。调用见 components/projects/UI-RingWordmark/README.md。

在仓库根目录运行 `python components/projects/UI-RingWordmark/prepare-assets.py ./public`。从本目录导入 RingWordmark；1920×1080，30fps，单次 147 帧，外层 Sequence 对准口播。RingWordmarkDemo 为 588 帧连播。

- variant：claude（工具）、openai（公司）、blender（开源项目）、chart（中文栏目）。
- title、subtitle、iconSrc、color：短名称、一句说明、图标 URL 和主题色。自定义图标默认保留原色；mono 可指定白色剪影。请检查长标题是否超出画幅。
- withSfx 默认为 true；sfxSrc 可替换单段音轨。动作时间见 actions.json 与 ring.cues.json，按连播顺序每段减去对应的 4.9 秒偏移。无口播的展示版。
- 第 3–39 帧光环收束，32–42 帧换标，51–70 帧左移，65–92 帧逐字出现，92–110 帧副标题显现。
- 字体使用库内 MiSans Heavy 和 HarmonyOS Sans Medium，沿用原协议。图标 URL 与 SHA256 见 sources.json；品牌归相应权利人。走势图标来自 Lucide，见 LICENSE-lucide。
