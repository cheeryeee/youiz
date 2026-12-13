# 开头库规范修订 v2

规范源：`C:/Users/Administrator/youiz-production-standards`，本地提交 `98def506e149dcc5a661dd515dba9f79d3cd7203`。

直接复制其 ready 组件源码到本工程 `components/ui-kit/`，没有改动原库。

| 口播范围 | 可见对象与动作 | 实际组件 | 触发帧与时间 | 时长判断与候选取舍 |
| --- | --- | --- | --- | --- |
| 0–3.48 s 想用 AI 却不知从哪开始 | 问题底板出现 后半句换成疑问 | UI-StitchPlate + UI-AccentTitle | 0 入场 64 换问题 | 弹性入场约 18 帧 其后留足 1 s 阅读 不选 13.2 s CollabTopicOpener |
| 3.48–8.22 s 查资料 整理录音 做表格 | 三个并列任务依口播出现并停留 | UI-GlassCard n=3/5/4 | 全局 104/128/153 | 原卡静态 外层原生规范 spring 约 18 帧 最后一项落位后约 2.5 s 不选用于逐项展开的 SubtopicCards |
| 8.22–13.10 s WorkBuddy 基础设置到实操 | 图 1 完整等比出现 金边生长 | UI-MediaFrame | 全局 247 入场与金边 | 28 帧入场 18 帧描边 完整停留约 3.9 s 无持续缩放和旋转 |
| 13.10–17.86 s 点哪里 任务怎么说 看结果 | 编号横条依次出现 当前项金边 | UI-ChromeCard layout=bar align=center | 全局 393/445/469 | 每张原生入场约 18 帧 第三张落位后约 1.6 s 截图辅助显示 无伪造软件结果 |
| 17.86–20.47 s 打开软件做首个任务 | 标题弹出后停留 | UI-AccentTitle | 全局 536 | 约 0.6 s 入场后停留约 2 s 不插固定长卡 |

通用背景直接使用 `FlowBg opacity={0.65}`，保留偏蓝黑底和橙红扩散流动，不叠网点、横线、logo。每段标题 `TopTitle`，字幕直接用 `Subtitle`，原字幕分句与原声不变。没有为卡片延长音频，也没有压缩或截断卡片的入场动画。

声音由各组件的原生 `CardSfx` 唯一负责。使用库中已有 WAV，`CardSfxNarration` 压低口播期间增益；不再播放 v1 的外部合成音效轨。此前用户已暂缓 BGM，本次继续按其指示。
