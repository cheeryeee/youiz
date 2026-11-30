# youiz 组件交付清单

## 一致性检查结果

- catalog.json 注册组件数：20
- 实际 index.tsx 文件数：20
- 实际 config.json 文件数：20
- 路径匹配：全部通过（catalog source → 文件存在）

## 组件源码状态

| ID | 名称 | TSX | config | poster | video | 类别 |
|---|---|---|---|---|---|---|
| T01j | 实习生比喻 | ✅ | ✅ | 🔗外部 | 🔗外部 | 大字标题 |
| T21f | 收尾比喻 | ✅ | ✅ | 🔗外部 | ❌无 | 大字标题 |
| T03g | 文件放进机器跑起来 | ✅ | ✅ | 🔗外部 | 🔗外部 | 步骤流程 |
| T03i | 能力条从满降到很低 | ✅ | ✅ | 🔗外部 | 🔗外部 | 步骤流程 |
| T05r | 播放窗展示实拍片段对比 | ✅ | ✅ | 🔗外部 | ❌无 | 对比展示 |
| T20u | 付费价签同时划掉 | ✅ | ✅ | 🔗外部 | ❌无 | 对比展示 |
| T02k | Logo 一分为二 | ✅ | ✅ | 🔗外部 | 🔗外部 | 要点卡片 |
| T02l | 仓库页推近安装命令 | ✅ | ✅ | 🔗外部 | 🔗外部 | 要点卡片 |
| T02m | 卡片逐张加入居中 | ✅ | ✅ | 🔗外部 | 🔗外部 | 要点卡片 |
| 109-05-v2 | 三行重点逐行聚焦 | ✅ | ✅ | 🔗外部 | ❌无 | 要点卡片 |
| T03h | 步骤轨顶部常驻 | ✅ | ✅ | 🔗外部 | 🔗外部 | 录屏操作 |
| T09w | 任务窗分裂并发 | ✅ | ✅ | 🔗外部 | ❌无 | 录屏操作 |
| T09z | @引用联想 | ✅ | ✅ | 🔗外部 | ❌无 | 录屏操作 |
| T11o | 四宫格逐格点亮 | ✅ | ✅ | 🔗外部 | ❌无 | 图片作品 |
| T11p | 三张视频卡收合跳切 | ✅ | ✅ | 🔗外部 | ❌无 | 图片作品 |
| E14-v2 | 多组图片对比特写 | ✅ | ✅ | 🔗外部 | ❌无 | 图片作品 |
| T16f | 大号版本号翻动 | ✅ | ✅ | 🔗外部 | ❌无 | 数字价格 |
| T16g | 时间轴往回擦 | ✅ | ✅ | 🔗外部 | 🔗外部 | 数字价格 |
| T20t | 旧物料切走成品浮起 | ✅ | ✅ | 🔗外部 | ❌无 | 内容进场 |
| X032-v2 | 手机侧移让出输入类型 | ✅ | ✅ | 🔗外部 | 🔗外部 | 内容进场 |

## 统计

- 源码完成：20/20（100%）
- 有外部视频：9/20
- 无视频：11/20
- poster 图片：全部外部链接（fred-fu.com CDN）

## 空分类（catalog 中 components 为空）

- T10 长文拎要
- T12 章节过渡
- T15 图表走势
- T17 终端代码

这些分类暂无对应组件，可后续添加。

## 新增文件（本次）

```
components/projects/T11o/     config.json + index.tsx
components/projects/T11p/     config.json + index.tsx
components/projects/E14-v2/   config.json + index.tsx
components/projects/T16f/     config.json + index.tsx
components/projects/T16g/     config.json + index.tsx
components/projects/T20t/     config.json + index.tsx
components/projects/X032-v2/  config.json + index.tsx
library/assets/README.md
library/videos/manifest.json
library/demo/README.md
library/references/README.md
```

## 待办

1. 下载 poster 图片到 `library/assets/<ID>/poster.jpg`，更新 catalog 路径
2. 为空分类补充组件
3. 自行录制/渲染 Remotion 组件生成本地 mp4 预览
