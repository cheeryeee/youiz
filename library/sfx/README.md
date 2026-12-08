## 声音优先级与音量（2026-12-08 用户修订）

- 自带音效优先：保留原音轨、音色和时点，不覆盖、不重复叠加。先审听、标记已有声音，再只补缺失动作。禁止为了统一而删除原 Sfx。
- 按对象与动作选声，不能每张卡片套同一套：文字用短轻敲击或轻空气声；卡片按材质用软弹出、纸片声；数据用 UI 轻点；转场用轻 whoosh；合拢用独立低沉落定声。字幕和背景不逐字配声。
- card-cues.json 每个动作指定 sound，action 只表示动作种类。保留每张弹出和最终合拢的落点；密集事件用更轻增益，避免叠加变响。
- 新增效果默认增益约 0.025～0.045，CardSfx 上限 0.08；这些参数不是“低于人声”的保证。成片必须按实际口播校准：活跃语音期间音效响度至少低 12 dB，必要时进一步降低并使用 CardSfxNarration 的 ducking；合成后试听，确保人声始终清晰。无口播预览不得宣称已验证相对人声音量。
- 离线混音默认完整保留有声音轨；只有显式 --add-to-native 才能在保留原立体声/口播的基础上补已确认缺失的点。--replace-audio 只可用于已核实为本工具生成的旧效果轨，禁止对原生音效或人声使用。
- 音效优先从现成网站/开源库挑选，禁止临时自行合成后代替素材检索。本轮 16 种分别来自 Wyzowl SFX Kit、Kenney Interface Sounds 和 Mixkit；来源、原文件 SHA256、许可和适用动作见 library/sfx/card-sources.json。Wyzowl 上游本身为代码合成音效，明确标注，不冒充实录。

# 音效 `library/sfx/`

卡片默认必须有声音，包括此前用户已确认的卡片和以后新做的卡片。逐张弹出逐张配轻短 pop；移动/回收配短 swipe；最后重合、汇聚或落定另配一次 merge。只补声音，不改变已确认的画面、节奏或文案。

新卡片统一使用 `components/ui-kit/CardSfx.tsx`。原有 24 款 `Sfx.tsx` 音色仍可用于非重复的强调动作。

**按素材许可分别保存。** Mixkit 文件不随公开仓库分发，只保留下载来源与处理脚本。Wyzowl 和 Kenney 的 CC0 已选原文件保存在 `cc0-source/`，附原许可。首次使用运行 `prepare_card_sfx.py`，校验来源并准备文件，不临时合成声音。

**总原则：音效只是点缀，声音很小，任何时候都不能比人声大。** 观众应该是"感觉到"音效，而不是"听到"音效。

## 1. 文件

原始音效包里的文件响度差很多（最响和最轻差 28 dB），开头还有长短不一的静音。本目录里的文件已用 `scripts/build_sfx.py` 统一处理过：

- 去掉开头静音，声音在第 0 帧就响，触发点和动画同一帧对齐；
- 按类截短并淡出：弹出 0.6 秒、掠过 1.4 秒、盖章 0.8 秒、滴答 3 秒、干扰 1.2 秒、叮 1.5 秒；
- 统一响度：有声部分 RMS -20 dBFS，峰值不超过 -3 dBFS；
- 48 kHz 单声道 16-bit WAV。

处理前后的数据见 `build_report.json`。

| id | 原名 | 时长 | 适合 |
|---|---|---|---|
| `pop-01` | 长弹出 | 0.47s | 较大的卡片、面板弹出 |
| `pop-02` | 消息弹出 | 0.60s | 问题气泡、消息、评论弹出 |
| `pop-03` | 硬质点击弹出 | 0.60s | 3D 金字、大字弹出，有力度 |
| `pop-04` | 轻弹出转场 | 0.17s | 玻璃卡、列表项逐个弹出，最轻最短 |
| `whoosh-01` | 空气轻掠过 | 1.40s | 章节标题卡滑入 |
| `whoosh-02` | 电影感快速转场 | 1.33s | 退后叠层新内容进场、小类进度卡出场 |
| `whoosh-03` | 箭矢掠过 | 1.03s | 划掉、快速指向 |
| `whoosh-04` | 快速火箭掠过 | 1.40s | 开场大转场，一期最多 1 次 |
| `stamp-01` | 金属锤击 | 0.68s | 盖章（金属感） |
| `stamp-02` | 机械工具点击 | 1.00s | 机械感点击、录屏里的按键 |
| `stamp-03` | 金属工具落下 | 0.80s | 重物落下、下判决 |
| `stamp-04` | 木面锤击 | 0.37s | 盖章（默认，最干脆） |
| `tick-01` | 近距离滴答 | 3.00s | 数字滚动（默认） |
| `tick-02` | 计时器滴答 | 3.00s | 倒计时、时间流逝 |
| `tick-03` | 挂钟滴答 | 3.00s | 慢节奏的时间感 |
| `tick-04` | 电子闹钟哔声 | 3.00s | 截止时间、提醒，慎用 |
| `glitch-01` | 短电流故障 | 1.02s | 彩条 gag、画面故障（默认） |
| `glitch-02` | 恐怖电台频率 | 1.20s | 风险章节的不安感，慎用 |
| `glitch-03` | 静电故障 | 1.20s | 短促的信号干扰 |
| `glitch-04` | 断续无线电信号 | 1.20s | 信号断续、连线中断 |
| `ding-01` | 门铃提示音 | 1.50s | 提醒、新消息 |
| `ding-02` | 上扬铃声 | 1.50s | 正向结果、成功 |
| `ding-03` | 科技确认音 | 1.50s | 对勾、小类卡变黄、完成 |
| `ding-04` | 闪光转场叮 | 1.21s | 数字停住、亮点出现 |

## 2. 音量

**人声是基准。** 口播先处理到 -16 LUFS 左右（短视频平台常用的交付响度），音量设为 1。音效按下表的默认音量放，比人声低约 13–20 dB。

| 类别 | 默认音量 | 约合 |
|---|---|---|
| pop 弹出 | 0.20 | -14 dB |
| whoosh 掠过 | 0.15 | -16.5 dB |
| stamp 盖章 | 0.25 | -12 dB |
| tick 滴答 | 0.10 | -20 dB |
| glitch 干扰 | 0.12 | -18.5 dB |
| ding 叮 | 0.18 | -15 dB |

规则：

- **上限 0.3**（约 -10.5 dB）。`Sfx` 组件会自动把超过的值压到 0.3。
- 音效落在人声说话中间时用默认音量；落在停顿里可以提高一点，但不超过上限。
- 人声录得偏小、没处理到 -16 LUFS 时，先把人声处理好，不要反过来调大音效。
- 有 BGM 时，音效仍然按人声为基准，BGM 另外压低。
- 渲染后整体听一遍：闭上眼只听，如果某个音效让你注意到它而不是注意内容，就把它调小或删掉。

## 3. 哪些画面配什么音效

所有卡片必须按实际动画配置声音，下表保留旧音色的对应关系。主播出镜、字幕、纯背景、普通切镜头不额外配声。

| 画面动作 | 组件 | 音效（`SFX_CUES` 键） | 触发时间 |
|---|---|---|---|
| 章节标题卡滑入 | ui-kit ChapterTitle | `whoosh-01`（`chapterTitle`） | 卡片开始滑入那一帧 |
| 玻璃卡弹出 | ui-kit GlassCard | `pop-04`（`glassCard`） | 每张卡出现时各一次；密集错峰也逐张配声，不用最小间隔删减 |
| 小类进度卡出场 | ui-kit SubtopicCards | `whoosh-02`（`subtopicEnter`） | 进度卡出现 |
| 小类卡变黄 | ui-kit SubtopicCards | `ding-03`（`subtopicLit`） | 每张卡的 `litAt` |
| 退后叠层新内容进场 | ui-kit RecedeStack | `whoosh-02`（`recede`） | 每一新层的 `at` |
| 盖章 | T20u / T02l | `stamp-04`（`stamp`） | 章落下接触的那一帧，不是开始动的那一帧 |
| 划掉 | 划线动作 | `whoosh-03`（`strike`） | 划线开始 |
| 3D 金字、大字弹出 | REF4-T01-001 | `pop-03`（`popWord`） | 字弹出 |
| 问题气泡、消息弹出 | REF4-T12-003 | `pop-02`（`bubble`） | 气泡出现 |
| 数字滚动 | T16f / T16g / REF4-T14-* | `tick-01`（`numberRoll`）+ `ding-04`（`numberDone`） | 滴答跟着滚动时长，停住时一声叮 |
| 彩条 gag | REF4-T12-002 | `glitch-01`（`colorBars`） | 彩条出现 |
| 对勾、完成、结果 | 带对勾的卡片 | `ding-03`（`confirm`） | 对勾出现 |

## 4. 动作密度与唯一归属

- 每个卡片入场都要有声音，最终合拢/落定另有短确认声。声音触发帧与动画同帧对齐（实际音头允许 1 帧内），落点声对齐接触/合体帧。
- 不设一期总数上限，也不设统一最小间隔。密集克隆如 2.2 帧错峰不能因此跳过；用更短音色、较低音量避免堆叠。
- 每个动作只有一个声音来源。已有原生 `<Sfx>` 或原音轨优先保留，禁用或移除重复的新增 CardSfx，不能删除原音效以统一音色。
- 组合容器负责相机/回收声音时，用 `<CardSfxProvider enabled={false}>` 只包裹子卡视觉层；容器声音放在 Provider 外。只在有统一替代音轨时才能禁用内置声。
- 背景、字幕不增加提示音。口播素材保留原声，合成后检查可懂度和峰值；不要直接用音效覆盖人声。
- 降低过响的声音，不用删掉必要动作声音来满足旧数量限制。旧“一期最多 15 个/至少 1.5 秒/最多 5 次”的规则废止。

### 卡片声音用法

第一次在 Remotion 工程渲染前运行（仓库路径与工程路径按实际调整）：

```bash
pip install av numpy
python scripts/prepare_card_sfx.py --output /path/to/remotion-project/public/sfx
```

脚本从 `card-sources.json` 的在线来源下载、裁音头、淡出、统一到 48kHz；生成 `card-pop.wav`、`card-swipe.wav`、`card-merge.wav` 以及处理报告。Mixkit 独立音频不提交公开仓库；CC0 已选原文件连同许可保存。默认 volume 为 pop=0.045、swipe=0.035、merge=0.045，新增效果上限 0.08，按来源表准备全部 16 种下载音效，不再临时合成。

```tsx
import {CardSfx, ApprovedCardSfx} from './components/ui-kit/CardSfx';
// 动态组件使用真实触发帧，改变动画触发帧时声音一起移动。
<CardSfx cues={[{at: appearAt, action:'pop'}, {at: mergeAt, action:'merge'}]} />
// 已确认原卡的 30fps 时间表；运行时按工程 fps 换算。
<ApprovedCardSfx card="cloner-depth-echo" />
```

`card-cues.json` 是已确认实例的节奏，不等于为 reference 卡片提供了 ready 源码。动态选项、圆形转场等组件使用自己的实时参数，不能重复叠加静态 profile。

旧预览只补声可用 `scripts/mix_card_preview.py`：视频 stream copy，校验画面数据相同，并检查导出 AAC 的每个音效落点和峰值。它默认原样保留有声素材；只补已知缺失动作时使用 `--add-to-native`，原音轨保持 unity 和立体声。禁止用 `--replace-audio` 覆盖原生音效或人声。

## 5. 用法

```tsx
import { Sfx } from "./ui-kit/Sfx";

<Sfx cue="chapterTitle" at={cue("先看")} />
<Sfx cue="stamp" at={cue("是方法") + 6} />                // 章落下比动画开始晚 6 帧
<Sfx cue="numberRoll" at={cue("涨到")} duration={45} />    // 滴答循环 1.5 秒后停
<Sfx id="ding-02" at={cue("成了")} volume={0.15} />        // 指定音效和音量
```

音效放在单独一个 `<Sequence>` 里统一管理，或跟着组件写都可以，但触发帧都要来自动作表。

## 6. 在本地生成音效文件

第一次用、换电脑、改了处理参数或换了原始音效包时运行。原始音效包是"音效素材包_24款.zip"（用户自己保存），或者按第 1 节表里的原名去 Mixkit 重新下载：

```bash
pip install av numpy
python scripts/build_sfx.py <解压后的音效包目录>
```

生成的 24 个 wav 写到本目录，再复制到 Remotion 项目的 `public/sfx/`。`build_report.json` 随仓库提交，可以用来核对生成结果（时长、增益）是否一致。

## 7. 来源和许可

来自 Mixkit Free Sound Effects（https://mixkit.co/free-sound-effects/ ），按 Mixkit 音效免费许可使用（https://mixkit.co/license/#sfxFree ）：可用于个人和商业视频，通常不要求署名；不得把单个音效作为素材库、模板源文件或独立素材再次分发或出售。

旧预览补声报告：`docs/gallery/card-sound-validation.json` 记录 14 个已确认实例的落点音轨能量、最终峰值和视频数据校验。Windows 系统版 FFmpeg 转 AAC 卡住时，可给混音脚本传 `--ffmpeg <Remotion工程>/node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe`。解码与画面校验使用 PyAV。
