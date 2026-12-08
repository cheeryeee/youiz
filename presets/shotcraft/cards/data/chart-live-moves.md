---
name: chart-live-moves
一句话: 活体图表三式——oscilloscope-stream 示波流线（曲线右端实时写入+突发尖峰）、unit-dot-swarm-regroup 点阵重组（点群三幕迁徙聚成数字）、axis-rescale-shock 轴爆表重标（新值冲出画框逼 y 轴重标）
适用: 数据叙事段落；分别讲"实时性"、"每个数字是一个人"、"增长装不下"
时长: 各 165–192f（5.5–6.4s）
能量: 中高（数据即剧情）
---

<!-- youiz 改写区：改完把 状态 改成 已改 / 不用 -->
## 我的版本

| 项 | 内容 |
| --- | --- |
| 状态 | 已改（C 式已确认并入库） |
| 我的名字 | AxisRescaleCard / 超出预期的数据 |
| 什么时候用（口播说到什么） | 口播提到某个数据突然超出预期、突破原有范围或在某个日期突然破顶时使用。例如：“今年英伟达一路下跌，在一月六号这一天直接破顶了。” |
| 不要用的情况 | 持续上下波动用 A 式；多组不同数据并列比较用 B 式；普通平稳走势不用 C 式。 |
| 背景 | 原预览浅灰色 #ececea，中央白色 #ffffff 圆角卡片；保留原尺寸、位置、边框和阴影。 |
| 主色 | 保留原版：墨黑折线 #2f2f2f、琥珀色爆表段 #b45309，不改成统一橙色或米色主题。 |
| 我的改动 | 只替换原卡中的文字、数字、日期和数据；中英文、数字统一使用粗体 MiSans。其余背景、卡片、间距、线条、圆角、阴影、尺寸、布局、时序和动画不动。 |

### C 式最终确认规范

- 以用户看过的 `axis-rescale-shock.mp4` 原预览为准：浅灰背景、白色圆角卡片、上方居中大标题。原实现来自 video-shotcraft 提交 `cc4cdf4`，不是后续的沙色全屏海报版本。
- **只改文字和数字，字体用粗的 MiSans**。不重写画面、不换模板、不更改背景或强调色，不拉大卡片，不改线宽、动效、停顿或镜头。
- 只能替换已有文字位置，不擅自增加 logo、水印、解释性小字或结论。原有卡头和日期位置可填对应内容，不添加额外一行。
- 沿用原版历史线写入、爆表线冲出卡片、短暂停顿、坐标轴重标、刻度滑换、网格加密、端点标记与真值标签。全段 160 帧，1920×1080、30fps；尾部保持原来的静止。
- 默认例子是“英伟达 · 01/06 破顶”，数据为演示动效的示意数值，不能当作真实股价引用。
- 此卡按用户明确要求保留原背景与 MiSans，优先于统一 FlowBg、配色和字体规范；禁止套用其他版本的 LOOKS.sand / Stage。

入库内容：

- 源码：[AxisRescaleCard.tsx](../../../../components/ui-kit/AxisRescaleCard.tsx)
- [确认版预览](../../../../docs/gallery/clips/ui-axisrescalecard.mp4) · [封面](../../../../docs/gallery/clips/ui-axisrescalecard.jpg)
- [调用说明](../../../../library/ui-kit/README.md#axisrescalecard-超出预期的数据)
- `library/catalog.json`：`T15` 分类 / `UI-AxisRescaleCard`，状态 `ready`。

上游预览：
- [oscilloscope-stream](https://github.com/vincentwei1021/video-shotcraft/releases/download/gallery-media/oscilloscope-stream.mp4)
- [unit-dot-swarm-regroup](https://github.com/vincentwei1021/video-shotcraft/releases/download/gallery-media/unit-dot-swarm-regroup.mp4)
- [axis-rescale-shock](https://github.com/vincentwei1021/video-shotcraft/releases/download/gallery-media/axis-rescale-shock.mp4)

参考实现：`demos/data/chart-live-moves/`

---

## 上游原卡（video-shotcraft，Apache-2.0）

## 意图
图表不是插图是剧情。三式共同前提（实测判例）：**必须真图表语境**
——真轴标/真数据/真文案，灰阶占位条测不出数据叙事的表达力。
A 示波流线：曲线写入点钉在右端上下起伏，旧数据左流出画，中途一次
突发尖峰（振幅 2.2×、读数跳大变强调色）——"实时"不用说出口，还有事件；
B 点阵重组：320 个点（每点≈40 renders）散布→聚三簇（浮 Promo/Launch film/
Explainer 真标签）→列队成柱（真轴标）→聚成点阵大数字 "12,847"——
同一批点，观众能跟着某一颗看它归队；
C 轴爆表：折线正常爬升，新值顶破图表天花板规线冲出 226px（强调色粗线
插进标题区、撞进右上 KPI 数字），停半拍，y 轴"哗"地重标（旧刻度飞出/新刻度滑入/网格
加密/旧线压扁成地平线），新值落回+弹真值标签——用"坐标轴装不下"演增长。

## 三式选型
| 式 | 核心动作 | 适用 |
|----|----------|------|
| A oscilloscope-stream | 采样窗平移 8px/f + 高斯脉冲尖峰（带前兆/余震）+ 刹停真静止 + 刹停后缓推向尖峰 | 监控/实时类产品："活着"的系统 |
| B unit-dot-swarm-regroup | 三幕 spring 错峰迁徙（stiffness 150、damping 13、错峰 8f），簇用向日葵螺旋紧排，终幕点阵拼数字 | 用户量/构成叙事："每个点是一个人" |
| C axis-rescale-shock | 冲出天花板 226px（规线裂口 + 碎屑）+ 重标三联动（刻度换/网格密/旧线压扁）+ 震 10px | 增长曲线高光："off the charts" 字面化 |

## 参数表
| 参数 | 典型值 | 调节手感 |
|------|--------|----------|
| 真语境 | 真标题/真轴标/真单位/真读数 | **入库前提**：灰阶版三条全数被裁，换真语境后全过 |
| 主角色 | 强调色标事件/主角（demo：A 珊瑚红尖峰、B 钴蓝 Launch film 簇、C 赤陶爆表段） | 全灰读不出"哪里是重点" |
| A 流速 | 8px/f | 5.5 已可感，8 更明确；波形纯函数禁随机 |
| B 点数/点径 | 320 / 直径 20px（迁徙中按速度拉成胶囊，封顶 +20px） | 点太少拼不出数字，太小看不见个体；拉伸过长会糊成一片 |
| C 冲出幅度 | 天花板规线外 226px | 80px 版不够"爆"；真的插进标题区才是事故感 |
| 收尾 | 三式都要 ≥36f 真静止 | 数据图表尾漂读作还没播完 |

## 已知坑
- demo 以 video-shotcraft 的示意渲染数据调校（A 深蓝示波屏·渲染农场 fps、B 瓷白信息图·按片型分的渲染量、
  C 沙色瑞士海报·月度渲染量），数值是示意——参数是调校起点非实战定稿，首次实战须以真实素材回验
- 三式的读数 / 刻度 / 标签都按成片字号做（≥32px，主读数 120–176px）；图表撑满画面而不是缩在卡片里
- 三式是三种独立手法不是套餐——同片用两式以上时各 ≤1 次且错开段落
- A 的尖峰事件、C 的重标只能发生一次；重复即廉价
- B 终幕数字字形要预先手算（点数=位点数用满才整齐；参考实现用单线骨架等弧长采样、法向双排，恰好 320 颗无重叠）
- 与 dataviz-landscape-open（抽象数据地景开场）分工：那是开场氛围，
  这三式是段落内的具体数据论证
- 声音：A 尖峰一声警示 tick；B 每幕迁徙一声 whoosh；C 冲出框
  一声 riser、重标一声"哗啦"

## 参考实现
demos/data/chart-live-moves/
（AxisRescaleShockV2.tsx / OscilloscopeStreamV2.tsx / UnitDotSwarmRegroupV2.tsx）


## 用户确认的声音规范（2026-12-08）

每张卡片弹出必须有轻短音效，移动/回收配短掠过，最终重合/汇聚落定另有落点声。保留已确认画面。实例声音配置：`chart-live-moves-a / chart-live-moves-b / axis-rescale-shock`，见 `library/sfx/card-cues.json`；不重复叠加内置和外部声音，密集错峰不漏配。试听：`docs/gallery/approved-sound.html`。原卡只有参考描述时不因补声变成 ready 源码。
