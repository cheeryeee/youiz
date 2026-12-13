# WorkBuddy 第二段制作记录

输入：演示1.mp4（3840×2160 60fps 无声 26.9833秒）与 2音频.MP3（45.7665秒）。本小节使用口播前0–8.20秒，不改原声速度；余下口播留待后续配画面。成片9.20秒，最后1秒停留在真实目录选中画面。

共同复用 ready 组件：UI-FlowBg、UI-TopTitle、UI-MediaFrame、UI-Subtitle、CardSfx。MediaFrame 只增加真实视频插槽，原比例计算、弹性入场、圆角、灰边/金边生长、声音均沿用源码。录屏聚焦实际操作区，无模拟软件界面。

| 输出时间 | 触发口播 | 可见动作 | 选择与取舍 |
| --- | --- | --- | --- |
| 0–1.60 | 先新建一个文件夹 | 真录屏右键 新建 文件夹 | MediaFrame：真实菜单；ChromeCard/GlassCard只能概括步骤，不能代替操作 |
| 1.60–3.00 | 叫 WorkBuddy 演示 | 真实文件夹命名结果 | MediaFrame 延续镜头；不插入新卡，保证名称可读 |
| 3.00–5.40 | 把这次要用的音频放进去 | 录屏文件进入文件夹，最后1秒停看结果 | MediaFrame：真实素材；候选GlassCard/ChromeCard会遮盖操作，跳过 |
| 5.40–6.40 | 新建任务时 | 真实 WorkBuddy 选择本地文件夹菜单 | MediaFrame：实际入口；不使用虚构任务卡 |
| 6.40–9.20 | 工作目录就选这个文件夹 | 正确的 WorkBuddy演示文件夹高亮，结尾停留 | MediaFrame：真实选择结果；跳过不适合短口播的OptionSelectCard |

声音：源录屏无音轨。原生 MediaFrame 入场 card-touch；48帧 ui-tick、90帧 card-slide、162帧 ui-tick、201帧 data-tick。都由 CardSfx 单一拥有，口播时使用0.35 ducking；字幕与背景不配声。按用户先前要求暂不加BGM。

已知素材缺口：录屏拖入文件名为 12月11日_AI模型选择_1080p_最终版，实际为视频，口播称音频。保留真实原画面，不改文件名或图标；需补一段拖入MP3画面后替换3.00–5.40秒。目录选择后源片未显示已绑定目录路径，不伪造成功状态；以真实选中帧结束。

取景剪辑参数可由 prepare-segment2.py 和 segment2-shot-map.json复现。所有取景保持16:9，无拉伸，源片本身镜头运动保留。
