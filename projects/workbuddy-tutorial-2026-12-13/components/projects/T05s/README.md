# T05s 两句话反差

把两句相反或互补的话拆成前后两拍：第一句出现在浅色极光里，随后模糊退场；背景在约 0.37 秒内翻暗，留白后第二句逐段亮起。

## 什么时候用

- 口播说“我喜欢你——真的吗？”这类抛出后立即反问的两拍对话。
- 口播说“一方面需要钱，另一方面需要脸”这类两难、反差或互补观点。
- 需要让观众先读完一个方面，再等半拍接收另一面的表达。

适合 AI、商业、财经和生活类口播。两句应当短而对称，且表达上有明确关系。

## 什么时候不用

- 两句话之间没有对照、回应或转折关系。
- 需要同时比较三项以上内容、展示复杂数据，或持续展示网站/录屏时。
- 第二句需要超过一行或包含长段解释时；应改用列表卡或分栏对比。

## 使用

组件文件：`components/projects/T05s/index.tsx`。在 1920×1080、30fps 的 Remotion Composition 中使用：

```tsx
import {T05s} from "./components/projects/T05s";

<T05s
  firstParts={["一方面，", "要钱。"]}
  secondParts={["另一方面，", "要脸。"]}
/>
```

`firstParts` 与 `secondParts` 是按短语拆分的字符串数组，各段会稍微错开。可传 `fontSize`、`purple`、`orange`、`fontFamily` 调整字级和颜色。总时长 156 帧，即 5.2 秒；较长文案会按字符数自动缩小字号。

## 预览

![T05s 预览：一方面要钱，另一方面要脸](../../../library/videos/T05s-poster.jpg)

预览 MP4 尚未上传到视频对象存储，地址会在 `library/videos/manifest.json` 中保持空值。

声音已内置：弹出、轮换与合拢落定按 `contrastive-phrase` 时间表触发；先运行 `scripts/prepare_card_sfx.py --output <工程>/public/sfx`。不要再外加同一条声音。规范与来源见 `library/sfx/README.md`。
