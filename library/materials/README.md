# 个人视频素材归档

这里单独保存自己做过的视频案例索引，与可复用卡片组件目录分开。完整视频保存在 GitHub Release；本目录追踪素材信息和真实视频封面。

| 素材 ID | 名称 | 时长 | 标记 |
| --- | --- | --- | --- |
| `MAT-20261204-vibe-code-awards` | vibe 知识大赏代码视频 | 111 秒 | vibe知识大赏、代码动画、作品案例 |
| `MAT-20261205-code-explainer` | 代码科普视频 | 213 秒 | 代码科普、代码动画、作品案例 |

完整信息和下载地址见 [catalog.json](catalog.json)。本批完整素材位于 [materials-2026-12-11 Release](https://github.com/cheeryeee/youiz/releases/tag/materials-2026-12-11)。这些是已有案例素材，不是 12 月 11 日口播视频的新成品。

千禧年代 QQ2005 的[图片索引](image-catalog.json)与[原图目录](images/)也已单独保存：`MAT-20261211-qq2005-first` 是第一轮截图，`MAT-20261207-qq2005-final` 是最终截图。最终图在本次视频的六轮成品展示与 GPT 对照两处复用；“六轮”依据用户说明。

原始口播单独记录在[音频索引](audio-catalog.json)：`MAT-20261211-ai-model-choice-narration` 是 12 月 11 日 AI 模型选择的原始口播，时长约 228.94 秒，MP3 / 44.1 kHz / 双声道。完整音频也在同批素材 Release，使用固定 ID 调取。

## 以后怎么找

每条素材保留固定 ID、中文名、别名、标签、下载地址、校验值、视频参数和使用记录。先按关键词查目录，再按 ID 下载；复制到项目时沿用这个 ID，避免再次出现多份 `final.mp4` 分不清的情况。

在仓库根目录搜索：

```powershell
rg -n 'vibe|科普|代码动画|千禧|QQ2005|六轮|口播|AI模型选择' library/materials/catalog.json library/materials/image-catalog.json library/materials/audio-catalog.json
```

下载完整视频（需要已安装 GitHub CLI）：

```powershell
gh release download materials-2026-12-11 --repo cheeryeee/youiz --pattern 'MAT-20261204-vibe-code-awards.mp4' --dir library/materials/local-cache
gh release download materials-2026-12-11 --repo cheeryeee/youiz --pattern 'MAT-20261205-code-explainer.mp4' --dir library/materials/local-cache
Get-FileHash -Algorithm SHA256 library/materials/local-cache/*.mp4
```

下载原始口播：

```powershell
gh release download materials-2026-12-11 --repo cheeryeee/youiz --pattern 'MAT-20261211-ai-model-choice-narration.mp3' --dir library/materials/local-cache
Get-FileHash -Algorithm SHA256 library/materials/local-cache/*.mp3
```

将视频哈希与 `catalog.json`、音频哈希与 `audio-catalog.json` 的 `sha256` 对照。已有同名文件时先校验，不直接覆盖。

## 追加素材的约定

1. 每个原始素材使用稳定 ID，记录日期、名称、别名、标签和真实来源；版本或对照关系单独标记。
2. 从真实视频提取封面，并记录封面在原片中的时间。
3. 完整视频和音频上传素材 Release，记录下载地址、字节数和 SHA256；不要提交大型媒体到 Git 历史。
4. 在 `usedIn` 记录使用过的项目、场景和用途。找不到的素材不虚构、不登记成已归档。
5. 素材原件和含本机路径的 `provenance.local.json` 放在被忽略的位置；公开目录不记录用户名或本机绝对路径。

本目录的使用记录只表示用户提供的已有作品案例。原片里的第三方元素保留其原有权利范围，不另授许可。
