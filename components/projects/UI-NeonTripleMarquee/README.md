## 三行霓虹跑马灯 `UI-NeonTripleMarquee`（2026-12-13 已确认）

话题切换、进入实操、时间跳转、进入总结；也可用于三个问题预告、并列观点、章节提纲、阶段推进或情绪递进。按口播选择三组短词，保留三行反向滚动与交替点亮。库内 FlowBg 0.65，无作者 logo。单次 5 秒，音效使用 Shouzhuo，不重复叠加。四段演示：工具／方法／变现；打开／跟做／完成；过去／现在／未来；重点／记住／行动。调用见 components/projects/UI-NeonTripleMarquee/README.md。

## 使用

在仓库根目录运行 `python components/projects/UI-NeonTripleMarquee/prepare-assets.py ./public`。
从本目录导入 NeonTripleMarquee，在 1920×1080、30fps、150 帧的 Sequence 内调用。NeonTripleMarqueeDemo 为 600 帧连播。

```tsx
<NeonTripleMarquee variant="practice" />
<NeonTripleMarquee words={['提问','验证','改进']} />
```

variant 可选 topic、practice、time、summary。words 是三组短词，默认每组两个汉字；colors 是三种 CSS 颜色。withSfx 默认 true，sfxSrc 可换音轨，backgroundOffsetFrames 可延续共享背景相位。
每行 50 帧，依次点亮；文字持续反向移动，前后各 9 帧渐隐。定稿位置按口播和实际剪辑节奏选择。

随包 MiSans Heavy 子集只覆盖确认版用字，字形原协议在 assets/MiSans-License.txt。换新字时，从 library/fonts/misans/MiSans-Heavy.otf 取完整字体放到 public/neon-marquee/MiSans-Heavy.otf，再检查字形和留白。不要让长句堆满三行。
原参考虽然含音频轨，检测为静音；新轨由 Shouzhuo 合成。actions.json 与 neon.cues.json 使用 20 秒连播时间轴，单段 WAV 已分开。若改变动作时长需重配音效。示例无口播，未校准人声混音。
