# 创作素材库

[打开在线库](https://cheeryeee.github.io/youiz/resources/)

统一浏览组件与示例、配乐、动作音效、音乐转场、原片配乐参考和使用规范。原始文件继续使用原仓库编号与 Release 下载地址，不重复上传。

## 数据来源与边界

- 动态组件：`library/catalog.json` 中 ready 的本地预览，加上 `docs/gallery/index.html` 中已确认的卡片示例。数量为预览条目数，包含同一组件的不同示例。
- 145 首配乐：素材仓库 `audio/music-bulk-2026-12-17/index.json`、`keys.json` 和 `audio-catalog.json`。每首的三个按钮从真实分析时间点试听 24 秒；调性为自动估计，不等于人工确认。调性筛选匹配任一分段；勾选三段一致后只留一致曲目。
- 29 条音效：两批 `approved.json` 中 `decision=keep` 的条目，排除淘汰与待定。
- 3 种音乐转场：使用已确认的独立音频、原曲编号与切点，保留合集试听地址。
- 8 首原片参考：仅显示来源、原片采样时间与使用建议。索引标记授权未核实、Release 为草稿，不导出本地文件路径或草稿下载链接。
- 4 份规范：从 youiz 当前参考文档生成可展开的正文。

页面通过 HTTP 读取 `data.json`，可以部署到 GitHub Pages 或嵌入个人站；不需要构建前端应用。筛选条件保存在链接中。音频与视频均点击后播放，不自动播放；分段试听、完整试听、卡片视频之间不会叠音。

## 更新

在 youiz 仓库根目录运行：

```powershell
python scripts/build-resource-library.py --materials D:/youiz-materials
python scripts/check-resource-library.py
python -m http.server 8769 --directory docs
```

打开 `http://localhost:8769/resources/`。构建脚本生成 `data.json` 与 `audit.json`，后者保留输入文件 SHA256、源仓库提交号和收录统计。校验脚本核对全部公开音频的 Release 状态、文件大小，以及 GitHub 提供的 SHA256。

更新两个源仓库之后重新生成并提交，库页面才会反映变化。静态快照不会宣称已自动同步未入库的新素材。
