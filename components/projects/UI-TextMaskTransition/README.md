# 主题字穿入

## 主题字穿入 · 文字视频遮罩 `UI-TextMaskTransition`（2026-12-12 已确认）

切换大主题、进入小节或步骤、句末换镜、口播接实操、观点接案例、切换时间或对象、开场入题或进入总结。按口播的语义和停顿选位置，整条视频都能用，不必每个停顿都加。主题字取自前一句关键词或下一节主题，如“AI工具”“实操”“第一步”。涉及真实图片、视频或数据时，结合口播在线查找并核实来源。

外层用库内 FlowBg（0.65），字里直接播放下一幕；55–79 帧加速放大到全屏，下一幕从第 0 帧连续播放，不能重启。示例接第 16 张纯白 Claude 聚光卡，共 7.6 秒。保留原声，穿入只加一次 Shouzhuo 转场声，无作者 logo。调用及换字见 components/projects/UI-TextMaskTransition/README.md。

## 使用

在仓库根目录执行 `python components/projects/UI-TextMaskTransition/prepare-assets.py --public-dir ./public`。用自己的下一幕时可加 `--no-demo`，只安装音效。

```tsx
import TextMaskTransition from './components/projects/UI-TextMaskTransition';
import {staticFile} from 'remotion';

<TextMaskTransition />
<TextMaskTransition src={staticFile('demo.mp4')} />
<TextMaskTransition title={customTitle}><NextScene /></TextMaskTransition>
```

默认示例为 1920×1080、30fps、228 帧。外层 Sequence 覆盖下一幕的实际时长，至少保留到第 82 帧让转场声收尾。children 优先于 src；muted 仅控制视频原声，withSfx={false} 可关闭穿入声，sfxSrc 可改音源。不要将含转场的完整预览再用作下一幕。

换字：按 title-geometry.json 的格式传 title，paths 为在 1920×1080 画布居中排版的 MiSans Heavy 字形路径数组，origin 为靠近画面中心的粗实笔画内部坐标。默认取“工”的竖笔中心。更换时重算路径和原点，检查第 78 帧已铺满画面。字体及协议见 library/fonts/misans/。示例图标与用途出处见相邻 UI-SpotlightHeroCard 的 image-sources.json 和 usage-evidence.json。
