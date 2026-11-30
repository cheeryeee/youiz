# 字体文件

本目录存放项目使用的字体文件。

## 口播字幕：得意黑 `smiley-sans/`

**口播字幕统一用得意黑**（Smiley Sans Oblique，v2.0.1）。

| 文件 | 用途 |
|---|---|
| `SmileySans-Oblique.ttf.woff2` | Remotion / 网页渲染用 |
| `SmileySans-Oblique.ttf` | ffmpeg 烧字幕（ASS）、剪映等桌面软件用 |

- 许可：SIL Open Font License 1.1（字体文件内嵌声明，见 https://scripts.sil.org/OFL ）。可免费商用、可随项目分发，不能单独出售字体文件。
- 得意黑只有一个字重，本身是斜体。不要设 `font-weight: bold`，否则会被伪加粗发糊。
- 字库覆盖常用汉字，生僻字会落到回退字体，渲染后检查一遍字幕。
- 只用于口播字幕。章节标题卡、玻璃卡、3D 金字等仍按各自规范用粗黑体。

**Remotion 里使用**：把 `SmileySans-Oblique.ttf.woff2` 复制到项目的 `public/fonts/`，用 `components/ui-kit/Subtitle.tsx`。组件会在渲染前加载好字体。

```tsx
<Subtitle cues={[{ start: 0, end: 2.5, text: "今天用三分钟" }]} />
```

ffmpeg 烧字幕时，ASS 样式里写 `Fontname=Smiley Sans Oblique`，并用 `fontsdir` 指向本目录。

## 添加字体

将字体文件（.ttf / .otf / .woff2）放入此目录，组件中通过相对路径引用。

## 推荐字体

根据口播视频的场景，建议准备以下类型的字体：

- **标题字体**：粗体、有冲击力，用于大字标题和关键词强调
- **正文字体**：清晰易读，用于要点列表和说明文字
- **数字字体**：等宽或表格数字，用于价格和数据展示
- **代码字体**：等宽字体，用于终端和代码展示

请确保使用的字体拥有合法的使用许可。
