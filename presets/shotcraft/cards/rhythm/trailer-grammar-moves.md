---
name: trailer-grammar-moves
一句话: 预告片语法一式——trailer-bumper 前置速剪钩子：三镜 9f 速剪 + 黑场静默一拍，再开场标题
适用: 预告片的开场钩子（cold open）：正片前先塞三个最抓眼的镜头，再静默一拍正式开场
时长: A ~4.7s（140f）
能量: A 高
标签: opening、transition
---

<!-- youiz 改写区：改完把 状态 改成 已改 / 不用 -->
## 我的版本

| 项 | 内容 |
| --- | --- |
| 状态 | 已改 |
| 我的名字 | |
| 什么时候用（口播说到什么） | |
| 不要用的情况 | |
| 背景 | 浅色 FlowBg（不用黑底） |
| 主色 | 橙 #F07A1A |
| 我的改动 | |

上游预览：
- [trailer-bumper](https://github.com/vincentwei1021/video-shotcraft/releases/download/gallery-media/trailer-bumper.mp4)

参考实现：`demos/rhythm/trailer-grammar-moves/`

---

## 上游原卡（video-shotcraft，Apache-2.0）

## 意图
库内节奏卡各管一段：beat-cut 管切点排布、rhythm-interrupt 管打断。
本卡管**预告片的结构性时刻**——不是某个
镜头怎么动，是整片的关节怎么接：A 是开场钩——正片前 0.9 秒塞
三个最抓眼镜头速剪 + 黑场静默一拍再开场，预告片的"预告"。

## 式选型
| 式 | 做法 | 适用 |
|----|------|------|
| A trailer-bumper | 三镜头各 9f 等长硬切（0/9/18），每镜内部 scale 1→1.04 微推保活；27–33f 纯黑静默，33f 起标题 16f 淡入 + 44px out-cubic 微升（demo 标题是 video-shotcraft 字标 + 品牌 tagline） | 正片开场前的钩子；cold open |

## 参数表
| 参数 | 典型值 | 调节手感 |
|------|--------|----------|
| A 速剪 | 三镜等长 9f，零过渡；镜头 3 对焦中列 Top pages 卡放大 2.2x 怼脸特写（CSS zoom，字不糊） | 节拍感靠等长；三镜构图必须明显不同 |
| A 微推 | 每镜内部 scale 1→1.04 线性 | 静帧三连读作幻灯片——命门 |
| A 黑场 | 27–33f 纯黑 #000 空 div，6f | 黑场里放任何东西都毁掉"静默一拍" |
| 收尾 | A 静止 77f（≥40f） | 字距收拢完（63f）后整帧冻结，真静止 |

## 已知坑
- demo 在灰阶/占位素材上调校通过——参数是调校起点非实战定稿，
  首次实战须以真实素材回验
- A 黑场必须纯黑无物（drop-blackout 判例同族）——黑场是喘息，
  不是又一张字卡
- A 三连切每切一声打点、黑场全消音（sound-design §4.5）

## 参考实现
demos/rhythm/trailer-grammar-moves/
（TrailerBumper.tsx）

## 最终确认规范

基于原TrailerBumper修改；全景、中景、特写跟随快节奏音乐鼓点硬切，标题踩下一拍进入；音乐连续，默认无黑场或静音。 实际音乐节拍决定切点，不能固定套用帧长。示例150BPM、30fps，每12帧一拍：0/12/24三镜，36帧标题。相邻画面尽量拉开景别；特写目标保持清晰。图片和事实联网核实，保存出处。

[10种用途与源码](../../../../components/projects/UI-TrailerBeatCut/README.md)
