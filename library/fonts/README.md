# 字体文件

本目录存放项目使用的字体文件。所有组件通过 `components/ui-kit/fonts.ts` 统一加载字体。

**Remotion 里使用**：把本目录整个复制到项目的 `public/fonts/`，保留子目录。组件 import `./fonts` 时会自动注册全部字体，并在字体就绪后才开始渲染。

## 字体分工

| 用途 | 字体 | 目录 | `FONTS` 键 |
|---|---|---|---|
| 大标题：开场标题、金句、背景大字 | 玄宗体（书法） | `xuanzongti/` | `display` |
| 二级标题：章节标题卡、小类进度卡、玻璃卡、卡片标题 | 阿里妈妈数黑体 | `alimama-shuheiti/` | `heading` |
| 口播字幕 | 得意黑 | `smiley-sans/` | `subtitle` |
| 英文点缀：中文标题下面或旁边的小字英文 | HarmonyOS Sans 细体 | `harmonyos-sans/` | `accent` |

正文、数字、代码等其他文字没有指定字体，按组件原样。

### 玄宗体 `xuanzongti/`

![样例](xuanzongti/sample.png)

唐玄宗《鹡鸰颂》书法集字，覆盖 GB2312 常用字。

- **用在**：一期里最重要的几个大字。开场标题、核心金句、BackdropTitle 背景大字、AccentTitle 默认字体。
- **不要用在**：字幕、卡片里的小字、长句。书法字小字号看不清，超过 8 个字也会显得乱。字号建议 1080p 下不小于 100px。
- 同屏只放一处书法字，其他标题用数黑体，避免抢戏。
- 每期用 2–4 次，不要每个画面都用。
- 文件 38 MB，第一次加载慢一点，属于正常现象。
- 版本 v0.1，是 AI 生成后描摹的字形，个别字可能不好看。渲染后检查一遍，不满意就换数黑体。
- 许可：SIL OFL 1.1，见 `xuanzongti/LICENSE`。

### 阿里妈妈数黑体 `alimama-shuheiti/`

字形饱满、方正，有科技和时尚感，只有一个 Bold 字重，覆盖 GB2312 常用字。

- **用在**：二级标题。章节标题卡的中文、小类进度卡的大类标题和小类名、玻璃卡文字，以及各种卡片和面板的标题。
- 一个画面里有书法大标题时，其余标题都用它。
- 许可：阿里妈妈免费授权，可商用，不能单独出售或转授权，也不能修改它的法律声明。见 `alimama-shuheiti/LICENSE.txt`。

### 得意黑 `smiley-sans/`

| 文件 | 用途 |
|---|---|
| `SmileySans-Oblique.ttf.woff2` | Remotion / 网页渲染用 |
| `SmileySans-Oblique.ttf` | ffmpeg 烧字幕（ASS）、剪映等桌面软件用 |

- **口播字幕统一用得意黑**，组件 `components/ui-kit/Subtitle.tsx`。
- 只有一个字重，本身是斜体。字体已注册成全字重区间，设任何 `fontWeight` 都不会伪加粗。
- 生僻字会落到回退字体，渲染后检查一遍字幕。
- 只用于口播字幕。
- ffmpeg 烧字幕时，ASS 样式里写 `Fontname=Smiley Sans Oblique`，并用 `fontsdir` 指向 `smiley-sans/`。
- 许可：SIL OFL 1.1（字体文件内嵌声明）。

### HarmonyOS Sans `harmonyos-sans/`

只收了拉丁字母版的 Thin（100）、Light（300）、Regular（400）、Medium（500）四个字重。用户给的压缩包里还有中文版、粗字重、斜体和阿拉伯文，没有收进仓库。

- **用在**：英文点缀。中文大标题下面或旁边跟一行细小英文，例如"为什么自己做 / WHY DO IT YOURSELF"。
- 全大写，字距拉宽（0.3–0.5em），字号是中文的 12–16%，颜色比中文浅一点（白色 70–80% 不透明度）。
- 字重：深色背景、字号 24px 以上用 Thin；字号小于 24px 或背景花用 Light，避免太细看不清。
- 章节标题卡的英文行、小类进度卡顶栏的序号也用它。
- 组件 `components/ui-kit/AccentTitle.tsx` 做好了中文加英文点缀的组合：

```tsx
<AccentTitle title="自己做" accent="Do it yourself" />                       // 玄宗体 + 下方细英文
<AccentTitle title="账号就是说明书" accent="Account as manual" font="heading" placement="side" />  // 数黑体 + 右侧竖排英文
```

- 许可：华为 HarmonyOS Sans 字体许可，免费商用。文件内只写了版权声明，没附完整许可文本，以华为官方发布的许可为准。

## 添加字体

将字体文件（.ttf / .otf / .woff2）放入此目录的子目录，在 `components/ui-kit/fonts.ts` 的 `FACES` 里登记。请确保使用的字体拥有合法的使用许可。

## MiSans：原卡片的粗体文字

`misans/MiSans-Heavy.otf` 随 AxisRescaleCard、OptionSelectCard 和 CircleIrisTransition 组件使用，用于中英文和数字，保持用户确认的粗字形。这些原卡是其他字体分工的明确例外。复制到项目 `public/fonts/misans/`；组件自动加载，避免依赖机器上是否装了 MiSans。字体原许可一并保留于 `misans/MiSans-License.txt`。
