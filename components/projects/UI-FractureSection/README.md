# FractureSection

## 碎片章节过渡 `UI-FractureSection`（2026-12-11 已确认）

视频中段进入一个大点、准备展开其下小内容时使用，也可作转场；标题根据视频主题或当前口播内容替换。

默认压暗图片，中央粗体 MiSans 标题分行上浮、去模糊并淡入；碎片散开时文字同步渐隐。保留原暗场、25块碎片聚合/飞散与运动模糊，图片保持原比例。

导入 `components/projects/UI-FractureSection` 的 `FractureSection`。1920×1080 / 30fps，210帧 / 7秒。默认标题“三分钟搞懂\n小白需要的AI工具”；传 `title` 替换，用换行控制两行居中。`imageSrc` 接受 staticFile() 返回值或图片 URL，`imageAspect` 必须传原图宽/高，默认396/345；`imageDim` 默认0.58。宽图在380×230设计框内完整显示，不拉伸。标题优先两行短句，需留足阅读时间；长标题先改写或重新断行并检查关键帧。

第86/93帧两行依次入场，第163–190帧随碎片消散渐隐，最后清空。保持默认动画节奏；外层 Sequence 控制口播触发点。`sound` 默认true，内置 sweep、soft-land、text-air，外部不要重复叠加。无口播演示只验证音轨完整，实际成片需校准音效低于人声。

复制 assets/images 到项目 public/images，library/fonts/misans 与 library/fonts/smiley-sans 到 public/fonts 对应目录，执行 scripts/prepare_card_sfx.py 准备 public/sfx。依赖 react、remotion、@remotion/motion-blur（演示4.0.419）。保留 LICENSE-shotcraft 与 NOTICE-shotcraft.md。示例图片来自用户上传，来源及校验值见 image-source.json；后续按内容替换素材。

用法：`<FractureSection title={'三分钟搞懂\n小白需要的AI工具'} imageSrc={staticFile('images/user-original.png')} imageAspect={396/345} />`。

已确认预览：`docs/gallery/clips/ui-fracturesection.mp4`。已检查标题保持、飞散中的渐隐和结束清空，并通过完整解码。
