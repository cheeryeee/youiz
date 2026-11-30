# 风格档案 Styles

## 两层体系

### 1. 自有风格档案（youiz 原创）

针对口播视频的剪辑规范，定义配色、节奏、偏好组件、剪辑规则和参考动作表。

| 文件 | 风格 | 适用 |
|---|---|---|
| `tech-blogger.json` | 数码科技博主 | 产品测评、工具推荐、技术教程 |
| `finance.json` | 财经数据 | 行情分析、理财科普、商业解读 |
| `lifestyle-promo.json` | 生活场馆宣传 | 游泳馆、健身房、餐厅、民宿 |

### 2. lemo-opuscar 风格索引（99 种视频风格）

来自 [lemomo-ai/lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar)，MIT 协议。
每种风格都是一份完整的视觉 prompt，包含视觉规范、配色、动效、声音设计、引擎代码。

按口播视频场景分为 **7 大主题**，索引见 `lemo-opuscar-index.json`：

| 主题 | 风格数 | 典型场景 |
|---|---|---|
| 🔬 科普教育 | 15 | 知识讲解、原理演示、儿童教育 |
| 💻 数码科技 | 13 | 产品发布、工具测评、编程教程 |
| 📊 财经商业 | 8 | 股市分析、商业案例、数据报告 |
| 🏛️ 文化艺术 | 16 | 传统文化、艺术鉴赏、历史人文 |
| 🎥 纪实调查 | 16 | 新闻解读、地理探索、事件还原 |
| 🎮 生活娱乐 | 17 | 趣味内容、动画故事、游戏风 |
| 🌙 氛围美学 | 15 | 品牌片、情绪短片、MV风格 |

## 使用流程

1. 用户告诉 agent 视频类型和目标受众
2. Agent 从 `lemo-opuscar-index.json` 匹配主题 → 筛选风格
3. 加载对应风格的完整 prompt（从 lemo-opuscar 仓库 `styles/<folder>/STYLE.md`）
4. 结合自有风格档案的剪辑规则和组件偏好
5. 按 referenceActionTables 中的样本编排逐句动作表

## 自有风格档案结构

- `palette` — 配色方案
- `typography` — 字体规范
- `rhythm` — 剪辑节奏（平均镜头时长、转场方式、节奏感）
- `preferredComponents` — 偏好组件（按 sc 字段匹配 catalog）
- `avoidComponents` — 应避免的组件类型
- `editingRules` — 剪辑规则
- `referenceActionTables` — 参考样本（从实际视频拆解中积累）

## 添加新风格

- 自有风格：复制任意 JSON 文件修改，建议每种至少积累 3 个参考动作表
- lemo-opuscar：在 `lemo-opuscar-index.json` 对应主题的 styles 数组中添加条目
