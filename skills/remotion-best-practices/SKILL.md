# Remotion 最佳实践

## 组件编写

- 每个场景是一个独立的 React 组件，接收 props 控制内容和时长。
- 使用 `useCurrentFrame()` 和 `useVideoConfig()` 控制动画。
- 动画使用 `interpolate()` 和 `spring()` 实现，避免 CSS transition。
- 每个组件需要支持不同时长，通过 `durationInFrames` 参数控制。

## 性能

- 避免在渲染帧中执行重计算，提前计算好数据。
- 图片和视频使用 `staticFile()` 引用，放在 `public/` 目录。
- 大文件不要放进 Git，通过 Release 或外部存储分发。

## 音频

- 口播和音效分轨处理。
- 使用 `<Audio>` 组件加载音频，通过 `startFrom` 和 `volume` 控制。
- 混音时注意峰值保护，避免削波。
- BGM 在口播段落降低音量。

## 输出

- 默认输出 1920×1080 / 30fps / H.264。
- 渲染前用 `npx remotion studio` 检查效果，并在 Croli 内置浏览器里打开预览。
- 最终输出用 `npx remotion render` 生成。
