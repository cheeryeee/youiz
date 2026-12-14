# IconFieldCard

## 图标阵列点亮 `UI-IconFieldColorize`（2026-12-11 已确认，无logo版）

工具合集开场、中段分类引入、平台生态/集成规模展示，以及结尾将多个工具或功能收束为一个主题时使用。

不加 youiz 等作者品牌标识或水印；保留暖黑键帽图标阵列、灰阶铺满、四色横带波纹点亮、中央暗幕和两行标题入场。文字用粗体MiSans，前导白色、主题暖金色，按口播替换。

导入 `components/projects/UI-IconFieldColorize` 的 `IconFieldCard`。1920×1080 / 30fps，210帧 / 7秒，末段延长到两秒以上供阅读。通用图标表达功能集合；涉及具体工具/平台时，改为对应真实logo并核对素材来源，不能把装饰图标当成实际接入数量。禁止添加本人的 youiz 标识；库名不等于画面需要logo。

四种用法：工具合集开场如“AI工具这么多，小白该用哪些”；中段分类引入如“接下来讲AI能帮你做什么”；平台生态展示如接入应用、支持功能；结尾收束如“选对工具，比装得多更重要”。这些是候选场景，实际按口播对象和动作选择。

`title` 为第一行白色前导，默认“普通人必备的”；`highlight` 为第二行暖金主题，默认“5类AI工具”。`glyphs` 是 IconGlyph[]，每项函数接收颜色/镂空色，返回SVG子节点；默认五种图标对应写作、图像、视频、编程、办公。真实logo可返回 `<image href={staticFile('logos/app.svg')} x={0} y={0} width={24} height={24} preserveAspectRatio="xMidYMid meet" />`，不要拉伸。文字保持两行短句，长标题先精简再看关键帧。

示例：`<IconFieldCard title="普通人必备的" highlight="5类AI工具" />`。第0–48帧铺开，第66–96帧多道色波扫过，第124/132帧两行升起，最终居中停留；外层Sequence决定实际口播触发点。保留原快扫节奏，不能退成同帧硬翻或静态背景。

`sound` 默认true，内置轻量 sweep、soft-land 和 text-air；外层不得重复叠加同一音效。复制 library/fonts/misans 与 library/fonts/smiley-sans 到 public/fonts，执行 scripts/prepare_card_sfx.py 准备 public/sfx。依赖react、remotion（示例4.0.419），保留 LICENSE-shotcraft 与 NOTICE-shotcraft.md。原参考170帧，确认版210帧。无口播预览只验证音轨完整，实际成片仍需按人声校准。

预览：`docs/gallery/clips/ui-iconfieldcolorize.mp4`；封面同名jpg。用户最后修订要求去掉youiz，唯一入库示例为无logo版本。
