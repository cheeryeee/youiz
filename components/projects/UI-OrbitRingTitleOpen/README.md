# 环形因素总览 · 主题环绕卡 UI-OrbitRingTitleOpen

2026-12-12 用户确认纳斯达克示例并授权入库。适合在“有几个因素影响”“这些内容相互关联”等总览句后出现，也可展示经济、政治、人物、机构、工具或案例的关联素材。中央显示一句主题，卡片在椭圆轨道持续环绕。所有已收录及未来卡片的素材均按当前口播在线查找；用户明确提供的原素材可沿用。

默认保留批准的 8 秒视觉版：1920×1080 / 30fps / 240帧，六张图文卡、暖橙色舞台、卡身始终正向、0.3 rad/s 公转、按纵深缩放和压暗、前24帧撑开并冻结卡内内容，随后共同播放；标题逐字解糊，50帧开始强调色横扫，整体缓推2.5%。不添加作者logo。

保留布局和动作，按主题与相邻橙色主片协调调色，示例暖橙色不是固定色。theme 使用 Look 中已有主题，look 覆盖舞台令牌，palette 可统一调整卡面、卡内文字、标题和来源文字。真实照片和统计图保持原始色相。

默认内容是截至2026.12.09的已批准历史示例。新视频必须重新核对发布日期、统计期、原文与来源，替换 factors、中央标题与 sourceNote。六项是观察维度，不将其文字写成某日指数涨跌的因果归因。image-sources.json 保存原网页、素材URL、字节数和SHA256；中国市场卡是原财报网页Outlook片段的真实截图裁切，未修改文字。素材独立存放，第三方素材不适用代码许可。

从 components/projects/UI-OrbitRingTitleOpen 导入 OrbitRingTitleOpen。依赖 React、Remotion；批准示例使用Remotion4.0.419。Polish直接引用 components/ui-kit/fonts.ts 中的FONTS，需保留目录关系；调用方将 library/fonts/misans、library/fonts/smiley-sans 复制到 public/fonts，并保留字体许可。

先运行 python components/projects/UI-OrbitRingTitleOpen/prepare-assets.py --public-dir <工程>/public，将本目录六张素材复制到 public/images/orbit/。不复制原网页、浏览器profile或缓存。替换素材时，image可传入 staticFile() 返回值、在线URL，或相对于public的路径（如images/topic.jpg）。离线渲染优先下载并记录来源及校验值。

默认使用：在外层 Sequence 中以 from={factorsSentenceEndFrame}、durationInFrames={240} 包裹 <OrbitRingTitleOpen />。导出的 ORBIT_RING_TITLE_OPEN_DURATION 为240。

自定义示例：<OrbitRingTitleOpen title="影响这个行业的" headline="关键因素" kicker="从四个方向观察" factors={researchedFactors} sourceNote="本次资料来源及日期" theme="ember" markerAt={50} playStart={24} />。

factors每项包含title、detail、image、credit，可选fit、imagePosition、sourceUrl。数组长度决定卡数，改数量后检查遮挡和安全边距。fit="contain"显示完整图表，照片默认cover且在卡内缓慢放大。sourceUrl是来源元数据，不会另印到画面上。

所有时点为组件局部帧：at整体触发；titleAt默认为10、headlineAt18、markerAt50、kickerAt60；ringInFrames24、playStart24。外层已用Sequence对齐口播时保留at=0，避免重复延时。handoffExit=true时从exitAt（默认118）起用10帧统一失焦淡出标题，环继续运行；8秒演示默认不退场，实际接片按长度调整。

布局参数默认radiusX710、radiusY365、cardWidth410（卡高自动保持16:9）、rotationSpeed0.3、titleSize48、headlineSize88、pushAmount0.025。改变文字、卡数、尺寸后检查开始、中间、落位与末帧，不把示例时点视为所有口播的固定时间。

本次批准的是无设计音效的视觉版本。实际制作按全局声音规范选择并校准音效，保留原声、不重复叠加，不将该预览当作已通过音效或相对人声音量检查。代码许可见LICENSE-shotcraft和NOTICE-shotcraft.md。

预览：docs/gallery/clips/ui-orbitringtitleopen.mp4，封面同名jpg。
