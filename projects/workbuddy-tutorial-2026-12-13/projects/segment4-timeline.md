# 浏览器操控逐句动作表

原速59.1151秒，1786帧含12帧结尾。顶部标题、背景、字幕和字体沿用库规范。

|时间|触发词|实际组件及源码|画面动作|候选与取舍|
|---|---|---|---|---|
|0.00–7.00|去B站找三条教程|UI-MediaFrame components/ui-kit/MediaFrame.tsx|真实任务指令|UI-GlassCard；真实材料优先|
|7.00–10.67|标题|UI-GlassCard components/ui-kit/GlassCard.tsx|建议字段并列|UI-SubtopicCards / UI-OptionSelectCard；并列字段在标题一词弹出 不在前一句停顿中叠加|
|10.67–16.97|我限定它|UI-SubtopicCards components/ui-kit/SubtopicCards.tsx|范围数量时间逐项点亮|UI-GlassCard / UI-CameraFlight；条件有逐项说明但无操作飞行|
|16.97–20.17|屏幕里看到什么|UI-MediaFrame components/ui-kit/MediaFrame.tsx|实际Excel结果|UI-GlassCard / UI-RecedeStack；真实结果保留实际四列|
|20.17–28.67|扩展连好以后|UI-StitchPlate components/ui-kit/StitchPlate.tsx|讲解标签组和鼠标关系|UI-CameraFlight / UI-ChromeCard；单条说明分两次更新且没有软件UI实拍|
|28.67–35.23|检查生成的表格|UI-MediaFrame components/ui-kit/MediaFrame.tsx|真实原链接列|UI-SubtopicCards / UI-GlassCard；展示原链接同时注明作者时间未展示|
|35.23–47.77|遇到验证码|UI-SubtopicCards components/ui-kit/SubtopicCards.tsx|验证码缺数字广告三项检查|UI-OptionSelectCard / UI-GlassCard；每项有实际处理动作并依次点亮|
|47.77–59.53|这次先收三条|UI-RecedeStack components/ui-kit/RecedeStack.tsx|小样本到复用到交付条件|UI-CameraFlight / UI-GlassCard；沿用上一句层层承接不额外拉长动画|

缺口：实拍没有搜索过程、标签组与鼠标并行、回源点击，以及作者/采集时间。本段用已登记的讲解卡表达要求，不模拟软件操作。

原卡候选实际演示、源码和源图裁剪证据见 segment4-shot-candidates.md；每个细分字幕时点见 src/segment4-captions.json，关键触发词见 segment4-audio-audit.json。