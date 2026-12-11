# ProcessLandscape

## 过程发展 · 节点圆角配图 `UI-ProcessLandscape`（2026-12-11 已确认）

口播展示历史过程、衰败过程、进程发展或事件演变时选用；按口播上网核实节点和时间。

每个节点文字旁各配一张矩形圆角图片，图片与节点一起出现、随镜头透视缩放；保留原暗场、黄绿流线、支流汇入、景深、标签立杆和前飞运镜。标识用 youiz、文字用粗体 MiSans。

直接 import `components/projects/UI-ProcessLandscape` 的 `ProcessLandscape`。1920×1080 / 30fps，360 帧 / 12 秒；原动作拉长至10秒，末段2秒供阅读。适合讲时间线、历史进程、盛衰变化、阶段发展；不是仅作抽象品牌开场。每个节点必须独立配图，不能只在大标题旁放一张总图。

`nodes` 使用 `LabelSpec[]`：trib/u 为沿用原支流的定位；id 为年份或阶段，note 为事件，appear 为原版180帧时间轴的出现帧（实际输出帧约除以0.6），image 为 public/images 下的文件名，caption 标明配图对象。默认四个槽位已验证，修改内容可沿用 DEFAULT_PROCESS_NODES 的 trib/u/appear；不要凭空加密节点。`eyebrow/title/subtitle` 可替换；sound 默认开启，组件内置音效，外层不得重复叠加。

图片是节点文字旁的横向矩形，104×78 基准尺寸、10px 圆角，并随该节点透视缩放。优先真实人物、地点、史料图；查明出处与许可，保存原始来源。无确切年份应明确标注，不能按出场顺序编造历史先后；不能拿相关人物像冒充没有可靠画像的当事人。例中关羽像对应杜氏事件的相关人物，写本图对应何晏著述，缩略图内均标明实际对象。

复制组件 assets/images 到当前项目 public/images；复制 library/fonts/misans 和 library/fonts/smiley-sans 到 public/fonts 对应子目录；用 scripts/prepare_card_sfx.py 准备 public/sfx。依赖 react、remotion（示例4.0.419）。原版授权文件、图片许可及史料来源随组件保留。默认示例研究与原文见组件 research/，图像裁切仅用于构图。

预览：`docs/gallery/clips/ui-processlandscape.mp4`。四个节点为纳张济遗孀、张绣反叛、纳杜氏、纳尹氏；前三段男女关系加一次反叛后续，不能说成四次外遇；尹氏年份未载。首、中、末关键帧和完整解码已检查。
