# 字体文件

本目录存放项目使用的字体文件。组件通过 `components/ui-kit/fonts.ts` 统一加载字体。

**Remotion 里使用**：把本目录整个复制到项目的 `public/fonts/`，保留子目录。组件 import `./fonts` 时只加载当前标题使用的 MiSans 和字幕使用的得意黑，等待就绪后才开始渲染。历史字体文件和许可保留，需要旧场景时显式调用 `loadFonts({legacy: true})`，不再让未使用的旧字体拖慢每次渲染。

## 字体分工

| 用途 | 字体 | 目录 | `FONTS` 键 |
|---|---|---|---|
| 大标题：开场、章节大字、片尾、背景大字 | MiSans Heavy，粗体、正体 | `misans/` | `display` |
| 二级标题、章节卡、卡片标题 | MiSans Heavy | `misans/` | `heading` |
| 用户提供的原有英文内容 | MiSans，无衬线 | `misans/` | `accent` |
| 口播字幕 | 得意黑 | `smiley-sans/` | `subtitle` |

标题不再使用书法体，也不再要求中文旁边或下面配一行英文。不要为装饰自动生成英文意译、副标题或解释小字。正文、数字和原卡文字按组件自身规范，不改变原卡布局。

## MiSans：默认标题字体

`misans/MiSans-Heavy.otf` 用于中英文标题与数字，保持大号粗体。1080p 大标题建议 132–160px，默认 148px；字重 900，正体，不加斜体、描边或额外装饰。

新标题以白色为主，只把最重要的名词标黄。例如“Codex 全流程使用教学”中，Codex 黄色，其余白色。背景通常为黑色配很微弱的渐变。

```tsx
<AccentTitle title="Codex 全流程使用教学" highlight="Codex" size={148} />
```

配合 `<FlowBg />` 的默认黑色微弱渐变使用。旧 `accent`、`font`、`placement` 和 `accentColor` 仅兼容历史调用，不再渲染装饰英文或切换标题字体。章节卡的 `subtitle` 也不再必填，仅在用户明确提供该行内容时使用。

复制到项目 `public/fonts/misans/`，组件等待内置字体加载，避免依赖机器上是否安装 MiSans。字体许可保留于 `misans/MiSans-License.txt`。

AxisRescaleCard、OptionSelectCard、CircleIrisTransition 继续沿用各自确认的粗体 MiSans、原背景、布局和动画，不因新标题页规范被重绘。

## 得意黑 `smiley-sans/`

| 文件 | 用途 |
|---|---|
| `SmileySans-Oblique.ttf.woff2` | Remotion / 网页渲染用 |
| `SmileySans-Oblique.ttf` | ffmpeg 烧字幕（ASS）、剪映等桌面软件用 |

- **口播字幕统一用得意黑**，组件 `components/ui-kit/Subtitle.tsx`。
- 只有一个字重，本身是斜体。字体已注册成全字重区间，设任何 `fontWeight` 都不会伪加粗。
- 生僻字会落到回退字体，渲染后检查一遍字幕。
- ffmpeg 烧字幕时，ASS 样式里写 `Fontname=Smiley Sans Oblique`，并用 `fontsdir` 指向 `smiley-sans/`。
- 许可：SIL OFL 1.1（字体文件内嵌声明）。

## 历史字体资源

以下文件为历史素材保留，不作为当前标题默认字体，不再沿用其旧标题排版要求：

| 字体 | 目录 | 资源与许可 |
|---|---|---|
| 玄宗体 | `xuanzongti/` | 唐玄宗《鹡鸰颂》书法集字，GB2312 常用字，v0.1，约 38MB；SIL OFL 1.1，见 `LICENSE` |
| 阿里妈妈数黑体 | `alimama-shuheiti/` | 单一 Bold 字重、GB2312 常用字；可商用，不可单独出售或转授权，不修改法律声明，见 `LICENSE.txt` |
| HarmonyOS Sans | `harmonyos-sans/` | 拉丁字母 Thin / Light / Regular / Medium；遵循华为官方字体许可，文件内保留版权声明 |

## 添加字体

将字体文件（.ttf / .otf / .woff2）放入此目录的子目录，在 `components/ui-kit/fonts.ts` 的 `FACES` 里登记。保留字体原许可。
