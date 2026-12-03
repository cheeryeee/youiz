# 指尖工坊 · 免费鼠标皮肤介绍片

31.7 秒 / 1920×1080 / 60fps 的整片案例，口播为用户自录。画面全部由代码生成：网站界面按 `cursor.douyouai.xyz` 的 CSS 复刻，鼠标光标用安装包里的动画帧播放。

## 文件

| 文件 | 作用 |
| --- | --- |
| `index.tsx` | 入口，导出 `CursorSite`（Remotion Composition 组件） |
| `data.ts` | 口播词级时间、字幕、触发词、皮肤与状态表、安装包内容 |
| `kit.tsx` | 皮肤光标、浏览器窗口、站点界面基础件 |
| `scenes.tsx` | 七个场景：开场 / 首页 / 热门 / 八种状态 / 安装 / 自制鼠标 / 结尾 |

## 依赖

- 组件：`components/ui-kit/` 的 `FlowBg`（浅色流动背景）、`Subtitle`（得意黑字幕）、`Sfx`（音效）、`fonts`
- 素材：`public/cursor/` 下的 `skins/`（光标雪碧图）、`site/`（logo 与卡片图）、`voice.mp3`
- 音效：`public/sfx/` 下的 pop / whoosh / ding，另有合成的 `click.wav`

素材不在仓库里（`*.mp4`、`*.wav`、`*.mp3` 已被 .gitignore 忽略）。光标雪碧图的生成方式：

1. 解压 `动态鼠标皮肤合集_8套.zip`，取每套的 `GIF动态表情包/*.gif`（512×512，12 帧，80ms/帧）；
2. 奶蛙与可莉的 GIF 背景是不透明黑色，按“从边缘泛洪去黑 + 去除大块封闭黑区”抠图，再拼成 12 帧横排雪碧图，单帧 256px；
3. 老吴日常不在合集里，取网站安装包 `runtime/128/*.png`；
4. 热点从 `.ani` / `.cur` 的 128px 图像读出，见 `data.ts` 的 `hotspot()`。

## 渲染

```bash
npx remotion render src/index.ts CursorSite out/cursor/zhijian-1080p60.mp4
```

## 注意

- 网站对可莉安装包标注“ANI 仅 76 字节、尚未验证可安装”，所以安装演示用奶蛙，可莉只做预览动画。
- 结尾一句由画面大字承担，不再重复字幕。
