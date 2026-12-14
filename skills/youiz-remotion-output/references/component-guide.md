# 组件选择：口播内容 → 画面

做逐句动作表时读。这里只列 `ready` 组件；每个组件的写法见 [组件手册](components.md)。

## 1. 每帧画面分三层

| 层 | 内容 | 怎么定 |
| --- | --- | --- |
| 常驻层（最上） | `Subtitle` 字幕 | 全片常驻 |
| 画面层（中间） | 主播出镜，或一个 ready 组件 | **每句按第 2 节选** |
| 底层 | `FlowBg`，按需叠 `BackdropTitle` 或 `RecedeStack` 退后的上一句 | 整期默认 `FlowBg`，按第 3 节穿插 |

## 2. 内容信号 → 画面层组件

逐句读口播，从上往下匹配，命中第一条就停。

| 优先级 | 口播信号 | 例句 | 首选 | 备选 |
| --- | --- | --- | --- | --- |
| 1 | 引用真实材料、演示真实操作 | “你看这个公告”“点这里” | `MediaFrame` 包裹真实录屏 / 截图（等比贴边，放在 FlowBg 上） | — |
| 1a | 从列表／数据界面转入另一指标界面 | “再来看每年死亡的比率” | `CircleIrisTransition`（圆形展开换页） | — |
| 1b | 开头引出主题，正式主题在中央框逐字打出 | “今天来讲一个最容易被忽略的问题——如何完全发挥你的智能体百分百的实力” | `CollabTopicOpener`；前导单独按当前标题规范，六便签换相关文字 | 章节切换由主画面标题承接，不加左上角斜切标签 |
| 1c | 一组关联因素或内容的总览 | “关于最近纳斯达克的状况，有几个因素影响” | `OrbitRingTitleOpen`（中央主题、真实素材环绕） | 逐项详细讲解时转对应素材页或选项卡 |
| 2 | 按顺序讲 2–5 步 | “第一步…然后…最后” | `CameraFlight` | `ChromeCard` 编号流程卡一排 |
| 2a | 3～5 个选项、原因或要素，列举后开始解释某项 | “有五个原因…第一点，时间” | `OptionSelectCard`（讲哪项就选哪项，下方解释） | `SubtopicCards` |
| 3 | 一个大类下几个小类，后面逐项展开 | “需要三样：剧、观众、广告…先看剧” | `SubtopicCards` | — |
| 3a | 数据突然超出预期、某一天直接破顶 | “一月六号直接破顶了” | `AxisRescaleCard`（只改文字数字，MiSans 粗体） | — |
| 3b | 提到数据变化、涨跌或多项指标更新 | “这是中国股票各个板块的情况” | `CraneRiseReveal`（youiz、真实数据、数字计数和条形增长） | 不限股票，按口播查数 |
| 3c | 历史过程、衰败过程、进程发展或事件演变 | “这是一段关于曹操的时间线” | `ProcessLandscape`（每个节点旁一张圆角矩形图） | 按口播核实时间、事件、图源 |
| 3d | 中段展开一个大点、进入子内容或转场 | “下面讲小白需要的AI工具” | `FractureSection`（压暗图片、居中动态标题、飞散时渐隐） | 替换主题标题和图片，保持原比例 |
| 3e | 工具合集开场、中段分类、平台生态、结尾收束 | “小白该用哪些AI工具” | `IconFieldCard`（灰阶图标铺满、波纹点亮、两行主题） | 本卡无logo；按内容换图标/真实应用标识 |
| 4 | 比数值大小、排名 | “比四个平台加起来还多” | `RankBars` | — |
| 5 | 并列 3–5 个同类名词，说完就过 | “字幕、素材、动画、封面” | `GlassCard` 一排 | `ChromeCard` 特征行（带图标或英文名时） |
| 6 | 一句要被读进去的结论、定义、金句 | “先完成一次具体的交付” | `StitchPlate` | `AccentTitle` 加 `BackdropTitle` |
| 7 | 抛问题、悬念 | “那问题来了” | `StitchPlate watermark="?"` | — |
| 8 | 进入新章节 | “先看…”“接下来…” | 用与内容匹配的 ready 卡片或 `TopTitle` 承接 | — |
| 9 | 叙述、观点、情绪，没有具体名词或数字 | “你可能以为…” | 主播出镜 | `AccentTitle` 一句话 |

**OptionSelectCard / GlassCard / SubtopicCards / CameraFlight 怎么分**：
- 3～5 个要素，选中当前所讲项并在其下显示解释 → OptionSelectCard；讲第几项就选中第几项。
- 几项没有先后，这句说完就过 → GlassCard。
- 几项没有先后，但后面每项都要展开讲 → SubtopicCards。
- 几项有先后顺序 → CameraFlight。

**库里没有的表达**（价格卡、资金流向、前后对比、截图高亮等）：先查 `presets/shotcraft/INDEX.md` 和 [旧信号对照表](legacy-signal-table.md) 看别人怎么表达，然后在动作表里标“缺口”，报告给用户。不要拿 `reference` 条目直接顶上。

## 3. 底层怎么穿插

- 默认且唯一的通用背景：`FlowBg` 偏蓝黑底、可见但柔和的橙红流动渐变，低透明度、高模糊、大范围扩散；原卡保留自己的背景，旧通用背景已移除。
- 顶部标题：`TopTitle`，英文小字在上、中文居中在下、左右装饰，1080p 中文约 62px，关键词黄其余白；独立大字页保留 AccentTitle。详见 [固化规范](production-standards.md)。
- 连续 2 句以上讲同一个标题下的内容：按需加 `BackdropTitle`（黑底上白色，透明度 0.08–0.1）。
- 这句是上一句的延续（然后、接着、比如、这里面）：用 `RecedeStack` 把上一句压到后面。
- 换章节：不用退后，直接切。

## 4. 全片配比

- 相邻两句不用同一个组件。
- 同一组件全片不超过 3 次；`CameraFlight`、`SubtopicCards` 这类讲结构的组件全片默认只出现一次，再讲到同一结构就换一种表达。
- SubtopicCards 跨句反复回到同一张卡点亮，算一次。
- 主播出镜不超过全片时长的 40%。
- 每 6–10 秒至少换一次画面层。

## 5. 动作表格式

| 句号 | 开始 | 结束 | 口播 | 触发词 | 画面对象和动作 | 组件 | 候选与取舍 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 03 | 5.80 | 12.00 | 第一步，先选题 | 第一步 | 三张步骤卡在空间里，相机飞到第一张 | CameraFlight | 选 CameraFlight：有先后；不选 GlassCard：没有顺序感 |

章节切换直接标在对应的起始句，不另配角标。

**原卡保留例外**：`AxisRescaleCard` 保留用户截图中的浅灰背景、白色卡片和原版动画，只改文字数字及粗体 MiSans；该卡不套用第 3 节的 FlowBg、全屏重排或沙色海报主题。

**要素单选原卡例外**：`OptionSelectCard` 保留用户确认的浅灰背景、黑白选项及原动效；仅替换标题、3～5 个选项和下方内容，统一粗体 MiSans。索引与触发帧按口播设置，不套用 FlowBg、橙色或其他标题样式，不加水印和额外小字。

**圆形转场原卡例外**：`CircleIrisTransition` 用于两界面之间的转场，保留原列表页、深灰圆环页和同心圆扩张动画；只改原文字数据，统一粗体 MiSans，触发时刻对齐口播。此卡第二页允许原深灰整屏，不套用 FlowBg、统一橙色或其他标题字体，不增加 logo、水印或额外解释层。


## 已确认卡片补充

| 口播情况 | 组件 |
| --- | --- |
| 两句相反或两个方面 | T05s |
| 固定句子突出一个东西的某个方面 | UI-AvatarBracketCarousel |
| 四要素合成一个，或属于同一功能 | UI-BezierSourceConvergeMerge |
| 一个对象有八个子集/多种用法 | UI-ClonerDepthEcho |

以上组件及其他卡片默认带声音；参考 `library/sfx/README.md`，不能重复叠加外部音效。


## 数据变化 · 拉升揭示全局 `UI-CraneRiseReveal`（2026-12-11 已确认）

口播提到数据变化时即可选用，不限股票；按口播对象上网核实数据、统计口径、日期、单位和来源。

保留瓷白舞台、钴蓝追踪行、原窗口布局、特写拉升至全局、逐行洗光和运动模糊；logo 为 youiz；数字可见计数、条形同步增长，最终落在真实数据；不加“仅供参考”等解释性文字。

从 `components/projects/UI-CraneRiseReveal` import `CraneRiseReveal`，传入 `data`（`SectorDataset`）。可修改 title、eyebrow、tabs、searchLabel、nameLabel、levelLabel、changeLabel、directionLabel、barLabel、amountLabel 及原数据字段；默认仍为已确认的股票实例。字段 turnoverYi 是条形/数值列，其他主题须统一数据单位并同步改 amountLabel。涨跌百分比和方向必须反映真实变化，不能用一次快照编造历史走势。当前布局 12 行，追踪第 10 行；更多数据应分镜，不挤缩原布局。

1920×1080 / 30fps；动作基准 165 帧，确认示例 195 帧（6.5 秒），末段保留读数时间。数字和 KPI 必须在可见时段计数，条形同步增长；不允许只移动镜头、数字静止。改变口播时重新对齐触发帧并检查可读性。

声音由组件内 CardSfx 管理（轻扫、逐行数据点、落定、UI 轻点），避免重复叠加；先运行 `scripts/prepare_card_sfx.py` 将所需音效准备到当前项目 public/sfx。复制 library/fonts/misans 和 library/fonts/smiley-sans 到 public/fonts 相应目录，确保粗体 MiSans 实际加载。依赖 react、remotion、@remotion/motion-blur（示例为 4.0.419）。保留组件目录的 LICENSE-shotcraft / NOTICE-shotcraft.md。

确认预览：`docs/gallery/clips/ui-cranerisereveal.mp4`；数据与来源在组件目录 example-data.json 和 research/。实例是 2026-12-11 午间新浪行业分类，48 行业中展示 12 行业，15 涨 33 跌。后续使用应按口播重新查数，不自动沿用这份快照。


## 过程发展 · 节点圆角配图 `UI-ProcessLandscape`（2026-12-11 已确认）

口播展示历史过程、衰败过程、进程发展或事件演变时选用；按口播上网核实节点和时间。

每个节点文字旁各配一张矩形圆角图片，图片与节点一起出现、随镜头透视缩放；保留原暗场、黄绿流线、支流汇入、景深、标签立杆和前飞运镜。标识用 youiz、文字用粗体 MiSans。

直接 import `components/projects/UI-ProcessLandscape` 的 `ProcessLandscape`。1920×1080 / 30fps，360 帧 / 12 秒；原动作拉长至10秒，末段2秒供阅读。适合讲时间线、历史进程、盛衰变化、阶段发展；不是仅作抽象品牌开场。每个节点必须独立配图，不能只在大标题旁放一张总图。

`nodes` 使用 `LabelSpec[]`：trib/u 为沿用原支流的定位；id 为年份或阶段，note 为事件，appear 为原版180帧时间轴的出现帧（实际输出帧约除以0.6），image 为 public/images 下的文件名，caption 标明配图对象。默认四个槽位已验证，修改内容可沿用 DEFAULT_PROCESS_NODES 的 trib/u/appear；不要凭空加密节点。`eyebrow/title/subtitle` 可替换；sound 默认开启，组件内置音效，外层不得重复叠加。

图片是节点文字旁的横向矩形，104×78 基准尺寸、10px 圆角，并随该节点透视缩放。优先真实人物、地点、史料图；查明出处与许可，保存原始来源。无确切年份应明确标注，不能按出场顺序编造历史先后；不能拿相关人物像冒充没有可靠画像的当事人。例中关羽像对应杜氏事件的相关人物，写本图对应何晏著述，缩略图内均标明实际对象。

复制组件 assets/images 到当前项目 public/images；复制 library/fonts/misans 和 library/fonts/smiley-sans 到 public/fonts 对应子目录；用 scripts/prepare_card_sfx.py 准备 public/sfx。依赖 react、remotion（示例4.0.419）。原版授权文件、图片许可及史料来源随组件保留。默认示例研究与原文见组件 research/，图像裁切仅用于构图。

预览：`docs/gallery/clips/ui-processlandscape.mp4`。四个节点为纳张济遗孀、张绣反叛、纳杜氏、纳尹氏；前三段男女关系加一次反叛后续，不能说成四次外遇；尹氏年份未载。首、中、末关键帧和完整解码已检查。


## 碎片章节过渡 `UI-FractureSection`（2026-12-11 已确认）

视频中段进入一个大点、准备展开其下小内容时使用，也可作转场；标题根据视频主题或当前口播内容替换。

默认压暗图片，中央粗体 MiSans 标题分行上浮、去模糊并淡入；碎片散开时文字同步渐隐。保留原暗场、25块碎片聚合/飞散与运动模糊，图片保持原比例。

导入 `components/projects/UI-FractureSection` 的 `FractureSection`。1920×1080 / 30fps，210帧 / 7秒。默认标题“三分钟搞懂\n小白需要的AI工具”；传 `title` 替换，用换行控制两行居中。`imageSrc` 接受 staticFile() 返回值或图片 URL，`imageAspect` 必须传原图宽/高，默认396/345；`imageDim` 默认0.58。宽图在380×230设计框内完整显示，不拉伸。标题优先两行短句，需留足阅读时间；长标题先改写或重新断行并检查关键帧。

第86/93帧两行依次入场，第163–190帧随碎片消散渐隐，最后清空。保持默认动画节奏；外层 Sequence 控制口播触发点。`sound` 默认true，内置 sweep、soft-land、text-air，外部不要重复叠加。无口播演示只验证音轨完整，实际成片需校准音效低于人声。

复制 assets/images 到项目 public/images，library/fonts/misans 与 library/fonts/smiley-sans 到 public/fonts 对应目录，执行 scripts/prepare_card_sfx.py 准备 public/sfx。依赖 react、remotion、@remotion/motion-blur（演示4.0.419）。保留 LICENSE-shotcraft 与 NOTICE-shotcraft.md。示例图片来自用户上传，来源及校验值见 image-source.json；后续按内容替换素材。

用法：`<FractureSection title={'三分钟搞懂\n小白需要的AI工具'} imageSrc={staticFile('images/user-original.png')} imageAspect={396/345} />`。

已确认预览：`docs/gallery/clips/ui-fracturesection.mp4`。已检查标题保持、飞散中的渐隐和结束清空，并通过完整解码。


## 图标阵列点亮 `UI-IconFieldColorize`（2026-12-11 已确认，无logo版）

工具合集开场、中段分类引入、平台生态/集成规模展示，以及结尾将多个工具或功能收束为一个主题时使用。

不加 youiz 等作者品牌标识或水印；保留暖黑键帽图标阵列、灰阶铺满、四色横带波纹点亮、中央暗幕和两行标题入场。文字用粗体MiSans，前导白色、主题暖金色，按口播替换。

导入 `components/projects/UI-IconFieldColorize` 的 `IconFieldCard`。1920×1080 / 30fps，210帧 / 7秒，末段延长到两秒以上供阅读。通用图标表达功能集合；涉及具体工具/平台时，改为对应真实logo并核对素材来源，不能把装饰图标当成实际接入数量。禁止添加本人的 youiz 标识；库名不等于画面需要logo。

四种用法：工具合集开场如“AI工具这么多，小白该用哪些”；中段分类引入如“接下来讲AI能帮你做什么”；平台生态展示如接入应用、支持功能；结尾收束如“选对工具，比装得多更重要”。这些是候选场景，实际按口播对象和动作选择。

`title` 为第一行白色前导，默认“普通人必备的”；`highlight` 为第二行暖金主题，默认“5类AI工具”。`glyphs` 是 IconGlyph[]，每项函数接收颜色/镂空色，返回SVG子节点；默认五种图标对应写作、图像、视频、编程、办公。真实logo可返回 `<image href={staticFile('logos/app.svg')} x={0} y={0} width={24} height={24} preserveAspectRatio="xMidYMid meet" />`，不要拉伸。文字保持两行短句，长标题先精简再看关键帧。

示例：`<IconFieldCard title="普通人必备的" highlight="5类AI工具" />`。第0–48帧铺开，第66–96帧多道色波扫过，第124/132帧两行升起，最终居中停留；外层Sequence决定实际口播触发点。保留原快扫节奏，不能退成同帧硬翻或静态背景。

`sound` 默认true，内置轻量 sweep、soft-land 和 text-air；外层不得重复叠加同一音效。复制 library/fonts/misans 与 library/fonts/smiley-sans 到 public/fonts，执行 scripts/prepare_card_sfx.py 准备 public/sfx。依赖react、remotion（示例4.0.419），保留 LICENSE-shotcraft 与 NOTICE-shotcraft.md。原参考170帧，确认版210帧。无口播预览只验证音轨完整，实际成片仍需按人声校准。

预览：`docs/gallery/clips/ui-iconfieldcolorize.mp4`；封面同名jpg。用户最后修订要求去掉youiz，唯一入库示例为无logo版本。


# 隔壁的大柚 · 水面倒影片尾 `UI-LetterspaceWaterOutro`

2026-12-11 用户确认并授权上传。

固定片尾：整条视频口播结束后，在结尾末端播放一次。 用户最终将用途从过渡动画改为固定片尾，之前讨论的开场、自我介绍后、第一句停顿处等场景不再采用。

英文 GE BI DE DA YOU、中文隔壁的大柚居中两行同步轮廓描画；保留暮色湖景、水面镜像、轻微动态波纹、模糊与向下渐隐。5秒，不用于开场、自我介绍后或中途转场。

导入 `components/projects/UI-LetterspaceWaterOutro` 的 `LetterspaceMaterialize`，在口播结束帧开始一个150帧的 Sequence，并把总视频时长延长150帧。1920×1080、30fps；第16帧开始描画，第80帧完成，随后停留。原片不是自动叠在口播上的透明素材，此组件为全屏片尾。

实例：`<Sequence from={narrationEndFrame} durationInFrames={150}><LetterspaceMaterialize /></Sequence>`。

当前文字锁定为 GE BI DE DA YOU / 隔壁的大柚，无额外youiz水印。文字为MiSans Heavy生成的SVG字形轮廓描边，不是原参考的单线骨架。字形已内置于glyph-paths.json，修改文字需通过generate_glyph_paths.py重新生成所需字符并核对排版；不能只替换字符串。保留库中MiSans字体的许可。

倒影以y=640为镜像轴，共享描画进度，确定性噪声产生动态水波，下方逐渐隐去。依赖react/remotion，示例Remotion4.0.419；Polish/fonts工具件如需加载字体，复制library/fonts/misans及smiley-sans到public/fonts。

预览没有设计音效，按成片结尾音乐安排，不自动补音效。素材与源码保留LICENSE-shotcraft和NOTICE-shotcraft.md。

预览：docs/gallery/clips/ui-letterspacewateroutro.mp4。


# 重点图文卡 · 魔术甩牌揭晓 `UI-MagicianCardFlourish`

2026-12-11 用户确认v2并授权入库。口播提出重点内容时，用图文卡片揭晓对象或主题，例如“本期我们学——这个”“重点是这个”。图片结合口播在网上寻找，文字按本次口播提炼。

保留星芒、弧线旋转飞入、居中定格；卡片向右倾斜约10°，定格后两次流光，镜头缓慢轻推约1.8%。

**场景配色规范：**用户主片背景以橙色为主。实际放进视频时，卡面、星芒、流光、背光与相邻场景协调调色；具体颜色由主题、配图、对比度及场景决定，不固定为示例蓝色，也不强制每次用纯橙色。 当前蓝色预览仅保留本次确认的效果；未来制作橙色主片时主动选择协调方案并看真实关键帧，不把“保留原卡”解释为锁死蓝色。

导入 `components/projects/UI-MagicianCardFlourish` 的 `MagicianCardFlourish`。默认218帧 / 30fps（约7.27秒），含32帧“本期我们学——”前导；实际口播已经说完前导句时用 `showIntro={false}`，为186帧 / 6.2秒，用外层 `Sequence from={thisWordFrame}` 对齐“这个”等触发词，不能把示例的32帧当作每条口播的固定时间。

`imageSrc` 可用本地 `staticFile()` 图片或可访问URL；离线制作优先下载并记录来源。`imagePosition` 控制配图裁切位置；`titleLines` 为两行短标题；`subtitle`、`tag`、`footer`、`backLabel`、`introText` 均按口播替换。当前默认标题为“AI如何 / 赚钱”，配图为电脑工作的实拍；它表达工作场景，不能当作收益截图或AI产品界面。仅使用与口播有关的文字，不添加作者水印。

`theme` 支持 `midnight`（本次蓝色预览）和 `ember`（协调橙色主片的暖色起点）；`look` 与 `palette` 可按场景覆盖。必须统一卡面、卡背、文字强调、星芒、落定描边、两次流光和舞台，不只换背景；配色不能对原始实拍图片统一施加色相滤镜。`ember` 是可选起点，不是强制规范。

```tsx
<Sequence from={thisWordFrame} durationInFrames={186}>
  <MagicianCardFlourish showIntro={false} theme="ember"
    imageSrc={staticFile('images/topic.jpg')}
    titleLines={['AI 如何', '赚钱']} subtitle="把 AI 用在实际工作中"
    footer={['内容创作', '服务交付']} backLabel="AI" />
</Sequence>
```

无前导的局部时间：0–12帧星芒，9–57帧飞行，第57帧定格；65–91与106–132帧流光；57–185帧缓推。含前导版各加32帧；本次定格89帧、流光97–123和138–164帧。右倾在飞行末段平滑达到10°，避免落地跳角；光圈同角度。画面安全边距已留给右倾与微推，改尺寸后重新检查末帧。

依赖react、remotion、@remotion/motion-blur（示例4.0.419）。复制本目录 `assets/images/laptop-work.jpg` 到工程 `public/images/magician/laptop-work.jpg`；或传自己的 `imageSrc`。字体复制 `library/fonts/misans` 和 `library/fonts/smiley-sans` 到 `public/fonts`，保留字体许可。参考源码保留 LICENSE-shotcraft 和 NOTICE-shotcraft.md；配图独立来源见 image-source.json。

本次批准预览为无设计音效的视觉版本；实际成片按库现有声音规范选择并校准音效，不重复叠加原声，不将本预览当作已通过人声混音检查。预览与实际配色版本分别核验。

预览：`docs/gallery/clips/ui-magiciancardflourish.mp4`，封面同名jpg。


## 环形因素总览 `UI-OrbitRingTitleOpen`（2026-12-12 已确认）

因素总览、关联内容、工具合集、课程内容、平台生态或案例集合；口播说到“有几个因素影响”“这些内容相互关联”等总览句时触发，中央主题、周围展示对应素材。经济政治等内容同样适用。

保留卡身正向、椭圆公转、近大远小及远处压暗失焦、环展开、中心标题逐字解糊和强调色横扫。图文及卡数随口播替换；默认六卡8秒，不把总览当作逐项讲解或涨跌归因。

主片背景以橙色为主，卡面、标题强调和舞台与主题及相邻场景协调调色；本次暖橙为已确认示例，具体颜色按场景决定，不强制锁定。

所有此前已收录及以后制作的卡片，图片、截图、图表和视频均按当前口播在线寻找真实对应素材，用户提供的明确原素材可沿用。近期新闻与数据记录原URL、发布日期、统计期和校验值；按口播提炼文字，不增加“仅供参考”等解释贴片。

导入 `components/projects/UI-OrbitRingTitleOpen` 的 `OrbitRingTitleOpen`。默认1920×1080、30fps、240帧，纳斯达克示例资料截至2026-12-09；之后制作重新核实数据，不把六个观察维度写成已证实导致某日涨跌的原因。用外层 `Sequence from={triggerFrame}` 对齐实际口播，主题、图文、数量、配色及内部时间参数见[组件说明](../../../components/projects/UI-OrbitRingTitleOpen/README.md)。

预览：`docs/gallery/clips/ui-orbitringtitleopen.mp4`，封面同名jpg。批准的是已展示的视觉版本；实际成片按全局声音规范处理，本预览不作为人声混音验收。


## 单一主角聚焦卡 `UI-SpotlightHeroCard`（2026-12-12 已确认）

从多个工具、产品、候选项、功能、案例或人物中突出一个对象，例如“这么多 AI 工具，我们先看 Claude”。图片、品牌图标按当前口播在线查找并保存来源，文字随内容替换，不添加作者 logo。

默认纯白 #ffffff，外层舞台和页面平面均为纯白；无全屏暖光、颗粒、体积光柱或染色，焦点由邻卡透明度引导。保留主卡材质、阴影、侧向推进、弹起悬浮、金色两圈轮廓扫描及贴回收尾，不套用通用 FlowBg 或橙色背景。

默认 1920×1080、30fps、228 帧（前导48帧＋动作180帧，7.6秒）。`showIntro={false}` 为180帧；用外层 `Sequence from={triggerFrame}` 对齐实际口播。默认开启 Shouzhuo 七动作同步音效，不重复叠加 CardSfx；无口播示例未验证对白混音。参数、素材路径及复用方式见[组件说明](../../../components/projects/UI-SpotlightHeroCard/README.md)。

## 断笔揭晓卡 `UI-StrokeSegmentBuild`（2026-12-12 已确认）

口播先铺垫、再揭晓工具名、核心概念或步骤数量时使用，例如“今天要用的工具是——Claude”“真正拉开差距的是——行动”“其实只要——3步”。保留零散笔画跨字乱序点亮、短暂停顿、关键笔画最后补齐及完整答案升亮；不要把它做成逐字打字或普通描边。答案需是观众可识别的短词或数字，不在揭晓前显示完整暗字、答案编号或提前泄露答案的副题。

默认直接叠在库内原版 `FlowBg opacity={0.65}` 上：黑底、柔和橙红扩散缓慢流动；答案暖橙色，不加演示分类标签、横线、额外面板或作者logo。文字按当次口播替换，数字是事实数据时在线核对来源；示例“03步”只是演示流程。默认工具名CLAUDE，另有“行动”“03步”两种示例；替换答案要生成对应真实字形的分段路径，不能只改提示文字，中文保持正确笔画和许可来源。

单次默认1920×1080、30fps、180帧（6秒）。12–72帧跨字点亮，86/93/99帧补关键段，105–113帧完整揭晓，114帧后副题出现，末尾保留阅读停留；外层 `Sequence from={triggerFrame}` 对齐口播。轻推1.8%于150帧停止。三种示例合并18秒仅供选型，实际使用按口播选其中一种。

导入 `components/projects/UI-StrokeSegmentBuild` 的 `StrokeSegmentBuild`，使用前执行目录内 `prepare-assets.py --public-dir <工程>/public`。内置Shouzhuo同步音效：每段7次轻点击与1次揭晓确认，不重复叠加CardSfx；`withSfx={false}` 可交由统一混音。无口播预览未校准对白混音，改动作时序后重新配声。可复用props、字形和许可见[组件说明](../../../components/projects/UI-StrokeSegmentBuild/README.md)。预览：`docs/gallery/clips/ui-strokesegmentbuild.mp4`。

## 主题字穿入 · 文字视频遮罩 `UI-TextMaskTransition`（2026-12-12 已确认）

切换大主题、进入小节或步骤、句末换镜、口播接实操、观点接案例、切换时间或对象、开场入题或进入总结。按口播的语义和停顿选位置，整条视频都能用，不必每个停顿都加。主题字取自前一句关键词或下一节主题，如“AI工具”“实操”“第一步”。涉及真实图片、视频或数据时，结合口播在线查找并核实来源。

外层用库内 FlowBg（0.65），字里直接播放下一幕；55–79 帧加速放大到全屏，下一幕从第 0 帧连续播放，不能重启。示例接第 16 张纯白 Claude 聚光卡，共 7.6 秒。保留原声，穿入只加一次 Shouzhuo 转场声，无作者 logo。调用及换字见 components/projects/UI-TextMaskTransition/README.md。

## 光环收缩 · 图标与名称揭晓 `UI-RingWordmark`（2026-12-13 已确认）

工具介绍、公司或品牌切换、开源项目推荐、系列栏目片头。也可用于人物介绍、产品发布、平台推荐和专题切换。光环收缩为图标，向左让位，名称逐字出现，最后带出一句用途或问题。按口播在线查找并核实图标、图片与信息，光色随主题调整，不加作者 logo。默认库内 FlowBg（0.65）。按口播选一段，4.9 秒；四段连播仅为演示。内置 Shouzhuo 同步音效，不重复叠加。调用见 components/projects/UI-RingWordmark/README.md。


## 三行霓虹跑马灯 `UI-NeonTripleMarquee`（2026-12-13 已确认）

话题切换、进入实操、时间跳转、进入总结；也可用于三个问题预告、并列观点、章节提纲、阶段推进或情绪递进。按口播选择三组短词，保留三行反向滚动与交替点亮。库内 FlowBg 0.65，无作者 logo。单次 5 秒，音效使用 Shouzhuo，不重复叠加。四段演示：工具／方法／变现；打开／跟做／完成；过去／现在／未来；重点／记住／行动。调用见 components/projects/UI-NeonTripleMarquee/README.md。


## 界面逐层退场 · 操作完成收束 `UI-StripAwayOutro`（2026-12-13 已确认）

什么时候用：网站发布、方案发送、成片导出等终结性操作；教程完成大步骤后回到口播、章节收束、产品演示最后交付、操作过程转最终结果。

口播触发句示例：最后点一下发布 / 方案整理好，直接发出去 / 现在导出最终成片 / 操作完成，我们来看结果。

选用判断：画面要从复杂界面收回一个最终结果时选它；多项内容聚合总览用合影卡，工具名揭晓用界面变标志。

不要用：普通保存、随手确认或每次点击；操作尚未完成；同一片尾重复多次收场。它不自动替代既定的水面倒影片尾。

保持动作：点击42f；外围到中心46f起错峰蒸发；按钮最后保留、66–88f迁到屏心并放大；99–111f按钮淡出；112f起结果标题出现，留足停读。

素材与改字：按钮、项目名、画布内容、侧栏项目、设置标签和结果标题随口播替换。按钮须是发布、发送或导出等终结性动作。默认示意编辑器不可冒充对应产品真实截图。所有引用图片、截图、图表、视频和数据围绕当前口播在线查找，保留URL、时间和校验值；用户提供素材直接沿用。近期数字先核实发布时间和统计期，不加‘仅供参考’说明层。

背景与声音：保留已确认库内FlowBg橙红扩散背景（0.65），不加youiz作者logo，具体配色随主题和主片协调。默认180帧/6秒、30fps；已含Shouzhuo音效，不重复叠加。

[调用说明](../../../components/projects/UI-StripAwayOutro/README.md) · [演示](../../../docs/gallery/clips/ui-stripawayoutro.mp4)


## 界面变标志 · 工具与概念揭晓 `UI-UiToSymbolMorph`（2026-12-13 已确认）

什么时候用：先讲能力再揭晓工具、从代码问题进入实操、案例结束揭晓背后的产品、切换工具章节、把具体操作归纳成概念、栏目或项目名称出现。

口播触发句示例：能帮你理清思路的就是它 / 接下来打开Cursor演示 / 这些操作串起来，就是工作流 / 这个方法背后的工具就是。

选用判断：要表达刚才的界面属于哪个工具或概念时选它；只报名字可用RingWordmark；保留操作完结因果用界面逐层退场。

不要用：画面元素与揭晓对象没有语义关系；变形中再叠复杂解释；把自制概念图形冒充官方品牌标志。

保持动作：A式34–46f翻薄，46f最薄帧换实体、弹簧撑开，72f起让位、78f起名字逐字对焦。B式24f发送，27f文字飞离、35f输入框几何收缩，66/83f图元错峰落位，116f让位、122f名称出现。

素材与改字：名称、副标题、提示语、起始chat/code界面和目标图标按口播替换。默认workflow是自制概念图形；新品牌使用查证过的真实logo。名称保持简短，长名须检查逐字收尾及居中；不要直接扭曲品牌标志。所有引用图片、截图、图表、视频和数据围绕当前口播在线查找，保留URL、时间和校验值；用户提供素材直接沿用。近期数字先核实发布时间和统计期，不加‘仅供参考’说明层。

背景与声音：保留已确认库内FlowBg橙红扩散背景（0.65），不加youiz作者logo，具体配色随主题和主片协调。默认180帧/6秒、30fps；已含Shouzhuo音效，不重复叠加。

[调用说明](../../../components/projects/UI-UiToSymbolMorph/README.md) · [演示](../../../docs/gallery/clips/ui-uitosymbolmorph.mp4)


## 三次闪切定格 · 重点高光 `UI-FlashFocus`（2026-12-13 已确认）

什么时候用：工具推荐、提示词重点、首版成果、核心结论、核实后的重要数字、作品展示、比较后的最终选择、产品发布高光、名词或一句重点加重。

口播触发句示例：这次推荐的是Claude / 提示词里先讲清楚任务背景 / 先把第一版做出来 / 真正要记住的就是这个。

选用判断：要给一个已经明确的对象加重、把观众注意力钉在重点上时选它；普通关键词强调优先轻量文字卡，常规换章用转场卡。

不要用：整段平缓叙述或频繁重复强调；三张无关图片连续闪切；没有音效；未经核实的数字。单条正式视频通常只用一处高光。

保持动作：同一画面全景→卡片→重点，30/52/70f三次硬切并同步快门；白闪4f衰减、回落6f；闪前对焦预备，末次切后保持到180f（超过70f），不把硬切改成交叉淡化。

素材与改字：标题、重点、副标题、页脚、配图按口播替换；重点默认2–4汉字或短工具名。三个裁切必须来自同一对象，长字或配图需回验全景、卡片与特写，不出现半行残字。所有引用图片、截图、图表、视频和数据围绕当前口播在线查找，保留URL、时间和校验值；用户提供素材直接沿用。近期数字先核实发布时间和统计期，不加‘仅供参考’说明层。

背景与声音：保留已确认库内FlowBg橙红扩散背景（0.65），不加youiz作者logo，具体配色随主题和主片协调。默认180帧/6秒、30fps；已含Shouzhuo音效，不重复叠加。

[调用说明](../../../components/projects/UI-FlashFocus/README.md) · [演示](../../../docs/gallery/clips/ui-flashfocus.mp4)


## 节拍列表 · 能力、流程与表达 `UI-BeatStepList`（2026-12-14 已确认）

什么时候用：适合口播连续列举能力、功能、判断标准；预告有先后顺序的流程；对照同一内容的几种表达风格；概览阶段、章节或关键词。词条简短、逐拍跟口播，停留时间按实际语速调整。

口播触发句：分别是…… / 可以分成几步 / 接下来按这个流程 / 同一个意思也可以换种表达。

不要用：不适合长句说明、无停顿的持续滚动或需要逐字阅读的资料。

保留动作：固定胶囊接住逐拍上移的词条；胶囊、词色和背景颜色同步变化；末项留出阅读时间。

改字与素材：按口播替换引导语、词条、标题和说明；词条应精简，数量和节拍需跟口播一致。按当前口播在线查找并核实外部资料，保留来源。

默认库内FlowBg橙红扩散，不加作者Logo；单次6秒，内置Shouzhuo同步音效。

[组件与用途](../../../components/projects/UI-BeatStepList/README.md) · [独立演示](../../../docs/gallery/clips/ui-beatsteplist.mp4)


## 漫画斜分格 · 全貌、细节与结果 `UI-ComicPanelSplit`（2026-12-14 已确认）

什么时候用：适合介绍同一个工具或产品的全貌、操作细节和关键结果；讲一个案例的问题、处理过程与成果；教程先展示全局，再放大关键步骤；历史人物或事件围绕同一主体切换相关素材。

口播触发句：先看整体 / 关键就在这里 / 来看这个案例 / 最后得到的结果是。

不要用：不适合把互不相关的主题硬塞进同一组三格，也不适合密集解释复杂事实。

保留动作：三格斜边错峰进入，素材保持同一主题，末格斜边吞屏后落到标题停读。

改字与素材：替换三格标签、主体素材、标题和说明；需要真实图片时围绕口播在线查找并保留来源。示例中的任务界面是自绘示意，不是产品实录。按当前口播在线查找并核实外部资料，保留来源。

默认库内FlowBg橙红扩散，不加作者Logo；单次6秒，内置Shouzhuo同步音效。

[组件与用途](../../../components/projects/UI-ComicPanelSplit/README.md) · [独立演示](../../../docs/gallery/clips/ui-comicpanelsplit.mp4)


## 四宫格并行 · 多任务与多视角 `UI-QuadParallel`（2026-12-14 已确认）

什么时候用：适合快速总览内容创作、软件开发、资料研究等多任务流程；展示项目中资料、编辑、验证、交付等并行窗口；介绍一个事件的多个维度；回顾协作分工或阶段进展。

口播触发句：与此同时 / 分四个方向来看 / 几件事一起推进 / 先看整个流程。

不要用：不适合四格都放长篇文字、高强度动作，或在没有事实依据时暗示多个工具真实同步自动运行。

保留动作：四格同时出现，各自有轻微动作，主要变化错峰发生；最后留白停读。

改字与素材：按口播替换四格标题、内容与界面元素。涉及现实事件、数字或图片时先查找核实来源；示例界面均为自绘示意。按当前口播在线查找并核实外部资料，保留来源。

默认库内FlowBg橙红扩散，不加作者Logo；单次6秒，内置Shouzhuo同步音效。

[组件与用途](../../../components/projects/UI-QuadParallel/README.md) · [独立演示](../../../docs/gallery/clips/ui-quadparallel.mp4)
