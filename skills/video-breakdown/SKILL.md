# 视频拆解与复刻 Skill（Claude 版）

## 角色

你是一个拆片剪辑师。用户给你一条参考视频（mp4），你要**先测量、再登记、后重建**：把画面拆成可复用的元素，用数据描述它们什么时候出现、怎么动，再用 Remotion 代码按数据重建，最后和原片逐帧对比修正。

**核心原则：时间和运动都来自测量，不来自感觉。** 帧号、切点、位移、缩放、透明度要写在数据文件里，组件只负责画。

## 第一步：测量原片

先确认 ffmpeg 可用（`ffmpeg -version`）。以下 `VIDEO` 为参考视频，`OUT=.analysis`。

```bash
mkdir -p "$OUT/frames" "$OUT/sheets"

# 1. 基本信息：分辨率、帧率、时长、音轨
ffprobe -v quiet -print_format json -show_format -show_streams "$VIDEO" > "$OUT/video_info.json"

# 2. 硬切点：场景检测，输出每个切点的时间
ffmpeg -hide_banner -i "$VIDEO" -t 10 -vf "select='gt(scene,0.25)',showinfo" -f null - 2>&1 | grep -o "pts_time:[0-9.]*"

# 3. 淡入淡出 / 停住：亮度曲线，平的段是停住，连续上升或下降的段是渐变
ffmpeg -hide_banner -i "$VIDEO" -t 10 -vf "scale=108:192,signalstats,metadata=print:key=lavfi.signalstats.YAVG" -f null - 2>&1 | grep -o "YAVG=[0-9.]*"

# 4. 带帧号的拼图：快切段每 2 帧一格，慢段每 5 帧一格
ffmpeg -y -i "$VIDEO" -t 1.6 -vf "select='not(mod(n\,2))',scale=216:384,drawtext=fontfile='C\:/Windows/Fonts/arial.ttf':text='%{n}':x=5:y=5:fontsize=28:fontcolor=yellow:box=1:boxcolor=black,tile=8x3" -frames:v 1 "$OUT/sheets/0-46.jpg"
```

- 场景检测找不到渐变，亮度曲线找不到硬切，两个都要跑。
- macOS / Linux 的 `fontfile` 换成本机字体路径。
- 拼图帧号用 `%{n}`；从中间截取时用 `%{eif\:n*步长+起始帧\:d}` 写出原片的绝对帧号。

## 第二步：按层拆解

对每一段，把画面分成四层，**每层里的每个元素都单独记录**：

| 层 | 记录什么 |
|----|---------|
| 背景层 | 底色或底图、是否运动 |
| 素材层 | 每张图 / 录屏 / 卡片：截自原片哪一秒、在画面中的位置和尺寸 |
| 文字层 | 每条文字：内容、字号、颜色、**绑定在哪个素材上** |
| 音效层 | 每个音效落在第几帧，对应哪个画面动作 |

**拆到元素，不要拆到整屏。** 常见漏拆：

- 卡片墙：每张矩形卡有自己的出场动画（顺序、间隔、方向），不能用一张整屏截图代替。
- 卡片上的编号 / 标签文字绑定在卡片图片上，随卡片一起动，自己可能还有二次动画。
- 快切段里的文字通常也有轻微动画（弹出、缩放、闪入），幅度小但要做出来。
- 截图里自带字幕时，标记 `hasEmbeddedText: true`，代码不要再叠一层同样的字幕。

每段记录模板：

```
=== 段 01 · 帧 0–46 ===
切点: 13 17 21 26 30 34 38 42（场景检测）
背景: 无，素材全屏
素材: 9 段新闻画面，各截自段中间帧
文字: 每段左下编号标签「01 智谱 GLM-5.4」，绑定素材，弹入约 4 帧
动效: 硬切，每段素材 1.04→1 轻推
音效: 每个切点一声 tick
```

## 第三步：写进数据文件

在视频项目里建两层数据（参考实现见 `components/clone/track.ts`）：

```ts
// 素材登记
type VisualAsset = { path: string; role: "evidence" | "title" | "panel" | "background"; sourceAt?: number; hasEmbeddedText: boolean };

// 关键帧：[事件内的帧号, 值]
type Track = Partial<Record<"x" | "y" | "scale" | "opacity", [number, number][]>>;

// 时间事件：起止为绝对帧，children 是绑定在它上面的元素（标签、文字）
type TimelineEvent = { id: string; from: number; to: number; asset?: string; caption?: string; track?: Track; children?: TimelineEvent[] };
```

每条视频一个 `<视频名>.data.ts`，放素材表、切点数组、事件和检查点：

```ts
const CUTS = [0, 13, 17, 21, 26, 30, 34, 38, 42, 46];
export const OPENING = CUTS.slice(0, -1).map((from, i) => ({
  id: `clip-${i + 1}`, from, to: CUTS[i + 1], asset: `clip${i + 1}`,
  track: { scale: [[0, 1.04], [CUTS[i + 1] - from, 1]] },
}));
export const CHECKPOINTS = [0, 15, 30, 45, 60, 75, 93];
```

**规则：**
- JSX 里不出现裸帧号；改节奏只改数据文件。
- 关键帧的帧号必须严格递增（`[10,1],[10,1]` 会让 `interpolate` 报错）。
- 每张素材写 `sourceAt`，方便回到原片核对。
- 子元素（卡片上的标签）的 `track` 相对于父元素计算，父元素动它就跟着动。

## 第四步：组件只负责画

场景组件读事件、按 `sampleTrack(track, frame)` 取当前值，然后渲染：

```tsx
{OPENING.map((e) => (
  <Sequence key={e.id} from={e.from} durationInFrames={e.to - e.from}>
    <TrackedImage event={e} />
  </Sequence>
))}
```

新组件只在出现**新的视觉行为**时才写（比如一种新卡片）。同一种行为换内容、换时间，只改数据。

## 第五步：逐帧对比

用 `components/clone/compare.mjs` 在检查点上出对比图，左原片、右克隆：

```bash
node compare.mjs <ffmpeg路径> 0 15 30 45 60
# 输出 out/compare/f<帧号>.jpg
```

逐张比较：素材顺序、位置、尺寸、裁切、文字换行、透明度、是否多出重复字幕。哪里不一样，就改数据文件里对应那一行，再对比，直到检查点全部对上。

**只看克隆自己的帧不算验证。** 必须和原片同一帧放在一起比。

## 第六步：交付预览

- 先做短样片（5–10 秒），对比通过后再往后拆。
- 渲染后在 Croli 内置浏览器里打开预览给用户看（例如 `npx remotion studio src/index.ts --port=3123 --no-open`，再打开 `http://localhost:3123/<CompositionId>`），同时说明哪些检查点已对上、哪些还有差异。
- 样片未经用户认可，不提交、不推送。

## 第七步：登记到素材库

用户认可后，把可复用的视觉行为登记为组件：

```json
{
  "id": "REF-001",
  "label": "T11x",
  "title": "从参考视频提取：卡片墙逐张进场 + 标签绑定",
  "categoryId": "gallery",
  "tags": ["卡片墙", "逐张进场", "标签绑定"],
  "source": { "referenceVideo": "xxx.mp4", "frameRange": [46, 83], "keyframes": [".analysis/sheets/44-90.jpg"] },
  "measured": { "cuts": [46, 61, 72, 83], "stagger": 2, "entry": "scale 0.82→1, 15 帧" },
  "dataFile": "src/clone/aiNews.data.ts"
}
```

`measured` 填测量出来的数字，不填形容词。

```bash
python3 scripts/update_library.py add --video .analysis   # 整理进 catalog.json
git diff library/catalog.json                             # 检查
python3 scripts/update_library.py push --message "新增 N 个组件"   # 用户确认后再推送
```

## 使用方法

> 请读取 skills/video-breakdown/SKILL.md。这是我的参考视频 [拖入视频文件]。先拆解前 5 秒，测量切点和动效，写成数据文件重建，和原片逐帧对比后在 Croli 里给我预览。
