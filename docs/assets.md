# 素材安装说明

## 仓库自带内容

克隆仓库后即可使用：
- `library/catalog.json` — 组件目录
- `library/fonts/` — 字体文件
- `library/demo/` — 示例文件
- `skills/` — Agent Skill 文件

## 下载额外素材

个人制作素材统一存放在独立仓库 [youiz-materials](https://github.com/cheeryeee/youiz-materials)：按 ID、标签与使用场景检索，包含 QQ2005 对照原图、代码视频案例和原始口播。原视频与口播从该仓库的 [素材 Release](https://github.com/cheeryeee/youiz-materials/releases/tag/materials-2026-12-11) 下载。

组件预览素材通过本仓库的 GitHub Release 下载：

```bash
python3 scripts/assets.py status    # 查看当前状态
python3 scripts/assets.py download  # 下载素材
python3 scripts/assets.py verify    # 校验完整性
```

下载工具需要 [GitHub CLI](https://cli.github.com/)。

## 目录说明

| 目录 | 内容 | 是否 Git 追踪 |
|------|------|--------------|
| `library/catalog.json` | 组件注册信息 | 是 |
| `library/fonts/` | 字体文件 | 是 |
| `library/demo/` | 示例文件 | 是 |
| `library/assets/` | 组件预览素材 | 否（通过 Release 下载） |
| `library/videos/` | 视频素材 | 否（通过 Release 下载） |
