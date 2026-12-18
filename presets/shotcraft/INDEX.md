# 镜头预设（来自 video-shotcraft）

共 124 张卡。逐张打开 `cards/` 里的文件，在顶部“我的版本”表里填什么时候用、改动，并把状态改成 已改 或 不用。
改好的卡再按 youiz 规范重做成 `components/ui-kit/` 组件并登记 catalog。

镜头卡、用户规范、许可和上游视频链接始终保留。未被成片组件导入的参考实现 `demos/`、`lib/` 改为按需恢复：需要查看或复刻原源码前，运行 `python scripts/reference_sources.py`（从仓库根目录）。脚本按 `reference-sources.json` 固定提交和文件校验和恢复到原路径；有本地 Git 历史时无需联网，不覆盖已修改的文件。`python scripts/reference_sources.py --check` 核验恢复结果。已入库的 ready 组件不需要这一步。

## 镜头运动 `camera`（10）

| 状态 | 卡 | 一句话 | 预览 |
| --- | --- | --- | --- |
| 已改 | [basic-3d-scene](cards/camera/basic-3d-scene.md) | 已重做成 CameraFlight。impress.js 式空间演示：卡片以不同位置/旋转/缩放散布 3D 空间，相机取各步姿态之逆依次飞行对齐，末步拉到  | 1 |
| 待改 | [crash-zoom-punch](cards/camera/crash-zoom-punch.md) | 全景一拍急推到目标特写（6f），落位二选一——过冲回弹（弹性）或撞停震屏（重量） | 1 |
| 待改 | [cursor-flyover](cards/camera/cursor-flyover.md) | 整页俯瞰后，相机依次飞到四个功能区 zoom-in 特写，SVG 光标先一步到位指点、点击留下涟漪并触发界面响应，最后拉 | 1 |
| 待改 | [depth-layer-moves](cards/camera/depth-layer-moves.md) | 分层深度运镜——多层视差滑轨：3 层速度梯度横移出纵深，滑轨落定时主角浮起 | 1 |
| 待改 | [graze-face-tour](cards/camera/graze-face-tour.md) | 大倾角贴面游走特写——镜头贴着 UI 表面低飞掠过（侧栏树/顶栏/列表当地形），页面文字初始悬浮在界面上空带同形软影，随 | 1 |
| 待改 | [overhead-camera-moves](cards/camera/overhead-camera-moves.md) | 俯拍揭示两式——tilt-reveal 俯仰抬正揭示、overhead-tabletop-drop 桌面卡阵横滑骤降扎入 | 2 |
| 待改 | [space-camera-moves](cards/camera/space-camera-moves.md) | 3D 空间化运镜两式——exploded-view 爆炸分解（构件沿 Z 炸开再合体）、drone-dive-landi | 2 |
| 待改 | [steep-tilt-glide](cards/camera/steep-tilt-glide.md) | 固定镜头下直立页面以 60° 强透视侧立（右近左远），页面自身沿其 3D 横面方向滑移掠过镜头（物动镜不动），滑移带速度 | 1 |
| 待改 | [tension-camera-moves](cards/camera/tension-camera-moves.md) | 情绪运镜两式——bullet-time 冻结环绕、pull-back 拉远孤立，相机替观众"感受"而非"看" | 2 |
| 待改 | [terminal-3d](cards/camera/terminal-3d.md) | 三个终端窗散布 3D 空间，相机窗间飞行、途中正弦拉远，每到一窗打字机敲命令、结果逐行滑出——命令执行的空间叙事流 | 1 |

## 数据 `data`（5）

| 状态 | 卡 | 一句话 | 预览 |
| --- | --- | --- | --- |
| 待改 | [before-after-slider-scrub](cards/data/before-after-slider-scrub.md) | 前后对比拉杆——"处理前/后"两版叠放，分割杆先猛甩后慢扫，杆过处新版"显影"揭出 | 1 |
| 已改（C 式） | [chart-live-moves](cards/data/chart-live-moves.md) | 超出预期的数据：AxisRescaleCard 保留原版浅灰底和白卡，只替换文字数字，统一粗体 MiSans | 3 |
| 待改 | [gauge-readout-moves](cards/data/gauge-readout-moves.md) | 仪表读数两式——needle-sweep-selftest 满弧扫针（点火自检指针甩满全弧再回落真值）与 tape-sc | 2 |
| 待改 | [scroll-brake-moves](cards/data/scroll-brake-moves.md) | 长卷急刹两式——changelog-scroll-brake 基本款（高速长卷指数减速精准停位+目标抬升）与 brake | 2 |
| 待改 | [timeline-travel](cards/data/timeline-travel.md) | 时间轴横移——镜头沿水平刻度轴加速掠过版本刻度，每过一格卡片弹立短停，末刻度急停推近 | 1 |

## 特效 `effects`（15）

| 状态 | 卡 | 一句话 | 预览 |
| --- | --- | --- | --- |
| 已改 | [assemble-then-type-flyin](cards/effects/assemble-then-type-flyin.md) | 空的暗底网格上，无文字的组件骨架先从四面八方飞入贴合；随后各处文字逐字从 3D 空间旋转着飞来落位，先大标题后小标注，全 | 1 |
| 已改 | [aurora-bloom-bg-flip](cards/effects/aurora-bloom-bg-flip.md) | 浅灰底从底部升起紫橙柔焦 blob，随后整个底色在约 0.36s 内压暗到近黑、blob 压成余晖；文案同步 blur- | 1 |
| 待改 | [brand-frame-snap](cards/effects/brand-frame-snap.md) | 品牌色画框语法——一圈粗纯色画框先于内容长出包住全屏，录屏窗口落进框内；模式切换时整圈画框同帧硬翻色+窗内布局同帧换，一 | 1 |
| 待改 | [fui-hud-moves](cards/effects/fui-hud-moves.md) | FUI/HUD 准星咬合——reticle-lock-on 四个 L 形角标组成的取景框从画外飞入、超调回弹后咬合锁定目 | 1 |
| 待改 | [glow-flyline-moves](cards/effects/glow-flyline-moves.md) | 暗场光斑与飞线三式——glow-orb-ambient 光斑底噪、flyline-arc 飞线连接、orb-flylin | 3 |
| 待改 | [icon-performance-moves](cards/effects/icon-performance-moves.md) | 图标表演——attention-bounce 求关注弹跳（图标连跳递增+落地压扁+镜头被吸引） | 1 |
| 待改 | [impact-feedback](cards/effects/impact-feedback.md) | 命中反馈两式——hit-counter 连招计数（顿帧+伤害数字+combo 跳字）、anime-impact 动漫打击 | 2 |
| 待改 | [light-play-moves](cards/effects/light-play-moves.md) | 光效两式——spotlight-sweep 聚光扫字、sheen 单点扫光 | 2 |
| 待改 | [radial-ripple-phone-chips](cards/effects/radial-ripple-phone-chips.md) | 暖沙底四层同心圆错相呼吸如水波，中央手机 mockup 屏内 feed 自动缓滚，两侧白色 chip 先后 spring | 1 |
| 待改 | [riso-print-hits](cards/effects/riso-print-hits.md) | 套印错位冲击帧——riso-misregistration-hit 单发：标题撞停瞬间裂成双色 riso 印版，抖两下" | 1 |
| 待改 | [scan-bracket-sweep](cards/effects/scan-bracket-sweep.md) | 文档弹到中央，四角落下 L 形取景括号，一条扫描光带拖着渐变尾迹在文档上往复扫 5 趟——文档全程静止，只有光在读它 | 1 |
| 待改 | [scanline-annotate-focus](cards/effects/scanline-annotate-focus.md) | 一条扫描线自上而下匀速掠过已存在的页面，越过哪块区块的下缘，哪块就被四角取景框从外扩处弹簧收拢对准（一次过冲），随后贴出 | 1 |
| 待改 | [scanline-assemble-flyin](cards/effects/scanline-assemble-flyin.md) | 页面开场是一张只有网格与虚线槽位的蓝图画板，一条亮扫描线自上而下掠过；扫到每个槽位，该处组件就从画外飞入过冲贴合，带方向 | 1 |
| 待改 | [slam-entrance-moves](cards/effects/slam-entrance-moves.md) | 高能砸入三式——kanada-perspective-snap 金田透视急停、score-slam 比分砸落、impac | 3 |
| 待改 | [spotlight-sweep-moves](cards/effects/spotlight-sweep-moves.md) | 暗场聚光显影三式——A 醒睡扫过（光到即亮光走即暗）、B 贴边泛光横摇（紫光贴 UI 边缘渗入+聚光匀速右移）、C 角落 | 3 |

## 交互 `interaction`（11）

| 状态 | 卡 | 一句话 | 预览 |
| --- | --- | --- | --- |
| 已改 | [autolayout-gap-dial](cards/interaction/autolayout-gap-dial.md) | 间距拨盘驱动布局——一排链接块带框选描边+缝隙间距标注，徽章数字逐格跳动、块被参数实时推开再弹簧回弹归位；"参数驱动布局 | 1 |
| 待改 | [canvas-materialize-moves](cards/interaction/canvas-materialize-moves.md) | 内容"物化上画布"两式——panel-to-canvas 行倒卡（面板表格行沿弧线飞出、跨容器变形成画布卡片）与 dia | 2 |
| 已改 | [chip-grid-single-select-blackout](cards/interaction/chip-grid-single-select-blackout.md) | 3～5 个要素：讲到哪项就选中哪项，下方解释；OptionSelectCard 保留原版灰底、黑白选项和粗体 MiSans | 1 |
| 已改 | [collab-cursor-moves](cards/interaction/collab-cursor-moves.md) | 协作光标当演员——cast-ensemble 五光标群演氛围层（错峰飞入+正弦漂移+打字 cameo+聚拢围观） | 1 |
| 待改 | [glass-pill-dictation-typing](cards/interaction/glass-pill-dictation-typing.md) | 一条定宽玻璃胶囊以约 1.25 倍略大弹出后缓落到位，内部自左淡到右浓铺一层强调色暖光；光标先行、随后匀速打出听写句，光 | 1 |
| 待改 | [hashtag-to-pill-materialize](cards/interaction/hashtag-to-pill-materialize.md) | 话题词打字实体化——居中打出 "#word"（红实心光标恒亮），1 帧硬切变成宽大胶囊标签，hold 后缩小左移落到页面 | 1 |
| 待改 | [picker-carousel-feature-cycle](cards/interaction/picker-carousel-feature-cycle.md) | 移动端风竖向选择器——焦点药丸不动、内容穿过它，每项带明显 outQuint 减速吸附后完全静止，按到中心距离分层控制透 | 1 |
| 待改 | [segmented-thumb-hero](cards/interaction/segmented-thumb-hero.md) | 分段控件 thumb 位移当主角特写——超大胶囊 segmented control 弹簧浮入，描边箭头光标画外滑入按下 | 1 |
| 待改 | [theme-switch-moves](cards/interaction/theme-switch-moves.md) | 主题切换两式——theme-sweep 斜向扫场（边界扫过处就地换肤）与 palette-ripple 组合款（⌘K 面 | 2 |
| 待改 | [type-and-filter](cards/interaction/type-and-filter.md) | 真实 UI 上打字搜索、网格自己收敛成一张卡、点击穿透进详情页 | 1 |
| 待改 | [voice-waveform-live](cards/interaction/voice-waveform-live.md) | 录音胶囊实时声纹——64 根细竖条随"说话"起伏，说话时中部高耸、停顿缩成点线，波形从右往左滚动；说→停→说→提交塌缩的 | 1 |

## 开场 `opening`（11）

| 状态 | 卡 | 一句话 | 预览 |
| --- | --- | --- | --- |
| 待改 | [brand-ink-open](cards/opening/brand-ink-open.md) | 墨线十字准星描画→字标逐字压印→打字机副标→满一秒静止再上浮消散 | 1 |
| 已改 | [crane-rise-reveal](cards/opening/crane-rise-reveal.md) | 升降臂拉升揭示——开场怼在一行数据特写，相机沿 Y 轴减速升起后拉，行行涌入直到整面 dashboard 铺满全幅 | 1 |
| 已改 | [dataviz-landscape-open](cards/opening/dataviz-landscape-open.md) | 暗场支流线束地景开场——多条流线汇入主干、虚构 ID 标签浮在线上、相机重景深低速飞越 | 1 |
| 已改 | [fracture](cards/opening/fracture.md) | 5×5 瓦片从 3D 碎片态按中心波纹逐圈聚合成整面海报，停一拍亮字，随后全部碎片背离中心加速旋转飞出画面 | 1 |
| 已改 | [icon-field-colorize](cards/opening/icon-field-colorize.md) | 灰阶小图标点阵错峰浮现铺满全屏，停一拍后多道品牌色横带波纹极快向下扫翻全场——"功能全景先摆满，品牌一瞬间点亮"的开场/ | 1 |
| 已改 | [letterspace-materialize](cards/opening/letterspace-materialize.md) | 大字距字标全字符并行连续描画结晶——所有字母同帧起笔、笔画像手写一样连续生长、同帧齐收成词；氛围底景上的品牌字标显影 | 1 |
| 已改 | [magician-card-flourish](cards/opening/magician-card-flourish.md) | 午夜蓝暗场上蓝色星芒闪现 0.3s（X 形针状光束旋转 90°+中心辉光放射小光芒），卡片从闪光点弹射而出——极速自旋弧 | 1 |
| 已改 | [orbit-ring-title-open](cards/opening/orbit-ring-title-open.md) | 石墨暗场上八张 16:9 暗色内容卡按 45° 均布在 720×380 椭圆上匀速公转（卡身永不倾斜，纵深只由 sin  | 1 |
| 已改 | [spotlight-hero-card](cards/opening/spotlight-hero-card.md) | 纯白候选页突出一个对象：侧向推进、主卡悬浮、金色两圈扫描后贴回，配七动作同步音效 | 1 |
| 已改 | [stroke-segment-build](cards/opening/stroke-segment-build.md) | 工具名、核心概念或数量揭晓：断笔乱序点亮，关键段最后补齐；库内FlowBg背景与同步音效 | 1 |
| 已改 | [text-as-mask](cards/opening/text-as-mask.md) | 主题字穿入：按口播切换主题、小节或句末换镜，文字放大接下一幕，保留原声和同步穿入声 | 1 |

## 结尾 `outro`（6）

| 状态 | 卡 | 一句话 | 预览 |
| --- | --- | --- | --- |
| 待改 | [grain-dissolve](cards/outro/grain-dissolve.md) | 整行字爆裂成沸腾颗粒噪点并浮现斜纹选区框，噪点云急速凝聚成更大号发光短字标，位移衰减归零定格 | 1 |
| 已改 | [logo-shrink-wordmark-lockup](cards/outro/logo-shrink-wordmark-lockup.md) | 光环收缩揭晓工具、公司、项目或栏目；按主题配色，内置同步音效 | 1 |
| 已改 | [neon-triple-marquee](cards/outro/neon-triple-marquee.md) | 三行霓虹短词转场：话题、实操、时间跳转与总结，含同步音效 | 1 |
| 待改 | [outro-group-photo-launch](cards/outro/outro-group-photo-launch.md) | 全片元素从四面八方飞来围住字标合影，crane 落机位+舞台光+金尘做成发布会收场 | 1 |
| 已改 | [ui-strip-away-outro](cards/outro/ui-strip-away-outro.md) | 界面逐层退场 · 操作完成收束：网站发布、方案发送、成片导出等终结性操作；教程完成大步骤后回到口播、章节收束、产品演示最后交付、操作过程转最终结果。 | 1 |
| 已改 | [ui-to-brand-morph](cards/outro/ui-to-brand-morph.md) | 界面变标志 · 工具与概念揭晓：先讲能力再揭晓工具、从代码问题进入实操、案例结束揭晓背后的产品、切换工具章节、把具体操作归纳成概念、栏目或项目名称出现。 | 2 |

## 节奏 `rhythm`（8）

| 状态 | 卡 | 一句话 | 预览 |
| --- | --- | --- | --- |
| 已改 | [beat-cut-moves](cards/rhythm/beat-cut-moves.md) | 三次闪切定格 · 重点高光：工具推荐、提示词重点、首版成果、核心结论、核实后的重要数字、作品展示、比较后的最终选择、产品发布高光、名词或一句重点加重。 | 1 |
| 已改 | [beat-step-list-theme-cycle](cards/rhythm/beat-step-list-theme-cycle.md) | 节拍列表 · 能力、流程与表达：适合口播连续列举能力、功能、判断标准；预告有先后顺序的流程；对照同一内容的几种表达风格；概览阶段、章节或关键词。词条简短、逐拍跟口播，停留时间按实际语速调整。 | 1 |
| 已改 | [panel-grid-moves](cards/rhythm/panel-grid-moves.md) | 漫画斜分格 · 全貌、细节与结果：适合介绍同一个工具或产品的全貌、操作细节和关键结果；讲一个案例的问题、处理过程与成果；教程先展示全局，再放大关键步骤；历史人物或事件围绕同一主体切换相关素材。 | 1 |
| 已改 | [quad-split-parallel-scenes](cards/rhythm/quad-split-parallel-scenes.md) | 四宫格并行 · 多任务与多视角：适合快速总览内容创作、软件开发、资料研究等多任务流程；展示项目中资料、编辑、验证、交付等并行窗口；介绍一个事件的多个维度；回顾协作分工或阶段进展。 | 1 |
| 待改 | [rhythm-interrupt-moves](cards/rhythm/rhythm-interrupt-moves.md) | 打断节奏——jump-cut-punch-in 三级跳切推近：同构图三次无补间硬跳放大，逐级逼近目标 | 1 |
| 待改 | [sakuga-timing-shift](cards/rhythm/sakuga-timing-shift.md) | 一拍三转一拍一——元素先以每 3 帧一步的手翻书顿挫移动，高潮瞬间切成逐帧丝滑冲刺，帧率量化的突变本身就是看点 | 1 |
| 已改 | [speed-ramp-freeze](cards/rhythm/speed-ramp-freeze.md) | 帧号非线性 remap 的节奏手法——定格标注（流动→定格圈注→解冻） | 1 |
| 已改 | [trailer-grammar-moves](cards/rhythm/trailer-grammar-moves.md) | 预告片语法一式——trailer-bumper 前置速剪钩子：三镜 9f 速剪 + 黑场静默一拍，再开场标题 | 1 |

## 转场 `transition`（15）

| 状态 | 卡 | 一句话 | 预览 |
| --- | --- | --- | --- |
| 已改 | [bottom-push-stack-wipe](cards/transition/bottom-push-stack-wipe.md) | 底边上推换章——新场景连底色整屏从底边向上推入，把旧场景物理顶出画外，连推数章各配一种饱和底色，内容钉死在各自色底坐标系 | 1 |
| 已改 | [card-flip-reveal](cards/transition/card-flip-reveal.md) | 功能卡 3D 翻面揭示——卡片沿 Y 轴翻 180°，正面 UI 翻到侧棱最薄处掠过一道随角度移动的受光，背面揭出大号结 | 1 |
| 待改 | [card-flock-tumble](cards/transition/card-flock-tumble.md) | 三张 UI 页卡从侧棱薄边 3D 翻飞成阶梯站定（全程清晰、样条连续丝滑），站定后保持慢转不停，快速收束吸入中心，炸出单 | 1 |
| 已改 | [circle-match-iris](cards/transition/circle-match-iris.md) | 圆形扩张转场：列表或数据页进入指标页；CircleIrisTransition 保留原布局、灰阶和粗体 MiSans | 1 |
| 待改 | [gradient-transition](cards/transition/gradient-transition.md) | 背景在 linear、radial、conic 三类 CSS 渐变间平滑过渡——角度、色标、中心、半径逐参数插值，段间交 | 1 |
| 待改 | [line-carry-transition](cards/transition/line-carry-transition.md) | 线条接力横移转场——场景 A 的进度条延伸出画，镜头跟线横移，线在移动中拐角围出场景 B 的卡框，全程无剪切 | 1 |
| 待改 | [mosaic-reframe](cards/transition/mosaic-reframe.md) | 12 张瓦片在规则网格、feature mosaic、对角瀑布串三种排版间连续变形，位置宽高各自插值、逐片微错峰，段间留 | 1 |
| 待改 | [page-turn-transitions](cards/transition/page-turn-transitions.md) | 整页体块转场——barn-door-split 对开门裂幕（旧页裂两半滑出、新页迎上） | 1 |
| 待改 | [print-texture-transitions](cards/transition/print-texture-transitions.md) | 印刷质感转场——ink-bleed-reveal 墨渗揭示（须状渗边洇开吃掉旧景） | 1 |
| 待改 | [shot-transitions](cards/transition/shot-transitions.md) | 镜头交棒三式——推进流白、whip-pan 甩镜（急刹款）、mask-wipe 穿窗（纵深款），按能量落差与接缝语义选型 | 3 |
| 待改 | [tear-streak-transitions](cards/transition/tear-streak-transitions.md) | 撕裂转场——glitch-displace 噪声撕裂（16 横条错位抖动中硬切），数字故障语义的条带级撕裂 | 1 |
| 待改 | [transition-hidden-cut](cards/transition/transition-hidden-cut.md) | 藏切点转场三式——前景遮挡隐形切、对撞开屏、暖色漏光，硬切藏进遮挡/撞击/光峰的 1-3 帧里，观众看不见剪刀 | 3 |
| 待改 | [transition-travel](cards/transition/transition-travel.md) | 穿越式转场——字腔穿越：巨型章节标题的字形就是一扇窗，镜头钻进字形笔画完成换景 | 1 |
| 待改 | [white-flash-logo-simplify-cut](cards/transition/white-flash-logo-simplify-cut.md) | 液态金属质感的彩色词标静置流光，蓄力后从字心炸出一记白闪过曝，曝光回落时同一位置已是扁平版字标——一次闪白完成质感降维 | 1 |
| 待改 | [wipe-transitions](cards/transition/wipe-transitions.md) | 几何擦除转场——blinds-slice 百叶窗切条（12 根 3D 叶片错峰翻面成波，波扫过后整页由 A 换成 B） | 1 |

## 文字排版 `typography`（22）

| 状态 | 卡 | 一句话 | 预览 |
| --- | --- | --- | --- |
| 待改 | [blur-slide](cards/typography/blur-slide.md) | 标题逐词入场，y 0.38em→0 + blur 18→0 + opacity 0→1 三通道走同一条 ease-out | 1 |
| 待改 | [brace-expand](cards/typography/brace-expand.md) | 一对紧贴的小花括号先在正中出现，随即带一次过冲向左右弹开并放大到标题级，文字 clip 宽度严格绑括号内缘、像被拉开幕布 | 1 |
| 待改 | [countdown-arc-scatter](cards/typography/countdown-arc-scatter.md) | 纸面表盘 9 个等大数字沿大弧切向排布，整盘扫过 96° 后减速急停，"5" 停在弧顶随即平移落位成标题首字符，其余数字 | 1 |
| 待改 | [document-typewriter-reveal](cards/typography/document-typewriter-reveal.md) | 悬浮在暗场里的整页真排版文档窗口在光标后自己"写"出来、侧栏跟进、历史条目逐个落入轨道，相机从斜侧标题特写一路后撤到全窗 | 1 |
| 待改 | [flying-words](cards/typography/flying-words.md) | 22 个关键词按黄金角铺在扁椭圆截面上，沿 z 轴从远处飞到相机前擦身而过，透明度走 [0,1,0.5,0.2,0] 生 | 1 |
| 待改 | [glitch-cycle](cards/typography/glitch-cycle.md) | 同一行等宽槽位循环轮播 4 条状态短语，每条头尾按概率关键帧 [1,0,0,0.1,0,0,1] 全乱码、中段偶发单字抖 | 1 |
| 待改 | [gradient-word-sweep](cards/typography/gradient-word-sweep.md) | 黑底标语里关键词被渐变彩光从左到右快速扫过"充能"——波前字符辉光最强向后衰减，填满后字符间勾连细紫红闪电、整词稳态泛光 | 1 |
| 待改 | [lead-word-zoom-assemble](cards/typography/lead-word-zoom-assemble.md) | 首词以 2.3 倍字号占据画面中央、hold 期间继续推近 6%，随后一条曲线同时完成「缩回终字号」与「整行左滑归位」， | 1 |
| 待改 | [marker-underline-title](cards/typography/marker-underline-title.md) | 大标题落定后，关键词下方马克笔下划线从左到右快速描画——变宽笔形、毛糙边缘、微上斜跟随斜体字势，贴着字底 | 1 |
| 待改 | [outline-word-fill](cards/typography/outline-word-fill.md) | 空心词（细暖灰描边、500 字重）从 3.2 倍急缓收缩落位，虚线大圆随后从 2.8 倍收到字周围并缓慢自转，左右水平虚 | 1 |
| 待改 | [paper-title-card](cards/typography/paper-title-card.md) | 一句话逐词压印上纸、一个词标强调色斜体、短划线收束 | 1 |
| 待改 | [pill-chip-slot-cycle-handled](cards/typography/pill-chip-slot-cycle-handled.md) | 白底句式 "Your `chip` Handled" 里深色胶囊内词竖向滚轮轮换，胶囊宽度按预量文本宽插值平滑伸缩、两侧 | 1 |
| 待改 | [pill-slot-cycle](cards/typography/pill-slot-cycle.md) | 句中词槽轮换——固定句干钉死不动，句尾 pill 徽章每 ~0.7s 老虎机滚一格（旧的上飞加速淡出、新的从下带模糊滑入 | 1 |
| 待改 | [text-column-converge](cards/typography/text-column-converge.md) | 双词对峙合拢——左"NEW"右特性词钉死在等屏边距两侧硬切轮换、全程零收缩，换到最后一词才唯一一次 ease-in-ou | 1 |
| 待改 | [title-demote-to-label](cards/typography/title-demote-to-label.md) | 大标题降格为节标签两式——A 大标题居中显影站稳一拍后连续缩小 0.3x 平移到左上角落成小节标签、内容区在其下生长；B | 1 |
| 待改 | [type-assembly-moves](cards/typography/type-assembly-moves.md) | 文字集结三式——split-text-stagger 逐字裂升、letterform-drift-assembly 漂移 | 3 |
| 待改 | [type-entrance-moves](cards/typography/type-entrance-moves.md) | 标题文字入场一式——letter-drop-physics 字符坠落（重力砸落、弹跳、歪斜站定，最后一拍集体立正归位） | 1 |
| 待改 | [type-rhythm-sync](cards/typography/type-rhythm-sync.md) | 文字随声同步两式——font-weight-pump 字重脉冲（笔画随鼓点变粗弹回）与 karaoke-fill-syn | 2 |
| 待改 | [typewriter-moves](cards/typography/typewriter-moves.md) | 打字机 error-retype——误删重打的"改口"三幕剧：打出平庸词 → 犹豫 → 退格删掉 → 更快打出卖点词 | 1 |
| 待改 | [vertical-word-roll-blur-cycle](cards/typography/vertical-word-roll-blur-cycle.md) | 句尾词换成竖向滚轮，3 次换词各 0.55s（outQuint 七成 + outBack 三成，前快后极慢带微过冲），相 | 1 |
| 待改 | [word-relay-filmstrip](cards/typography/word-relay-filmstrip.md) | 左列黑白相间等高页面卡步进滚动（焦点卡全亮、邻卡离焦压暗）、右侧衬线大词原位接力（名词恒定+动词轮换）——切词瞬间才滚动 | 1 |
| 待改 | [word-relay-geometry](cards/typography/word-relay-geometry.md) | 三个利益词各带一套专属几何接力——虚线大圆减速自转 + 彗星弧飞跑 → 三实线圆 trim 依次生长后收拢咬紧 → 镀铬 | 1 |

## 界面入场 `ui-entrance`（21）

| 状态 | 卡 | 一句话 | 预览 |
| --- | --- | --- | --- |
| 已改 | [avatar-bracket-carousel](cards/ui-entrance/avatar-bracket-carousel.md) | "Your ___ agent" 填空排版，四角对焦框钉在句中不动，头像队列在框内垂直 spring 轮换三次，入框放大 | 1 |
| 已改 | [bezier-source-converge-merge](cards/ui-entrance/bezier-source-converge-merge.md) | 左侧四个来源节点各有一条细贝塞尔曲线连向右侧同一汇聚点，曲线先错峰由左向右 draw-on，节点沿自己的曲线滑向汇聚点并 | 1 |
| 已改 | [card-stack](cards/ui-entrance/card-stack.md) | 一组模板卡（demo 9 张）从屏幕下方逐张 spring 弹入、越落越快叠成一摞，全员落位后整摞一次性展成扇面——每张 | 1 |
| 已改 | [carousel-3d](cards/ui-entrance/carousel-3d.md) | 8 张卡排成圆环整环自转一圈（匀速底 + 每 45° 一次停靠的分步），每卡只绕 Y 公转、自身 billboard 朝 | 1 |
| 已改 | [cloner-depth-echo](cards/ui-entrance/cloner-depth-echo.md) | 克隆纵队——主卡瞬间"复印"出 7 个半透明分身沿斜向纵深排开成队，停一拍后全体加速吸回本体合一+弹跳 | 1 |
| 待改 | [deck-deal-flyin](cards/ui-entrance/deck-deal-flyin.md) | 暗色石墨桌面上的实体牌堆特写环绕开局，灯从牌堆亮到旁边的页面板，一摞卡像发牌一样硬加速甩进网格，相机追着发牌升起后仰、落 | 1 |
| 待改 | [doc-park-left-pill-deal](cards/ui-entrance/doc-park-left-pill-deal.md) | 文档不淡出而是向左滑出只露约 35% 宽并微缩到 0.92，右侧按旁白节奏慢速发牌三张白底描边药丸（outBack 弹入 | 1 |
| 待改 | [draw-svg-trace](cards/ui-entrance/draw-svg-trace.md) | 描边生长圈注——一条带笔头的墨线沿元素轮廓跑一圈把它"画"出来，闭合瞬间闪黑交棒、内容淡入；同套路可给标题画下划线 | 1 |
| 待改 | [element-body-moves](cards/ui-entrance/element-body-moves.md) | 元素身体感——contact-shadow-lift 接触阴影离面抬升：卡抬起时桌上的阴影同步放大变淡，纸片离桌被阴影证 | 1 |
| 待改 | [integration-hub-map](cards/ui-entrance/integration-hub-map.md) | 旧页面一次性快翻 180°（侧棱瞬间亮闪）落成新中枢页，五个集成 app 图标同帧弹现、随即五条彩虹光管同帧齐连，光管内 | 1 |
| 待改 | [list-reveal](cards/ui-entrance/list-reveal.md) | 垂直菜单 6 项按 10f 的间隔依次 scale 找位、软 back 轻微过冲落定，同时整个列表容器全程匀速上移——逐 | 1 |
| 待改 | [list-stack-press](cards/ui-entrance/list-stack-press.md) | 列表卡从画面底部逐张飞上摞起，每张落地压弹整摞、计数器同步跳一格 | 1 |
| 待改 | [neon-frame-forerun](cards/ui-entrance/neon-frame-forerun.md) | 强透视直角霓虹框自左缘两头奔画先行成型，页面在框内由暗转亮，同时框内组件/文字从 3D 上空带同形软影错峰贴落、随页面点 | 1 |
| 待改 | [neon-frame-orbit-drop](cards/ui-entrance/neon-frame-orbit-drop.md) | 霓虹框先行描框后，镜头绕页面左→右弧线旋转，页面全部组件/文字**同帧**从空中往下贴合（同形软影同步收敛）——整体登场 | 1 |
| 待改 | [page-waterfall-wall](cards/ui-entrance/page-waterfall-wall.md) | 页面瀑布墙——真实页面截图切成 3–4 列在 3D 后仰墙面上差速反向无限滚动，视差 + 镜头缓推做"内容多到流不完"的 | 1 |
| 待改 | [product-card-progressive-assemble](cards/ui-entrance/product-card-progressive-assemble.md) | 详情卡像被逐字段抓取般自建——一枚"填充光标"领先跳格，图→标题→分类 pill 依次 pop→原价出现后被划线降级、强 | 1 |
| 待改 | [radial-wave](cards/ui-entrance/radial-wave.md) | 17×9 圆点阵列按到波源的欧氏距离错峰点亮，每点 scale 过冲到 1.5 再落回常亮，第一道波扫完后第二道亮蓝脉冲 | 1 |
| 待改 | [research-card-stack-scroll](cards/ui-entrance/research-card-stack-scroll.md) | 深色论文卡每 12 帧一张沿右下轴线飞入中心叠压，落位带 1 帧压缩，只有最上一张全清晰渲染标题+作者+摘要，下方卡按堆 | 1 |
| 待改 | [row-embed](cards/ui-entrance/row-embed.md) | 内容行像卡片一样从空中降下、rotateX 收平、嵌入瞬间底边亮一道强调色的缝 | 1 |
| 待改 | [value-stagger-gradient](cards/ui-entrance/value-stagger-gradient.md) | 16 根柱入场时 delay 是时间错峰，同时高度/色相/位移/模糊四个属性各自铺成从首到末的数值梯度；第二拍把错峰原点 | 1 |
| 待改 | [wall-reveal-moves](cards/ui-entrance/wall-reveal-moves.md) | 整墙批量入场两式——bento 逐格点亮、蓝图描线成形，全部原位显形不位移，与 deck-deal-flyin 的飞入位 | 2 |
