---
name: youiz-remotion-output
description: "柚子 youiz 口播视频制作的唯一日常入口。用于把口播稿、录音和素材变成逐句动作表、真实组件关键帧和完整 Remotion 视频，以及局部返修；用户授权时也负责按固定设计规则新做组件并入库。参考视频复刻走 skills/video-breakdown。"
metadata:
  display_name: youiz 口播视频
---

# youiz 口播视频

用户明确选择「定格动画」「撕纸拼贴」「AI 焦虑同款」时，转到独立风格 [youiz-stopmotion-collage](../youiz-stopmotion-collage/SKILL.md)。该风格的分层素材、背景、文字与相机规则由其 Skill 决定，不套用下方常规 FlowBg 与每句卡片布局。普通操作教程仍按录屏优先规范制作。

取用组件前先核对 `origin/main` 最新的 [`library/catalog.json`](../../library/catalog.json) 和 [`DESIGN.md`](DESIGN.md)。旧工作树、项目副本或缓存中的组件若已从主分支移除，即使本地仍可导入也禁止使用。

## 教程类视频先保留录屏

口播音效按 [音效使用规范](references/narration-sfx.md) 选声与混音：音效随具体动作和信息落点触发，人声优先，同一动作不重复叠声。

叙事配乐跟随本期口播内容、情绪和画面，按 [叙事配乐与留白](references/narrative-audio.md) 确定是否入乐、选曲和退场。

**2026-12-14 用户确认重点聚焦版：录屏为主，重点区域保持原亮度，外围压暗并圈选或描边；必要的库内卡片叠在录屏上随口播演示。** 具体实现、声音、验收及素材归档见 [教程录屏与重点聚焦规范](references/tutorial-recording-focus.md)。本条覆盖旧的每句切独立卡片、相邻句必须换组件等通用要求。

**2026-12-13 用户最新要求：教程类视频以真实录屏为主，在录屏基础上加重点标注、局部放大和必要说明，尽量少调用卡片。** 能靠录屏讲清的操作不要改成独立卡片；只有确需卡片的部分才进入下方组件候选与复用流程。本条优先于旧的每句选组件要求。用户稍后会补充具体做法，先不固定比例或效果。详见 [教程类视频规范](references/production-standards.md#教程类视频录屏优先2026-12-13-用户最新要求)。

## 先守住组件库

**画面只能准确复用 `status: "ready"` 的组件，或在它们的源码上改。默认禁止脱离组件库原创。** 只有用户当次明确说“这段可以原创”才例外；“直接做”“不用等我确认”不等于原创授权。

`catalog.json` 里每条组件带 `status`：

| status | 是什么 | 能不能做进片子 |
| --- | --- | --- |
| `ready` | `components/ui-kit/` 的通用组件、`components/projects/` 里用户自己的整片案例 | **能**，直接 import |
| `reference` | `REF4-*` 参考视频拆解、`presets/shotcraft/` 镜头卡 | 不能，只能借手法 |
| `external` | Fred 的组件（T01j、T03g 等），另一套设计语言 | 不能用于新片 |

**默认允许“场景级改写”**：
- 每段场景代码可以为本期重写：改文字、数量、尺寸、时序，去掉组件自带的入场，把两个组件的动作组合成一段。
- 底层必须照用：`FlowBg`、`fonts.ts` 的字体、`chrome.tsx` 的配色令牌、组件自带的阴影和圆角、`Subtitle`；声音默认走Shouzhuo SFX，兼容CardSfx/Sfx（同一动作不重复）。不手写近似值。
- 每个场景文件第一行注释写明用了哪个组件。

**2026-12-09 最新画面规则**：横屏 B-roll 顶部用 `TopTitle`，英文小字在上、中文居中在下、左右金色装饰；中文约 62px（1080p），重要词黄、其余白，禁止沿用 148px 大字。真实图片用 `MediaFrame`，圆角贴原图边界、弹性入场、灰边与当前项金色生长描边。背景 `FlowBg` 使用可见但柔和的橙红扩散流动渐变。原卡保留自身布局、背景与声音。完整要求与示例见 [本期固化规范](references/production-standards.md)，其中要求覆盖旧的极淡背景、禁止英文和禁止弹跳规则。

**仍然禁止**：自己写的临时卡片、把 `reference` 条目当成品、违反 [DESIGN.md](DESIGN.md) 第 3 节的写法。

没有合适组件就在动作表里标“缺口”，写清要什么动作，报告给用户，不擅自退成原创文字页。

`presets/shotcraft/demos/` 与 `lib/` 是可选参考源码，默认不检出。需要原卡实现时先在仓库根目录运行 `python scripts/reference_sources.py`，按固定提交及校验和恢复，再阅读镜头卡中的原路径。镜头卡、用户确认规则和所有 ready 组件始终可直接使用。

所有已收录及未来卡片的图片、截图、图表和视频，均按当前口播对象在线查找并记录来源；经济政治等内容同样适用。用户明确提供的素材直接沿用。近期新闻与数据核对发布日和统计期，详见 [素材查找规范](references/production-standards.md)。

## 每段先看候选，再定画面

AI 常见问题是只用熟悉的两三个组件，或者直接写大字页。每个需要画面的句子按这个顺序做，不跳步：

1. 写下这句画面里**看得见的对象和动作**（例如“三个步骤依次被点到，最后看全貌”），不是照抄旁白。
2. 按 [组件选择](references/component-guide.md) 的对照表找 2–3 个 `ready` 候选。
3. 逐个看候选的演示视频（`catalog.json` 的 `video` 字段）和用法（[组件手册](references/components.md)），再决定。动作表里记录选了哪个、为什么不选另外两个。
4. 都不合适：换个说法再查（拆成“对象 + 动作”），仍然没有就报告缺口。

口播在讲什么 → 先试哪个（起点，不是固定搭配）：

| 口播在讲 | 先试 |
| --- | --- |
| 连续列举能力、流程词或表达风格 | `BeatStepList`：固定胶囊逐拍接词，词色与背景同拍变化；适合短词列表，18秒三例演示，调用与限制见组件README |
| 同一工具、案例或事件从全貌推进到细节和结果 | `ComicPanelSplit`：三格斜切、末格吞屏；同一主体多尺度展示，18秒三例演示，避免混放无关主题 |
| 四项相关工作、协作任务或事件维度并行总览 | `QuadParallel`：四宫格错峰展示任务与结果；不暗示未经证实的真实同步自动化，18秒三例演示 |
| 一句结论、定义、金句 | `StitchPlate`；抛问题加 `watermark="?"` |
| 按顺序讲 2–5 步 | `CameraFlight`（讲到哪步飞哪张）；步骤要逐个展开讲时用 `SubtopicCards` |
| 3～5 个选项或要素，开始具体讲某一项 | `OptionSelectCard`，所讲项反黑，下方显示解释 |
| 并列列举 3–5 个同类 | `GlassCard` 一排 |
| 几项各有图标、序号、英文名 | `ChromeCard`（card 竖卡 / bar 横条） |
| 历史过程、衰败过程、进程发展 | `ProcessLandscape`；每个节点文字旁独立配圆角矩形图片，按口播核实资料 |
| 比数值大小、排名 | `RankBars` |
| 从列表／数据页过渡到另一指标页 | `CircleIrisTransition`，同心圆扩张换页 |
| 中段进入一个大点、展开子内容或转场 | `FractureSection`：图片默认压暗、标题居中动态入场、碎片消散时文字同步渐隐；标题按主题替换 |
| 进入新章节 | 优先查看 `FractureSection` 等适合当前场景的 ready 组件；不要添加左上角斜切章节标签 |
| 页面大标题 | `AccentTitle` |
| 一组关联因素、经济政治等主题的素材总览 | `OrbitRingTitleOpen`：中央主题，真实素材沿椭圆公转、卡身保持正向；按口播网上找图文，主题和配色按场景调整 |
| 主题切换、小节或句末换镜、口播接实操或案例 | `TextMaskTransition`：取口播关键词，字内透出下一幕并放大穿入；保留下一幕原声和连续播放 |
| 网站发布、方案发送、成片导出等终结性操作；教程完成大步骤后回到口播、章节收束、产品演示最后交付、操作过程转最终结果。 | `StripAwayOutro`：界面逐层退场 · 操作完成收束，默认6秒，保留确认动作与同步音效；用途、触发句和限制见组件README |
| 先讲能力再揭晓工具、从代码问题进入实操、案例结束揭晓背后的产品、切换工具章节、把具体操作归纳成概念、栏目或项目名称出现。 | `UiToSymbolMorph`：界面变标志 · 工具与概念揭晓，默认6秒，保留确认动作与同步音效；用途、触发句和限制见组件README |
| 工具推荐、提示词重点、首版成果、核心结论、核实后的重要数字、作品展示、比较后的最终选择、产品发布高光、名词或一句重点加重。 | `FlashFocus`：三次闪切定格 · 重点高光，默认6秒，保留确认动作与同步音效；用途、触发句和限制见组件README |
| 三组短词切换话题、进入实操、时间跳转或总结 | `NeonTripleMarquee`：三行反向滚动并交替点亮，默认5秒，带同步音效 |
| 工具、品牌、开源项目或栏目名称揭晓 | `RingWordmark`：主题色光环收缩换标，名称逐字显现，副标题收尾；4.9 秒，含同步音效 |
| 铺垫后揭晓工具名、核心概念或步骤数量 | `StrokeSegmentBuild`：笔画乱序点亮，关键段最后补齐；默认库内FlowBg橙红流动背景，答案按口播生成真实字形分段，内置Shouzhuo同步音效，不加作者logo |
| 提出重点、揭晓“这个”图文内容 | `MagicianCardFlourish`：按口播找图和提炼文字，右倾约10°、两次流光、微弱缓推；配合橙色主片协调调色，具体颜色按场景决定，示例蓝色不锁死 |
| 整条视频口播结束后的固定片尾 | `LetterspaceMaterialize`（UI-LetterspaceWaterOutro）：隔壁的大柚中英双行同步描画、水面动态倒影，5秒，仅在末端播放一次，不用于开场或中途转场 |
| 工具合集开场、中段分类引入、平台生态、结尾收束 | `IconFieldCard`：图标阵列波纹点亮、两行居中标题；不加youiz等logo，图标按内容替换 |
| 视频开头引出主题，破折号后的主题在中框打字 | `CollabTopicOpener`；前导按当前库标题规范，六便签换相关文字，可去logo或用youiz |
| 连续几句讲同一个标题下的内容 | `BackdropTitle` 垫底 |
| 这句是上一句的延续（然后、接着、比如） | `RecedeStack`，旧内容压暗退后 |
| 字幕 / 背景 / 音效 | `Subtitle` / `FlowBg` / `Sfx`，每期都用 |

## 默认协作顺序

**口播稿 / 录音 → 逐句时间轴 → 逐句动作表（每句的触发词和组件）→ 用户选方向 → 真实组件关键帧 → 用户确认 → 完整视频 → 局部返修。**

- 时间轴、触发词和 Remotion 音画同步写法：[制作流程与音画同步](references/workflow-and-av-sync.md)。
- 交付前检查：[交付门禁](references/delivery-gate.md)。动作表和关键帧都要过。
- 新做组件（用户授权时）：[新做组件流程](references/new-component-workflow.md)。

## 只读当前阶段需要的

| 阶段 | 读 |
| --- | --- |
| 拿到稿子，做动作表 | 本文、[组件选择](references/component-guide.md) |
| 写场景代码（先读 [最新固化规范](references/production-standards.md)） | [组件手册](references/components.md)、[DESIGN.md](DESIGN.md) 第 2 节 |
| 对齐口播、渲染 | [制作流程与音画同步](references/workflow-and-av-sync.md) |
| 交付前 | [交付门禁](references/delivery-gate.md) |
| 新做组件 | [新做组件流程](references/new-component-workflow.md)、[DESIGN.md](DESIGN.md) |
| 想借参考视频的手法 | `presets/shotcraft/INDEX.md`、[旧信号对照表](references/legacy-signal-table.md)（只作手法参考） |

## 输出

- 1920×1080 横屏或 1080×1920 竖屏，按用户要求；30fps；H.264 / AAC。
- 按口播与镜头决定是否使用 BGM，遵守已确认的声音方案，人声优先；所有卡片默认进行声音设计，主动作配声、装饰留白：按文字、卡片材质、数据、转场和合拢动作分别选声；pop/swipe/merge 只是动作分类，不限定音色。保留自带声音、不重复叠加，实际混音始终低于人声；后续可自行上网选用合适素材。新增效果先读 `skills/shouzhuo-sfx/SKILL.md` 并按源码生成actions.json；下载素材兼容路线才运行 `scripts/prepare_card_sfx.py --output <工程>/public/sfx`。密集动画按叙事节流或成组配声。
- 在相邻场景间尽量轮换使用不同的 ready 卡片组件；只有组件数量不足或场景表达确实需要时才重复组件。不要使用用户已弃用的左上角斜切章节标签。
- 用户提供的制作素材统一按稳定 ID 归档到独立仓库 [youiz-materials](https://github.com/cheeryeee/youiz-materials)，本地使用同级的 `../youiz-materials/`；不再写入本仓库。索引记录名称、别名、标签、来源、SHA256、版本关系和 usedIn 场景；图片原件随该仓库 Git 保存，完整视频与口播放在该仓库的素材 Release。检索和追加约定见其 [README](https://github.com/cheeryeee/youiz-materials/blob/main/README.md)，本机来源绝对路径只进 ignored provenance 文件。工程 `public/materials/` 仅作为渲染工作副本。
- 预览：`npx remotion studio src/index.ts --port=3123 --no-open`，在 Croli 内置浏览器打开给用户看。

**用户确认的原卡例外**：`OptionSelectCard` 按其手册保留原浅灰底、黑白选项、布局和动画，只替换标题、3～5 个选项和下方解释，全部用粗体 MiSans；讲第几项选中第几项。对此卡不套用 FlowBg、橙色或其他标题字体，不加 logo、水印、额外小字。

**圆形转场原卡例外**：`CircleIrisTransition` 保留用户确认的浅灰列表页、深灰指标页、同心圆扩张和圆环读数动画，文字用粗体 MiSans。只改原文字数据、口播触发帧和前后停留；原第二页深灰整屏为明确例外，不套用 FlowBg、橙色或其他标题字体，不加 logo、水印及额外小字。


## 声音优先级与音量（2026-12-08 用户修订）

- 自带音效优先：保留原音轨、音色和时点，不覆盖、不重复叠加。先审听、标记已有声音，再只补缺失动作。禁止为了统一而删除原 Sfx。
- 按对象与动作选声，不能每张卡片套同一套：文字用短轻敲击或轻空气声；卡片按材质用软弹出、纸片声；数据用 UI 轻点；转场用轻 whoosh；合拢用独立低沉落定声。字幕和背景不逐字配声。
- card-cues.json 每个动作指定 sound，action 只表示动作种类。保留关键弹出和最终合拢的落点；密集事件可节流、成组或留白，避免叠加变响。
- 每期测量实际口播及各音色：Shouzhuo SFX 在 actions.json 调整各动作增益，兼容 CardSfx 时使用 `CardSfxProvider mix={...}` 校准。活跃语音期间音效通常低 12～18 dB，清楚可闻且人声优先。旧的 0.025～0.045 固定增益不能直接作为验收依据；为重叠音效留峰值余量，避免重复 ducking，并检查实际混音削波。CardSfx 示例见 `projects/claude-tool-choice-2026-12-11/src/audio.ts`。无口播预览不得宣称已验证相对人声音量。
- 离线混音默认完整保留有声音轨；只有显式 --add-to-native 才能在保留原立体声/口播的基础上补已确认缺失的点。--replace-audio 只可用于已核实为本工具生成的旧效果轨，禁止对原生音效或人声使用。
- 新增固定时间轴动作音效默认读取 `skills/shouzhuo-sfx/SKILL.md`：MIT、零第三方Python依赖，程序合成而非录音素材。特殊材质或引擎范围外的声音可在线检索并核对许可。已有16种下载音效与CardSfx兼容，来源见 `library/sfx/card-sources.json`。
- 后续制作音效可由执行者自行到音效网站或 GitHub 检索、挑选和下载，不必逐个等待用户提供链接或确认；不局限于本轮 16 种或这三个来源。先核对已有声音与实际动作，再选择合适音色，记录来源、许可、校验值、同步点和适用场景；遵守原声优先、分类选声、轻音量且低于实际口播的规则。

## 默认音效入口（2026-12-12）

新增动作音效先读 [Shouzhuo SFX Skill](../../skills/shouzhuo-sfx/SKILL.md)，合片见 [集成用法](../../library/sfx/shouzhuo-workflow.md)。MIT、零第三方Python依赖的程序合成，不是录音素材。

- 先审听并标记原音轨。原声优先；CardSfx与整条SFX WAV同一动作只能有一个来源。
- 只给叙事主动作配声；粒子、循环悬浮、呼吸缩放、纯装饰光线留白；密集卡片节流或成组，不硬套全部动作必响。
- click/whoosh/type承担约70%–85%主动作，select仅焦点锁定或状态确认点睛，非纯UI演示占比≤30%，避免连续3个select；不用旧别名expand给普通卡片弹出配声。
- 从源码换算全片帧、缓动和速度峰值，导出WAV及cues.json，检查warnings、引擎比例、同步和实际峰值。带口播按真实人声校准；无口播示例不宣称完成对白混音验证。
- 合片脚本混入输入视频第一条音轨，不会去重。仅用户明确授权且核实为助手生成的旧效果轨可替换；不能因此删其他原生音效、人声或音乐。混合轨不能可靠分离时从工程分轨导出。
