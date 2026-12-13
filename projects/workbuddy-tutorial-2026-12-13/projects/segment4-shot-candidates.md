# Segment 4 footage and ready-component audit

Source: `C:/Users/Administrator/Downloads/Generic PnP Monitor (Display) 2026-12-12 03.02 PM.mp4`, 3840×2160, 60 fps, 30.133333 s. Reviewed one-second contact sheet, full-resolution frames 23 / 26 / 28, and extracted new source crops at 23.8 / 26 / 28 seconds. No source UI or final scene was changed.

## Important narration mismatch

The actual instruction requests three videos with **点赞 播放 标题 原链接**, delivered as Excel. It does not request UP主 / 作者, collection timestamp, non-ad filtering, or a particular sorting rule. The visible completed table has **标题 点赞 播放 原链接**, and the output is `B站WorkBuddy教程视频数据_三条视频.xlsx`. The spoken specification is a recommended fuller specification; do not present these real shots as proof that author and collection time were collected. Suitable on-screen distinction: `本次实录字段` for the real four columns, `建议补充 作者与采集时间` on a genuine library card. Do not edit the table to add fabricated fields.

## Sentence coverage

| Narration | Genuine available visual | Missing / treatment |
|---|---|---|
| 第一项 浏览器操控 | 8.8–10.3 browser settings, or 23.8 actual browser-badged instruction | Settings already appeared in segment 3, so use the instruction here |
| 去 B 站找三条 WorkBuddy 教程 整理成表格 | 22.3–24.5 actual original instruction; 25.3–26.2 actual Excel opening and title column | No live Bilibili search or collection was recorded |
| 保留标题 作者 链接 播放量 | 23.8 actual result headers and 28.0 original-link column | Author is not in the visible real table; use a recommended-fields card, distinguish from actual output |
| 按当前搜索结果取三条 也把采集时间留下 | Actual instruction says three; result says first three | No search sorting screen and no collection timestamp field shown. 14:52 is message time, not collection timestamp |
| 屏幕里看到什么 表格就写什么 | 23.8 result headers / actual numbers; 26.0 genuine generated table | Cannot show side-by-side source reconciliation because no Bilibili page footage exists |
| 自己的标签页组里操作网页 | No genuine browser tab group shot | Use explanatory ready card labeled 操作方式 / 使用提示; not a mocked browser tab bar |
| 不占用系统鼠标 可以做其他事 | No simultaneous independent mouse demonstration | Explain with library card; don't depict unrecorded successful concurrent work |
| 检查表格 点回原页面 核对标题作者链接 | 26.0 title rows and 28.0 three clickable-looking real original links | No actual click-through, Bilibili source page, or author verification recorded |
| 验证码由我处理 缺数字不能猜 | No CAPTCHA or missing-data case filmed | Use instruction/checklist card, no fake CAPTCHA UI |
| 检查广告 无关结果 | Actual titles can be shown at 26.0 | Cannot certify results are ad-free. No advertisement badge or search context filmed |
| 能回到原页面核对的资料 | 27.5–29.6 original hyperlink column | Show real URLs as output, not as evidence of source verification |
| 先收三条 换主题也能复用 写清范围字段 | Real spreadsheet shows three rows | Closing ready-component process/checklist suitable |

## Verified readable crops

All coordinates are source pixels `(x,y,width,height)`. Retain true aspect ratio in MediaFrame. The original recording changes zoom, so these boxes apply to the specified timestamp, not indiscriminately across the whole clip.

| Object | Time | Crop | Verification |
|---|---:|---|---|
| Original task instruction and completed status | 23.8 | `(1290,130,1280,720)` | Already prepared as `public/segment3/instruction.png`; genuine browser badge, task text and duration |
| Actual result header + first row | 23.8 | `(1360,900,1120,630)` | `preview/segment4-candidate-audit/fields-crop.png`; all four real column names readable, first row 696 likes / 2.2万 views; bottom row title is cropped, so use for fields, not full title |
| Wider actual chat + generated table | 26.0 | `(1350,80,2448,1377)` | Existing `public/segment3/result.png`; stable, includes filename and three rows |
| Three title rows close-up | 26.0 | `(2600,480,1240,630)` | `preview/segment4-candidate-audit/titles-crop.png`; all three rows visible. A native AI编辑 hover chip obscures part of first title, and long text clips at source edge, so don't claim every title character readable |
| Three actual original links | 28.0 | `(1900,280,1200,540)` | `preview/segment4-candidate-audit/links-crop.png`; actual original-link header and three URLs. Native pointer obscures part of third link. Good to illustrate link column, not complete text transcription |
| Browser settings / installed extension | 9.5 | `(850,390,2080,1170)` | Existing `public/segment3/browser-installed.png`; shows installed state, not connection handshake |

Link close-up could be shifted to x=2030 to exclude a thin leftover playback column at left, but preserve the actual original-link header and table edges. No need to obscure genuine pointer or redraw UI.

## Actual ready demo review

Read `library/catalog.json`, `skills/youiz-remotion-output/SKILL.md`, and component handbook. All four IDs below are **ready**, source `components/ui-kit/<Name>.tsx`, video `docs/gallery/clips/ui-<lowercase-name>.mp4`. Reviewed actual demo frames at 0.4, 1.8, 3.8, 6.0 seconds; evidence: `preview/segment4-candidate-audit/contact.jpg`, individual frames beside it. Demo backgrounds reflect older gallery output: production must retain current FlowBg specification, native card surface, fonts and CardSfx.

| Candidate | Observed actual motion / visual | Best use here | Selection judgment |
|---|---|---|---|
| UI-GlassCard | Tilted gradient frosted cards, icon at left; cards build into a grid by 1.8 s | Parallel recommended fields or checks stated in one breath | Strong choice for fields / metadata. Keep semantic n values, no repeated color on same screen. Do not frame it as real software output |
| UI-SubtopicCards | Wide red group plate; individual columns turn yellow cumulatively as discussed | Final 3 checks such as 数量范围 / 字段完整 / 来源可核对 | Strong choice if lines return to individual checks. Gives variety from earlier ChromeCards. Too much structure for a brief four-name list |
| UI-CameraFlight | One black step card centered, camera flies to next in 3D; successive PLAN / BUILD / SHIP nodes | Ordered instruction summary 搜索 / 整理 / 核对 if sufficient narration time | Optional third candidate. No live browser-search footage; don't use flight as if it were filmed interaction. Narration mostly discusses conditions, so GlassCard and SubtopicCards fit more directly |
| UI-RecedeStack | Previous card dims and recedes left, next occupies front; at 6 s three layers stay visible | Actual output recedes, foreground adds missing author/time or source-check guidance | Strong transition choice for real-output → recommended check distinction. Must visibly offset foreground/background; fully overlapping same-size plates hide the effect |

Recommended combination: real instruction → GlassCard recommended fields → real result/links → SubtopicCards verification checklist; a single RecedeStack transition can explicitly preserve actual output while adding recommended missing metadata. Do not repeatedly reuse CameraFlight/ChromeCard just to fill footage gaps. All diagrams should show requirements or checks, not imply missing operations were successfully recorded.

No edits to src/index.tsx, render.mjs, or final scene files. Only this audit and independent preview evidence were created.
