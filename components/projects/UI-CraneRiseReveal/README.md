# CraneRiseReveal

## 数据变化 · 拉升揭示全局 `UI-CraneRiseReveal`（2026-12-11 已确认）

口播提到数据变化时即可选用，不限股票；按口播对象上网核实数据、统计口径、日期、单位和来源。

保留瓷白舞台、钴蓝追踪行、原窗口布局、特写拉升至全局、逐行洗光和运动模糊；logo 为 youiz；数字可见计数、条形同步增长，最终落在真实数据；不加“仅供参考”等解释性文字。

从 `components/projects/UI-CraneRiseReveal` import `CraneRiseReveal`，传入 `data`（`SectorDataset`）。可修改 title、eyebrow、tabs、searchLabel、nameLabel、levelLabel、changeLabel、directionLabel、barLabel、amountLabel 及原数据字段；默认仍为已确认的股票实例。字段 turnoverYi 是条形/数值列，其他主题须统一数据单位并同步改 amountLabel。涨跌百分比和方向必须反映真实变化，不能用一次快照编造历史走势。当前布局 12 行，追踪第 10 行；更多数据应分镜，不挤缩原布局。

1920×1080 / 30fps；动作基准 165 帧，确认示例 195 帧（6.5 秒），末段保留读数时间。数字和 KPI 必须在可见时段计数，条形同步增长；不允许只移动镜头、数字静止。改变口播时重新对齐触发帧并检查可读性。

声音由组件内 CardSfx 管理（轻扫、逐行数据点、落定、UI 轻点），避免重复叠加；先运行 `scripts/prepare_card_sfx.py` 将所需音效准备到当前项目 public/sfx。复制 library/fonts/misans 和 library/fonts/smiley-sans 到 public/fonts 相应目录，确保粗体 MiSans 实际加载。依赖 react、remotion、@remotion/motion-blur（示例为 4.0.419）。保留组件目录的 LICENSE-shotcraft / NOTICE-shotcraft.md。

确认预览：`docs/gallery/clips/ui-cranerisereveal.mp4`；数据与来源在组件目录 example-data.json 和 research/。实例是 2026-12-11 午间新浪行业分类，48 行业中展示 12 行业，15 涨 33 跌。后续使用应按口播重新查数，不自动沿用这份快照。
