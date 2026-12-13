## 界面逐层退场 · 操作完成收束 `UI-StripAwayOutro`（2026-12-13 已确认）

什么时候用：网站发布、方案发送、成片导出等终结性操作；教程完成大步骤后回到口播、章节收束、产品演示最后交付、操作过程转最终结果。

口播触发句示例：最后点一下发布 / 方案整理好，直接发出去 / 现在导出最终成片 / 操作完成，我们来看结果。

选用判断：画面要从复杂界面收回一个最终结果时选它；多项内容聚合总览用合影卡，工具名揭晓用界面变标志。

不要用：普通保存、随手确认或每次点击；操作尚未完成；同一片尾重复多次收场。它不自动替代既定的水面倒影片尾。

保持动作：点击42f；外围到中心46f起错峰蒸发；按钮最后保留、66–88f迁到屏心并放大；99–111f按钮淡出；112f起结果标题出现，留足停读。

素材与改字：按钮、项目名、画布内容、侧栏项目、设置标签和结果标题随口播替换。按钮须是发布、发送或导出等终结性动作。默认示意编辑器不可冒充对应产品真实截图。所有引用图片、截图、图表、视频和数据围绕当前口播在线查找，保留URL、时间和校验值；用户提供素材直接沿用。近期数字先核实发布时间和统计期，不加‘仅供参考’说明层。

背景与声音：保留已确认库内FlowBg橙红扩散背景（0.65），不加youiz作者logo，具体配色随主题和主片协调。默认180帧/6秒、30fps；已含Shouzhuo音效，不重复叠加。

[调用说明](README.md) · [演示](../../../docs/gallery/clips/ui-stripawayoutro.mp4)

## 调用

从本目录导入 `StripAwayOutro`，放入1920×1080、30fps、180帧的Sequence。`StripAwayOutroDemo`为540帧三种示例连播。

```tsx
<StripAwayOutro variant="video" />
<StripAwayOutro content={{button:'交付作品',end:'作品，交付完成'}} />
```

variant：website, proposal, video。`content`可覆写examples中对应字段，未覆写字段沿用当前variant。`withSfx`默认true；外层统一混音时关闭；`sfxSrc`替换轨道；`backgroundOffsetFrames`可延续全片背景相位。不要直接拼18秒Demo充当每次调用。

## 素材准备

在仓库根目录执行：`python components/projects/UI-StripAwayOutro/prepare-assets.py <工程public目录>`。

默认复制完整MiSans Heavy、HarmonyOS Sans Medium，支持替换口播文字。`--demo-fonts`仅复制确认版用字子集，用于回归；新文案不要用此选项。内置字体名称Heavy/Body，FontFace加载门禁120秒。字体来源为library/fonts，保留其协议，MiSans协议随assets提供。

content.icon支持本地public路径、HTTP或data URL；优先把核实过的真实图标下载为稳定本地素材并登记来源。图标短名claude/cursor对应包内SVG。没有图片需求的文字或流程图元可按口播直接制作。

actions.json与sfx.cues.json使用18秒连播轴；assets中每个variant.wav已经切成对应6秒，默认内置相同音色和时点。此卡时点固定，实际剪辑通过Sequence起始帧对齐口播触发词；改变内部节奏要重新设计音效而非只拉伸WAV。

## 验收与出处

用户批准的九个示例每张18秒。H.264/AAC、1080p30、立体声48kHz，完整解码与非静音峰值在verification.json。发布前对入库源码抽开始/中间/终态帧并与验收视频比较；保留原卡已确认布局和动画，不另套通用标题样式。

参考video-shotcraft（Apache-2.0），见LICENSE-shotcraft和NOTICE-shotcraft.md；Shouzhuo为MIT，见LICENSE-shouzhuo。sources.json记录Claude/Cursor品牌图标来源。没有人声，不宣称完成对白混音验收。
