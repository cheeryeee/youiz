---
name: aurora-bloom-bg-flip
一句话: 浅灰底从底部升起紫橙柔焦 blob，随后整个底色在约 0.36s 内压暗到近黑、blob 压成余晖；文案同步 blur-out 换句 blur-in，换句间留空档不 cross-fade
适用: 叙事转折点（"多年以来…→一切都变了"）；品牌片从铺垫拉到重音的那一拍；深浅色系之间的段落切换
时长: 约5.2s（156f@30fps）
能量: 由低到高（前 2/3 是酝酿，压暗那一瞬是全片重音）
---

<!-- youiz 改写区：改完把 状态 改成 已改 / 不用 -->
## 我的版本

| 项 | 内容 |
| --- | --- |
| 状态 | 已改 |
| 我的名字 | 两句反差 / 两个方面 |
| 什么时候用（口播说到什么） | 两句相反或两个方面，例如我喜欢你/真的吗，或一方面需要钱/另一方面需要脸 |
| 不要用的情况 | 没有对应语义时不套用 |
| 背景 | 保留原卡背景 |
| 主色 | 保留原卡颜色 |
| 我的改动 | 只替换两句文案，声音使用 contrastive-phrase；ready 源码为 components/projects/T05s。 每张弹出与最后汇聚落定都有声音。 |

上游预览：
- [aurora-bloom-bg-flip](https://github.com/vincentwei1021/video-shotcraft/releases/download/gallery-media/aurora-bloom-bg-flip.mp4)

参考实现：`demos/effects/aurora-bloom-bg-flip/`

---

## 上游原卡（video-shotcraft，Apache-2.0）

## 意图
把"底色反转"当成重音符号用：前 56% 让极光慢慢升起、观众适应浅底，
然后用不到 0.4s 把整个画面压到近黑——这一下比任何缩放/闪白都更像
"翻页"。文案的换句必须卡在反转之后，且中间留空档，让观众先接住画面
变化再读新句。

## 动效核心
- 三层 `blur(60px)` blob 从画框底部升起：主紫 `rgba(107,79,224,.85)`
  90%×85%、橙核 `rgba(217,122,74,.9)`、白色融边 `rgba(255,255,255,.8)`
- 升起 `seg(0.04→0.56, outCubic)`：`translateY 32%→−6%` + `scale 1→1.25`
- 反转 `flip = seg(0.57→0.64, inOutQuad)`（归一化 0.07 ≈ 0.36s）：
  底色 `mix([236,236,236] → [10,10,18])`，blob opacity 1→0.4 压成余晖，
  白色融边层 `1−flip` 直接收掉
- 橙核独立 `translateX ±8%`（2.2 周期/全片）横向慢漂，让 blob 内部
  有相对运动而不是整块升降
- A 句逐词 `blur 0→8px` + 淡出（t 0.40 起、stagger 0.04、各 0.10、inQuad）；
  B 句逐词 `outQuint` blur-in（t 0.70 起、stagger 0.05、各 0.11），落位后 0.09 内
  由 DEEPP 紫收色到白，t≈0.90 定稿后静止 ≈0.5s

## 参数表
| 参数 | 典型值 | 调节手感 |
|------|--------|----------|
| blob 模糊/尺寸 | blur(60px)，主层 90%×85%，容器 inset −10% | 模糊小于 40px 就看得出是圆，成了"色球"不是"光" |
| 升起 | translateY 32%→−6% + scale 1→1.25，t 0.04→0.56 outCubic | 占掉一半以上时长是故意的：酝酿越长，反转越有分量 |
| 反转时长 | t 0.57→0.64 inOutQuad ≈ 0.36s | **命门**：拉到 1s 就不是重音而是渐变过场 |
| 底色 | #ececec → #0a0a12（不是纯黑） | 纯黑会让余晖 blob 边缘出现色阶断层 |
| blob 压暗 | opacity 1→0.4，白色融边层同步归零 | 不压暗 blob，暗场里紫橙会过曝糊成一团 |
| 橙核漂移 | translateX ±8%，2.2 周期/全片 | 幅度到 15% 就看得出是"一个球在动" |
| A 句 blur-out | 逐词 stagger 0.04、各 0.10、inQuad、blur→8px | inQuad 让消失是加速的，读作"被光吞掉" |
| B 句 blur-in | 逐词 stagger 0.05、各 0.11 outQuint + 0.09 内紫→白 | 收色比入场晚一点，落定瞬间才转白，是"定稿"的信号 |
| 换句空档 | A 收完 t≈0.58 → B 起 0.70（≈0.6s 无字） | cross-fade 会把两句糊在一起，空档才读出"翻篇" |

## 已知坑
- 白色融边层（blobC）只在浅底成立，反转时必须 `1−flip` 收掉，
  否则暗场里留一团灰雾
- DEEPP/PURPLE 是这个效果的**本体光色**，不是品牌色槽位；要换成项目色
  必须 blob 三层 + B 句文字色整组一起换，只换文字色会和背景脱节
- demo 文案是 video-shotcraft 的叙事转折（"Promos took weeks" / "Meet video-shotcraft"，
  词数与字长贴近原片的 "For many years" / "everything changed"），逐词
  stagger 的节奏依赖词数与字长，换句要回调 0.04/0.06 两个间隔
- 底色用 JS 逐帧写 `background`（`mix()` 出实色），不要用 CSS transition，
  否则 seek 到任意帧时颜色不确定

## 参考实现
demos/effects/aurora-bloom-bg-flip/
（AuroraBloomBgFlip.tsx）


## 用户确认的声音规范（2026-12-08）

每张卡片弹出必须有轻短音效，移动/回收配短掠过，最终重合/汇聚落定另有落点声。保留已确认画面。实例声音配置：`contrastive-phrase`，见 `library/sfx/card-cues.json`；不重复叠加内置和外部声音，密集错峰不漏配。试听：`docs/gallery/approved-sound.html`。原卡只有参考描述时不因补声变成 ready 源码。
