# CollabTopicOpener · 主题开场

2026-12-09 用户已确认本例，并要求记录用法、上传入库。组件状态为 `ready`。

**什么时候用**：一期视频开头引出一个主题。例如“大家好，今天第一期视频，我来讲一个最容易被忽略的问题——如何完全发挥你的智能体百分百的实力”。破折号前按当前库普通标题规范做；破折号后的主题在本卡中央框逐字打出，周围六张便签填与主题有关的内容。

**保留什么**：原冷白点阵背景、中央框、六便签位置与层次、工具条、五色光标、错峰入场、漂移、插入点跟随、聚拢和推镜。原 logo 可以去掉，或换成 youiz / 用户提供的 logo；本例为 youiz 文字标识。中文和原有英文都使用粗体 MiSans。仅替换现有文字和标识，不擅自增加解释小字、水印或其他界面元素。

前导句和主题卡是两个场景：新片前导按当前 `DESIGN.md` 和 `production-standards.md`，不把全局标题样式强加到原卡。`ApprovedOpeningBg.tsx` 仅冻结用户已认可的预览背景，供复现本例，不作为全局可选背景，也不回退其他新片的规范。

```tsx
import {CollabTopicOpener} from './components/projects/UI-CollabTopicOpener';

// 原卡：1920×1080，30fps，216 帧（7.2秒）。前导标题在外层单独编排。
<CollabTopicOpener
  topic="如何完全发挥你的智能体百分百的实力"
  titleBreak={8} titleSize={80} brand="youiz"
  notes={[
    {title: '说清楚\n你要什么', meta: '交付结果'},
    {title: '给足资料\n补齐上下文', meta: '已有信息'},
    {title: '选对工具\n开放所需权限', meta: '工具调用'},
    {title: '检查结果\n及时纠偏', meta: '过程验证'},
    {title: '拆解任务\n逐步推进', meta: '执行路径'},
    {title: '复盘反馈\n持续迭代', meta: '结果改进'},
  ]}
/>
```

`brand={null}` 去掉文字标识。需要图形 logo 时仅在原品牌位置替换为用户提供的素材，不自行捏造品牌图标。便签固定六张，光标标签固定五个；`actors` 可替换五个 `{name, initial}`，保持颜色编码一致。`boardTitle`、`episode`、`headerLabel`、`headerDetail` 和 `progressLabel` 对应原有文字槽。

`typeAt=48`、`typeDuration=56`、`gatherAt=98`、`gatherDuration=28` 均为卡片本地帧；按真实口播触发点调整，打字和汇聚声音自动跟随。`titleBreak` 按字符计数；换标题时一起调字号与断行，逐帧检查名牌不压正文或底部进度。尾段留足阅读时间，不缩短原运动来赶口播。

完整确认版：`CollabTopicOpenerExample`，396 帧 / 13.2秒；默认导出亦为此例。0–6秒前导标题，6–13.2秒原卡。正式主题保留原话，不把“百分百”自动改成数字。

## 声音与素材

先运行 `python scripts/prepare_card_sfx.py --output <工程>/public/sfx`，复制 `library/fonts/` 到工程 `public/fonts/`。组件复用已入库的 `UI-ClonerDepthEcho/_fixtures`，无需恢复可选参考目录。

已核实原 MP4 无声音。本例补入切入轻空气声、五光标到场软弹出、实际打字轻敲击、汇聚滑动和最终轻落定；漂移静音。声音已内置，不再外加同一套 `ApprovedCardSfx`；`sound={false}` 或 `CardSfxProvider` 可把声音归属交给外层。音源和许可见 `library/sfx/card-sources.json`，静态默认时间表见 `card-cues.json` 的 `collab-cursor-moves`。

确认版仅有音效，无口播、无 BGM：本机原 BGM 已缺失，不用其他曲目替代。正式成片继续遵守原声优先、人声 > BGM > 新增音效。无口播示例未宣称通过人声混音校准。

## 验证与来源

预览：[`ui-collabtopicopener.mp4`](../../../docs/gallery/clips/ui-collabtopicopener.mp4)，封面同名 JPG；解码结果见 `verification.json`。确认版为 H.264 / AAC、1920×1080、30fps，396帧。

改编自 video-shotcraft `collab-cursor-moves / CursorCastEnsemble`，Apache-2.0；原镜头卡见 `presets/shotcraft/cards/interaction/collab-cursor-moves.md`，上游版权与许可沿用 `presets/shotcraft/` 的说明。
