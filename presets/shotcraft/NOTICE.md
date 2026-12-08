# 来源与授权

本目录导入自 https://github.com/vincentwei1021/video-shotcraft （提交 `c358f0c`，Apache License 2.0，全文见 `LICENSE`）。

- `cards/`：上游 `references/shots/` 的镜头卡。每张卡顶部新增了“我的版本”改写区，其余为上游原文。
- `demos/`、`lib/`：上游 `demos/`（不含 `_legacy`）与 `assets/lib/` 的参考实现，原样复制，未接入 youiz 的 Remotion 工程。
- 预览视频不在仓库里，卡片链接到上游 `gallery-media` release。
- 上游自己的来源说明见 `ATTRIBUTION-upstream.md`。

## 用户确认的原版 axis-rescale-shock

`components/ui-kit/AxisRescaleCard.tsx` 额外采用上游 `cc4cdf4` 的白色卡片原实现，保留原几何、配色与动画，只替换内容、加内容 props、统一粗体 MiSans，并等待字体加载。其预览收录于 `docs/gallery/clips/ui-axisrescalecard.mp4`；该原版来自 Apache-2.0 上游，不是本目录后续的沙色海报版本。详见 `cards/data/chart-live-moves.md` 的 C 式最终确认规范。
