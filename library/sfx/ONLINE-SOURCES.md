# 现成音效来源与动作选用

核验日期：2026-12-08。已下载、解码并准备 16 个音效；不再用上一版临时生成的六种音色。

## 来源筛选

| 来源 | 核验情况 | 本轮选择 |
| --- | --- | --- |
| [Wyzowl SFX Kit](https://github.com/wyzowl/sfx-kit) | 320 个音效；CC0；提供动作、避免场景、同步点、响度和人声下降音量元数据 | 13 个；固定上游提交并核对官方 SHA256 |
| [Kenney Interface Sounds](https://kenney.nl/assets/interface-sounds) | 官方 100 个界面音效；原下载包带 CC0 许可 | tick_001 |
| [Mixkit](https://mixkit.co/free-sound-effects/interface/) | 官方界面分类页可访问；两款已有素材已验证下载 | 保留两种既有在线素材，独立音频不入库 |
| [Kenney UI Audio](https://kenney.nl/assets/ui-audio) / [Digital Audio](https://kenney.nl/assets/digital-audio) | 官方页面分别标 50 / 60 个资源，CC0 | 后续备选，未声称已下载筛选全部素材 |
| [Pixabay 音效](https://pixabay.com/sound-effects/) | 此次请求返回 403 | 未选用，不以搜索摘要代替实际素材 |

Wyzowl 上游声音由代码合成，下载的是其已发布素材，不是本轮临时生成或实录音效。Kenney 的原包许可和 Wyzowl 的 CC0 许可随 cc0-source 保存。

## 对应动作

| 本库 ID | 对应动作 | 选中原素材 | 来源 / 许可 |
| --- | --- | --- | --- |
| `pop` | 弹出强调 | [Explainer video pops whoosh light pop](https://mixkit.co/free-sound-effects/pop/) | Mixkit / Mixkit SFX Free |
| `merge` | 原有界面确认 | [Cool interface click tone](https://mixkit.co/free-sound-effects/interface/) | Mixkit / Mixkit SFX Free |
| `swipe` | 快速滑动 | [Whoosh, fast and soft](https://github.com/wyzowl/sfx-kit/blob/92780e7ab0cdfb557497a988089c47f46e8c7412/sounds/whooshes/whoosh-fast-soft.wav) | Wyzowl / CC0-1.0 |
| `text-tap` | 文字出现/输入 | [Letter key, soft](https://github.com/wyzowl/sfx-kit/blob/92780e7ab0cdfb557497a988089c47f46e8c7412/sounds/keyboard/keyboard-letter-soft.wav) | Wyzowl / CC0-1.0 |
| `text-air` | 短标题切换 | [Swish, soft](https://github.com/wyzowl/sfx-kit/blob/92780e7ab0cdfb557497a988089c47f46e8c7412/sounds/swishes-and-zips/swish-soft.wav) | Wyzowl / CC0-1.0 |
| `paper` | 纸张轻触 | [Paper touch](https://github.com/wyzowl/sfx-kit/blob/92780e7ab0cdfb557497a988089c47f46e8c7412/sounds/foley/foley-paper-touch.wav) | Wyzowl / CC0-1.0 |
| `soft-card` | 小卡片弹出 | [Pop in, small](https://github.com/wyzowl/sfx-kit/blob/92780e7ab0cdfb557497a988089c47f46e8c7412/sounds/pops/pop-small-in.wav) | Wyzowl / CC0-1.0 |
| `soft-land` | 最终合拢落定 | [Impact, medium, on a soft surface](https://github.com/wyzowl/sfx-kit/blob/92780e7ab0cdfb557497a988089c47f46e8c7412/sounds/impacts/impact-medium-soft.wav) | Wyzowl / CC0-1.0 |
| `card-slide` | 卡片滑动/轮播 | [Card slide](https://github.com/wyzowl/sfx-kit/blob/92780e7ab0cdfb557497a988089c47f46e8c7412/sounds/foley/foley-card-slide.wav) | Wyzowl / CC0-1.0 |
| `card-touch` | 纸卡落点 | [Card touch](https://github.com/wyzowl/sfx-kit/blob/92780e7ab0cdfb557497a988089c47f46e8c7412/sounds/foley/foley-card-touch.wav) | Wyzowl / CC0-1.0 |
| `glass-tap` | 玻璃卡片轻触 | [Glass touch](https://github.com/wyzowl/sfx-kit/blob/92780e7ab0cdfb557497a988089c47f46e8c7412/sounds/foley/foley-glass-touch.wav) | Wyzowl / CC0-1.0 |
| `data-tick` | 数据步进/波动 | [Count tick](https://github.com/wyzowl/sfx-kit/blob/92780e7ab0cdfb557497a988089c47f46e8c7412/sounds/data/data-tick.wav) | Wyzowl / CC0-1.0 |
| `data-land` | 最终数值出现 | [Number landing](https://github.com/wyzowl/sfx-kit/blob/92780e7ab0cdfb557497a988089c47f46e8c7412/sounds/data/data-number-land.wav) | Wyzowl / CC0-1.0 |
| `gather` | 元素向中心汇聚 | [Reverse whoosh, short and soft](https://github.com/wyzowl/sfx-kit/blob/92780e7ab0cdfb557497a988089c47f46e8c7412/sounds/reverse-whooshes/reverse-whoosh-short-soft.wav) | Wyzowl / CC0-1.0 |
| `sweep` | 圆形转场/较大范围移动 | [Whoosh, medium and soft](https://github.com/wyzowl/sfx-kit/blob/92780e7ab0cdfb557497a988089c47f46e8c7412/sounds/whooshes/whoosh-medium-soft.wav) | Wyzowl / CC0-1.0 |
| `ui-tick` | 选项选中 | [Kenney Interface Sounds / tick_001](https://kenney.nl/assets/interface-sounds) | Kenney / CC0-1.0 |

## 使用约束

保留原生音效，不覆盖也不叠加同一动作。不同材质与动作分别选声，不能所有卡片统一套 pop。文字不是字幕逐字播音。默认轻音量，密集弹出进一步减小增益。正式含人声成片必须以实际口播为准校准、duck 并试听；静音素材预览不能证明比人声低。

时间同步：gather 保留原素材前导，0.336 秒吸入峰值对应合拢落点；当前 Claude 样片从第 76 帧启动，在第 86 帧落定。其他预览保持已确认的视觉触发帧，未改动布局/动画。

运行 `python scripts/prepare_card_sfx.py --output <project>/public/sfx`，按来源 SHA256 校验下载文件并生成处理报告。CC0 文件可离线重建，Mixkit 按来源表下载。

## 后续自主选音效（用户确认）

后续制作音效可由执行者自行到音效网站或 GitHub 检索、挑选和下载，不必逐个等待用户提供链接或确认；不局限于本轮 16 种或这三个来源。先核对已有声音与实际动作，再选择合适音色，记录来源、许可、校验值、同步点和适用场景；遵守原声优先、分类选声、轻音量且低于实际口播的规则。

1. 先检查原卡/素材的已有声音并标记归属，避免覆盖或重复。
2. 按实际对象、材质和运动检索关键词，例如 soft keyboard、card slide、paper touch、data tick、reverse whoosh、soft landing；本页网站只是起点，可自行寻找其他合适网站或 GitHub 仓库。
3. 获取并核验实际文件和许可，按画面挑选，不能只根据名称或搜索摘要宣称已经试听、可下载或可用。
4. 把新来源、SHA256、许可、动作适配和同步点登记到 card-sources.json；根据许可保存原文件或下载方式，准备素材并在真实触发帧使用。
5. 保留人声与原声音效，密集事件降低增益；导出后核对同步、叠加峰值和实际口播可懂度，再按本库交付规范提供可带声音播放的预览。
