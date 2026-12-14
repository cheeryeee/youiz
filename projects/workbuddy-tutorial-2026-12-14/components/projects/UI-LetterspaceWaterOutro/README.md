# 隔壁的大柚 · 水面倒影片尾 `UI-LetterspaceWaterOutro`

2026-12-11 用户确认并授权上传。

固定片尾：整条视频口播结束后，在结尾末端播放一次。 用户最终将用途从过渡动画改为固定片尾，之前讨论的开场、自我介绍后、第一句停顿处等场景不再采用。

英文 GE BI DE DA YOU、中文隔壁的大柚居中两行同步轮廓描画；保留暮色湖景、水面镜像、轻微动态波纹、模糊与向下渐隐。5秒，不用于开场、自我介绍后或中途转场。

导入 `components/projects/UI-LetterspaceWaterOutro` 的 `LetterspaceMaterialize`，在口播结束帧开始一个150帧的 Sequence，并把总视频时长延长150帧。1920×1080、30fps；第16帧开始描画，第80帧完成，随后停留。原片不是自动叠在口播上的透明素材，此组件为全屏片尾。

实例：`<Sequence from={narrationEndFrame} durationInFrames={150}><LetterspaceMaterialize /></Sequence>`。

当前文字锁定为 GE BI DE DA YOU / 隔壁的大柚，无额外youiz水印。文字为MiSans Heavy生成的SVG字形轮廓描边，不是原参考的单线骨架。字形已内置于glyph-paths.json，修改文字需通过generate_glyph_paths.py重新生成所需字符并核对排版；不能只替换字符串。保留库中MiSans字体的许可。

倒影以y=640为镜像轴，共享描画进度，确定性噪声产生动态水波，下方逐渐隐去。依赖react/remotion，示例Remotion4.0.419；Polish/fonts工具件如需加载字体，复制library/fonts/misans及smiley-sans到public/fonts。

预览没有设计音效，按成片结尾音乐安排，不自动补音效。素材与源码保留LICENSE-shotcraft和NOTICE-shotcraft.md。

预览：docs/gallery/clips/ui-letterspacewateroutro.mp4。
