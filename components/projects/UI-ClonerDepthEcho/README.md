# ClonerDepthEcho · Claude 八种用法

用户已确认的横屏实例。保留原版背景、布局、动画和 138 帧时长；不额外增加解释、logo 或水印。用于一个对象有八个子集或多种用法的口播。

```tsx
import {ClonerDepthEcho} from './components/projects/UI-ClonerDepthEcho';
// 1920×1080, 30fps, durationInFrames=138
<ClonerDepthEcho />
```

将 `assets/claude.svg` 复制至工程的 `public/card-demo/claude.svg`。依赖 React、Remotion；字体沿用原实例。调用前按 `library/sfx/README.md` 生成本地声音文件。组件自带声音，不再外加同一条音轨。

声音：第 0 帧主卡弹出；24/26/28/31/33/35/37 帧七张克隆弹出；76 帧吸回，86 帧合拢落定。声音配置为 `library/sfx/card-cues.json` 的 `cloner-depth-echo`。

源码改编自 video-shotcraft cloner-depth-echo，Apache-2.0；Claude 图标来自 https://claude.ai/favicon.svg，仅用于介绍 Claude。
