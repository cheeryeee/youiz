# UI-AvatarBracketCarousel 固定句槽 + 声音队列

保留 Shotcraft `avatar-bracket-carousel` 的构图与轮播：句子两侧固定，中间四角对焦框锁定圆形图标，头像队列垂直 spring 切换三次。

## 什么时候用

口播说到一个对象的某个具体方面，想把它放进固定句式里强调时使用。例如：“视频质感的第一要素，你的声音处理”。本例的队列项统一为“声音”，圆形图标使用声波线条。

## 什么时候不用

- 需要并排展示多个互不相关的要点时，用 GlassCard 或 SubtopicCards。
- 需要展示网站、录屏或真实人物/物品时，使用对应素材展示方式。

## 使用

组件文件：`components/projects/UI-AvatarBracketCarousel/index.tsx`。在 1920×1080、30fps Remotion Composition 中使用：

```tsx
import AvatarBracketCarousel from "./components/projects/UI-AvatarBracketCarousel";

<AvatarBracketCarousel />
```

可选 `leftText`、`role`、`rightText` 替换句子左右和轮播标签，队列图标与数量、对焦框、背景及动画沿用原卡片。默认时长 156 帧（5.2 秒）。

## 预览

![UI-AvatarBracketCarousel 预览](../../../docs/gallery/clips/ui-avatarbracketcarousel.jpg)

视频：`docs/gallery/clips/ui-avatarbracketcarousel.mp4`。

声音已内置：弹出、轮换与合拢落定按 `avatar-bracket-carousel` 时间表触发；先运行 `scripts/prepare_card_sfx.py --output <工程>/public/sfx`。不要再外加同一条声音。规范与来源见 `library/sfx/README.md`。
