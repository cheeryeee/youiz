## 界面变标志 · 工具与概念揭晓 `UI-UiToSymbolMorph`（2026-12-13 已确认）

什么时候用：先讲能力再揭晓工具、从代码问题进入实操、案例结束揭晓背后的产品、切换工具章节、把具体操作归纳成概念、栏目或项目名称出现。

口播触发句示例：能帮你理清思路的就是它 / 接下来打开Cursor演示 / 这些操作串起来，就是工作流 / 这个方法背后的工具就是。

选用判断：要表达刚才的界面属于哪个工具或概念时选它；只报名字可用RingWordmark；保留操作完结因果用界面逐层退场。

不要用：画面元素与揭晓对象没有语义关系；变形中再叠复杂解释；把自制概念图形冒充官方品牌标志。

保持动作：A式34–46f翻薄，46f最薄帧换实体、弹簧撑开，72f起让位、78f起名字逐字对焦。B式24f发送，27f文字飞离、35f输入框几何收缩，66/83f图元错峰落位，116f让位、122f名称出现。

素材与改字：名称、副标题、提示语、起始chat/code界面和目标图标按口播替换。默认workflow是自制概念图形；新品牌使用查证过的真实logo。名称保持简短，长名须检查逐字收尾及居中；不要直接扭曲品牌标志。所有引用图片、截图、图表、视频和数据围绕当前口播在线查找，保留URL、时间和校验值；用户提供素材直接沿用。近期数字先核实发布时间和统计期，不加‘仅供参考’说明层。

背景与声音：保留已确认库内FlowBg橙红扩散背景（0.65），不加youiz作者logo，具体配色随主题和主片协调。默认180帧/6秒、30fps；已含Shouzhuo音效，不重复叠加。

[调用说明](README.md) · [演示](../../../docs/gallery/clips/ui-uitosymbolmorph.mp4)

## 调用

从本目录导入 `UiToSymbolMorph`，放入1920×1080、30fps、180帧的Sequence。`UiToSymbolMorphDemo`为540帧三种示例连播。

```tsx
<UiToSymbolMorph variant="cursor" />
<UiToSymbolMorph variant="claude" content={{name:'工具名',icon:'materials/verified-logo.svg',desc:'按口播提炼用途'}} />
```

variant：claude, cursor, workflow。`content`可覆写examples中对应字段，未覆写字段沿用当前variant。`withSfx`默认true；外层统一混音时关闭；`sfxSrc`替换轨道；`backgroundOffsetFrames`可延续全片背景相位。不要直接拼18秒Demo充当每次调用。

## 素材准备

在仓库根目录执行：`python components/projects/UI-UiToSymbolMorph/prepare-assets.py <工程public目录>`。

默认复制完整MiSans Heavy、HarmonyOS Sans Medium，支持替换口播文字。`--demo-fonts`仅复制确认版用字子集，用于回归；新文案不要用此选项。内置字体名称Heavy/Body，FontFace加载门禁120秒。字体来源为library/fonts，保留其协议，MiSans协议随assets提供。

content.icon支持本地public路径、HTTP或data URL；优先把核实过的真实图标下载为稳定本地素材并登记来源。图标短名claude/cursor对应包内SVG。没有图片需求的文字或流程图元可按口播直接制作。

actions.json与sfx.cues.json使用18秒连播轴；assets中每个variant.wav已经切成对应6秒，默认内置相同音色和时点。此卡时点固定，实际剪辑通过Sequence起始帧对齐口播触发词；改变内部节奏要重新设计音效而非只拉伸WAV。

## 验收与出处

用户批准的九个示例每张18秒。H.264/AAC、1080p30、立体声48kHz，完整解码与非静音峰值在verification.json。发布前对入库源码抽开始/中间/终态帧并与验收视频比较；保留原卡已确认布局和动画，不另套通用标题样式。

参考video-shotcraft（Apache-2.0），见LICENSE-shotcraft和NOTICE-shotcraft.md；Shouzhuo为MIT，见LICENSE-shouzhuo。sources.json记录Claude/Cursor品牌图标来源。没有人声，不宣称完成对白混音验收。
