# Shouzhuo SFX 默认工作流

先读[完整Skill](../../skills/shouzhuo-sfx/SKILL.md)和[动作参数](../../skills/shouzhuo-sfx/references/actions.md)。本库原样收录上游Skill，MIT、Python3.9+、无第三方Python依赖；程序合成不是录音素材。固定提交与逐文件SHA256见[UPSTREAM.json](../../skills/shouzhuo-sfx/UPSTREAM.json)，未收录上游下载演示WAV。

1. 审听原音轨并记录已有声音，保留原生音效、人声和音乐；CardSfx、Sfx与生成WAV同一动作只用一份。
2. 从真实动画代码换算全片秒数actions.json，包含总时长、关键动作、缓动、速度峰值与增益。粒子、循环漂浮及装饰留白；密集节流或成组。click/whoosh/type为骨架，select仅点睛且≤30%，避免连续3个。
3. 仓库根目录运行（输出到具体项目，不提交独立生成WAV到本库）：

```bash
python skills/shouzhuo-sfx/scripts/render_sfx.py <project>/actions.json --out <project>/public/sfx/action-mix.wav
```

4. 核查生成的action-mix.cues.json：warnings、engine_summary、start_sec/model_peak_sec、增益与限幅前峰值。无预警也须人工核查≤30%原则（上游预警阈值较宽）。导出后试听并检查编码音轨，有人声时按实际口播校准。
5. Remotion从全片第0帧仅挂载一次：`<Audio src={staticFile('sfx/action-mix.wav')} />`。只禁用此轨负责动作的新增CardSfx，保留其他原生音频；全片WAV不再附加场景偏移。
6. 离线合片：

```bash
python skills/shouzhuo-sfx/scripts/render_sfx.py <project>/actions.json --out <project>/action-mix.wav --video <project>/visual.mp4 --out-video <project>/visual-sfx.mp4
```

需FFmpeg/FFprobe。它自动混入输入第一条音轨，不去重，也不自动保留额外音轨。先审计输入；只有用户明确授权且核实为助手生成的旧效果轨才可移除该轨再合新轨。混合轨包含原声时从工程重新分轨，不能直接-an删原声。仅补声时stream copy保留画面并核对视频数据哈希。

重型撞击、玻璃、爆炸、长环境声超出四引擎范围时另找在线素材，记录来源、许可与SHA256；兼容下载路线见[音效说明](README.md)。
