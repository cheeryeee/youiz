# 项目结构

## 目录总览

```
youiz/
├── apps/library/              # 在线视觉库前端（Next.js）
├── components/projects/       # Remotion 组件源码
├── components/clone/          # 复刻工具：数据类型 track.ts、逐帧对比 compare.mjs、示例数据
├── docs/                      # 项目文档
├── library/                   # 素材库数据与资源
│   ├── catalog.json           # 组件注册目录（核心）
│   ├── demo/                  # 示例文件
│   └── fonts/                 # 字体文件
├── scripts/                   # 工具脚本
│   ├── catalog.py             # 组件检索工具
│   ├── assets.py              # 素材下载管理
│   └── library_server.py      # 本地预览服务器
├── skills/                    # Agent Skill 定义
│   ├── youiz-remotion-output/ # 视频制作主 Skill
│   ├── audio-subtitle-roughcut/ # 音频字幕粗剪
│   └── remotion-best-practices/ # Remotion 最佳实践
└── tests/                     # 测试文件
```

## 核心数据流

1. **catalog.json** 是组件的注册中心，记录每个组件的 ID、分类、用途标签和源码路径。
2. **scripts/catalog.py** 读取 catalog.json，支持按用途、关键词检索组件。
3. **Skills** 引导 Agent 读取 catalog，按口播内容匹配组件，生成关键帧和视频。
4. **apps/library** 提供 Web 界面浏览和预览组件。

## 内容方向标签

组件通过 `tags` 字段标记适用方向：
- `ai` — AI 工具与产品相关
- `finance` — 财经与数据分析相关
- `general` — 通用，两个方向均可使用
