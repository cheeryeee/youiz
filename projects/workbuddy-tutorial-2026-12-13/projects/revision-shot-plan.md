# WorkBuddy 教程修订版

交付：同一条 1920×1080、30fps、14030 帧的完整教程。开头采用用户图1所示协作白板卡片组，增加真实演示，减少 ChromeCard、GlassCard 和 StitchPlate 重复。原声速度、章节、无标点字幕和一次固定片尾保持原时间轴。

## 组件选择

已查看最新库的实际演示片和源文件。使用 `CollabTopicOpener` 展示本期六类任务；`RingWordmark` 揭晓 WorkBuddy 与 CodeBuddy Code；`IconFieldCard` 承接六项功能；`OrbitRingTitleOpen` 说明选题依据、素材与验证；`T05s` 表达费用和工具范围对比；`CameraFlight` 串联实际指令、结果与来源。短对比跳过原片的中间空白，不改变文字的原生动画。全部直接引用库组件，不仿画类似卡片。

## 真实演示

浏览器素材使用 `MAT-20261212-workbuddy-browser-research-demo`：设置7.7–13.0秒、提交13.6–20.6秒、结果21.0–29.5秒、链接25.2–29.7秒。功能设置使用 `MAT-20261213-workbuddy-settings-source`：电脑安装入口24.3–31.1秒、关联和连接器菜单入口48.0–54.8秒、微信设置64.72–71.02秒、记忆18.0–21.4秒。使用原有 Windows 设置、音频提交和微信助手实录。关联账户和写入连接器不同，画面只展示现有设置入口，不宣称已经开启写入权限。

逐字稿核对使用用户原成片4.82–6.92秒、39.42–43.52秒和223.34–226.64秒，旁边呈现实际逐字稿/摘要摘录。人名写法不同明确标待核。表格中的未获取字段不冒充已采集。复盘使用三条演示数据，定时任务和微信回传保留验证条件，不冒充已经运行成功。

精确替换区间以 `Revision.tsx` 和 `revision-spans.json` 为准；原录屏裁剪参数在 `revision-prepare.py`，摘录在 `revision-docs.py`。替换画面含真实动态录屏、证据摘录和不同组件，未替换区间沿用已检查的原成片。

## 声音

新画面的原生音效只有一个声源。替换区间移除旧卡片音效，沿用原成片的口播增益和时序，再混入新版原生动作音效。Orbit 无内建声音，单独添加三次动作提示。其余区间保留原声音。

背景音乐使用用户指定 Ain’t Gonna Stop Me Instrumental，原文件单独归档。按实际口播的短窗音量压低音乐，循环衔接2秒交叉淡化、开头2秒淡入、结尾5秒淡出。保留录音中的原片回听。实际声压差、峰值、帧数与音频样本数见最终 audit。

## 归档与检查

素材在独立 `cheeryeee/youiz-materials` 仓库，以 `MAT-20261213-workbuddy-bgm-aint-gonna-stop-me` 和 `workbuddy-revision-v2-assets.zip` 调取。官方标志URL、SHA256和派生文件清单见 `revision-assets-manifest.json` 与素材包 manifest。源代码与成品预览在 `cheeryeee/youiz`。

最终执行完整解码、逐帧时序、音频样本、编码后峰值、替换区间首中尾和接缝检查；保留旧成品供比较。
