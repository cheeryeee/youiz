# 新做组件流程

**前提：用户当次明确授权新做组件。** 没有授权时只复用、改写 `ready` 组件。

## 1. 定做什么

- 先写一句“观众要看懂的变化”：谁 → 变成什么。例如“三个步骤 → 依次被点到，最后看全貌”。写不出这句话就先别做。
- 查重：`library/catalog.json` 里已有同一动作（只是颜色或内容不同）就不新做。
- 找手法来源：`presets/shotcraft/cards/` 的镜头卡、参考视频拆解。只借动作逻辑，外观按 [DESIGN.md](../DESIGN.md)。

## 2. 写组件

- 放在 `components/ui-kit/<Name>.tsx`，一个文件一个组件，默认导出和具名导出都给。
- 第一段注释写：这个组件做什么、改编自哪张卡（如有）、背景是否透明。
- 内容全部走 props：文字、数量、触发帧、尺寸。默认值能直接出一个合格画面。
- 底层照用：`FONTS`、`chrome.tsx` 的配色令牌、已有组件（卡片优先用 `ChromeCard`、`GlassCard` 组合）。不新造颜色，不手写阴影。
- 背景透明，由调用方垫 `FlowBg`。
- 时间只接收帧号（`at`、`litAt`、`animateFrom`），不在组件里写死口播时间。

- 每张卡片默认内置 `CardSfx`：弹出、移动和最后重合/落定有对应声音，跟随触发帧 props。外层已有统一音轨时用 Provider 明确单一归属。先准备本地 `public/sfx/` 文件。

## 3. 做演示

- 在演示工程里写一个 `Demo<Name>`：默认黑色微弱渐变 `FlowBg` 打底，中性文案，1920×1080 / 30fps，6–10 秒，结尾留 1 秒稳定帧。标题用粗体 MiSans，白字配黄色重要名词，不加英文装饰小字；保留原卡的任务按原卡规范出预览。
- 抽开始、中间、结束和每个动作落位帧看，按 [交付门禁](delivery-gate.md) 第 2 节查。长文案、短文案各测一次。
- 导出后解码检查非静音 AAC、逐张出现与最后合体的声音、峰值及口播可懂度。预览提供声音控件，不因密集动画漏配。
- 渲染 mp4 和 960×540 的 jpg 封面，放到 `docs/gallery/clips/ui-<name>.mp4|jpg`。

## 4. 入库

- `library/catalog.json` 对应分类下加一条：`id`（`UI-<Name>`）、`name`、`source`、`poster`、`video`、`duration`、`status: "ready"`、`external: false`、`useWhen`、`tags`；改编自镜头卡的加 `basedOn`。
- `library/videos/manifest.json` 加同一条视频。
- [组件手册](components.md) 加一节，[组件选择](component-guide.md) 的对照表加一行。
- `library/ui-kit/README.md` 加用法和参考图。
- 改编自 shotcraft 的，把对应卡片的“我的版本”表填好，状态改成“已改”，`presets/shotcraft/INDEX.md` 同步。

## 5. 用户认可

把演示视频给用户看。认可了才算入库；没认可的保留在分支上，不进片子。
