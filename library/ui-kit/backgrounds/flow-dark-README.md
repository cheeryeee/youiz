# 深色流动渐变背景

千禧年桌面、复古 Windows、QQ2005 和模拟恐怖 B-roll 的默认黑色背景。

```tsx
<FlowBg theme="dark" blur={150} opacity={1.35} />
```

组件以 `#080B12` 为底色，叠加缓慢移动的扩散暖色光晕。运动按 30fps 基准归一化，30fps 与 60fps 输出的实际运动时长一致；60fps 成片应直接使用 60fps Composition。
