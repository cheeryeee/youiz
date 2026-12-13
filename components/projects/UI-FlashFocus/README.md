## 三次闪切定格 · 重点高光 `UI-FlashFocus`（2026-12-13 已确认）

什么时候用：工具推荐、提示词重点、首版成果、核心结论、核实后的重要数字、作品展示、比较后的最终选择、产品发布高光、名词或一句重点加重。

口播触发句示例：这次推荐的是Claude / 提示词里先讲清楚任务背景 / 先把第一版做出来 / 真正要记住的就是这个。

选用判断：要给一个已经明确的对象加重、把观众注意力钉在重点上时选它；普通关键词强调优先轻量文字卡，常规换章用转场卡。

不要用：整段平缓叙述或频繁重复强调；三张无关图片连续闪切；没有音效；未经核实的数字。单条正式视频通常只用一处高光。

保持动作：同一画面全景→卡片→重点，30/52/70f三次硬切并同步快门；白闪4f衰减、回落6f；闪前对焦预备，末次切后保持到180f（超过70f），不把硬切改成交叉淡化。

素材与改字：标题、重点、副标题、页脚、配图按口播替换；重点默认2–4汉字或短工具名。三个裁切必须来自同一对象，长字或配图需回验全景、卡片与特写，不出现半行残字。所有引用图片、截图、图表、视频和数据围绕当前口播在线查找，保留URL、时间和校验值；用户提供素材直接沿用。近期数字先核实发布时间和统计期，不加‘仅供参考’说明层。

背景与声音：保留已确认库内FlowBg橙红扩散背景（0.65），不加youiz作者logo，具体配色随主题和主片协调。默认180帧/6秒、30fps；已含Shouzhuo音效，不重复叠加。

[调用说明](README.md) · [演示](../../../docs/gallery/clips/ui-flashfocus.mp4)

## 调用

从本目录导入 `FlashFocus`，放入1920×1080、30fps、180帧的Sequence。`FlashFocusDemo`为540帧三种示例连播。

```tsx
<FlashFocus variant="prompt" />
<FlashFocus variant="result" content={{focus:'先验证',sub:'先用小任务验证结果'}} />
```

variant：tool, prompt, result。`content`可覆写examples中对应字段，未覆写字段沿用当前variant。`withSfx`默认true；外层统一混音时关闭；`sfxSrc`替换轨道；`backgroundOffsetFrames`可延续全片背景相位。不要直接拼18秒Demo充当每次调用。

## 素材准备

在仓库根目录执行：`python components/projects/UI-FlashFocus/prepare-assets.py <工程public目录>`。

默认复制完整MiSans Heavy、HarmonyOS Sans Medium，支持替换口播文字。`--demo-fonts`仅复制确认版用字子集，用于回归；新文案不要用此选项。内置字体名称Heavy/Body，FontFace加载门禁120秒。字体来源为library/fonts，保留其协议，MiSans协议随assets提供。

content.icon支持本地public路径、HTTP或data URL；优先把核实过的真实图标下载为稳定本地素材并登记来源。图标短名claude/cursor对应包内SVG。没有图片需求的文字或流程图元可按口播直接制作。

actions.json与sfx.cues.json使用18秒连播轴；assets中每个variant.wav已经切成对应6秒，默认内置相同音色和时点。此卡时点固定，实际剪辑通过Sequence起始帧对齐口播触发词；改变内部节奏要重新设计音效而非只拉伸WAV。

## 验收与出处

用户批准的九个示例每张18秒。H.264/AAC、1080p30、立体声48kHz，完整解码与非静音峰值在verification.json。发布前对入库源码抽开始/中间/终态帧并与验收视频比较；保留原卡已确认布局和动画，不另套通用标题样式。

参考video-shotcraft（Apache-2.0），见LICENSE-shotcraft和NOTICE-shotcraft.md；Shouzhuo为MIT，见LICENSE-shouzhuo。sources.json记录Claude/Cursor品牌图标来源。没有人声，不宣称完成对白混音验收。
