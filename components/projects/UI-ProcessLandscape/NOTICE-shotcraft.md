# 来源与授权

本目录导入自 https://github.com/vincentwei1021/video-shotcraft （提交 `c358f0c`，Apache License 2.0，全文见 `LICENSE`）。

- `cards/`：上游 `references/shots/` 的镜头卡。每张卡顶部新增了“我的版本”改写区，其余为上游原文。
- `demos/`、`lib/`：上游 `demos/`（不含 `_legacy`）与 `assets/lib/` 的参考实现，未接入 youiz 的 Remotion 工程。现在作为可选参考源码，不随默认工作目录重复存放；运行 `python scripts/reference_sources.py` 可从固定 youiz 提交 `9d412d27146fea348d7c94b85bad686a082e8022` 恢复到原路径。逐文件校验和见 `reference-sources.json`；原上游来源与许可不变。
- 预览视频不在仓库里，卡片链接到上游 `gallery-media` release。
- 上游自己的来源说明见 `ATTRIBUTION-upstream.md`。

## 用户确认的原版 axis-rescale-shock

`components/ui-kit/AxisRescaleCard.tsx` 额外采用上游 `cc4cdf4` 的白色卡片原实现，保留原几何、配色与动画，只替换内容、加内容 props、统一粗体 MiSans，并等待字体加载。其预览收录于 `docs/gallery/clips/ui-axisrescalecard.mp4`；该原版来自 Apache-2.0 上游，不是本目录后续的沙色海报版本。详见 `cards/data/chart-live-moves.md` 的 C 式最终确认规范。

## 用户确认的原版 chip-grid-single-select-blackout

`components/ui-kit/OptionSelectCard.tsx` 采用上游 `c05d484` 的 `demos/interaction/chip-grid-single-select-blackout/ChipGridSingleSelectBlackout.tsx` 和 `_fixtures/Motion.tsx` 的布局与运动逻辑，按 Apache-2.0 使用。修改为可复用的标题、3～5 个选项、选中索引和下方解释，增加口播触发帧、粗体 MiSans 字体加载和末尾阅读停留；选中下排选项同样收束到原展示位置。预览位于 `docs/gallery/clips/ui-optionselectcard.mp4`，其原灰底、黑白选项和动画经用户确认保留，与本目录后续结账海报版本不同。

## 用户确认的原版 circle-match-iris

`components/ui-kit/CircleIrisTransition.tsx` 采用上游 `c05d484` 的 `demos/transition/circle-match-iris/CircleMatchIris.tsx` 和 `demos/_fixtures/Fixtures.tsx`，按 Apache-2.0 使用。保留两页布局、灰阶、锚点圆心、遮罩扩张和圆环动画；修改为内容／数据 props、口播转场触发帧、粗体 MiSans 字体加载及前后阅读停留。预览为 `docs/gallery/clips/ui-circleiristransition.mp4`，对应用户看到并确认的旧版，而非本目录后续荧光绿排行版本。默认钢铁统计为示意数据。
