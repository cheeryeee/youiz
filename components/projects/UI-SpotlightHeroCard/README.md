# 聚光主角卡 · 纯白悬浮重点

2026-12-12 用户选择纯白版并授权上传规范。组件 ID：UI-SpotlightHeroCard。正式示例：docs/gallery/clips/ui-spotlightherocard.mp4。

从多个工具、产品、候选、功能、案例或人物中引出一个重点对象时使用，例如“这么多 AI 工具，我们先看 Claude”“重点看这一个”。先展示整体，再锁定中心主角进入细节。图片、标识和截图结合当次口播在线查找，文字按内容提炼；保存来源及下载校验值，不添加作者 logo。

舞台与页面默认均为纯白 #ffffff，全屏暖光、染色、颗粒与体积光关闭，焦点通过周围卡片透明度区分。保留卡片自身材质、阴影、金色描边、悬浮、两圈轮廓流光及回落；相机推进后锁定。纯白是本卡正式默认，不套用通用 FlowBg 或橙色全屏背景。

默认1920×1080、30fps、228帧（7.6秒），含48帧总览前导。showIntro={false} 使用180帧（6秒）；外层 Sequence 对齐实际口播，不能把48帧当作所有视频固定前导。全片帧：锁定82，推进88–106，抬升104–114，两次扫描116–130及136–156，回落172–190，阅读停留190–227。去掉前导均减48。

~~~tsx
import {SpotlightHeroCard} from './components/projects/UI-SpotlightHeroCard';
<Sequence from={overviewSentenceFrame} durationInFrames={228}>
  <SpotlightHeroCard />
</Sequence>
~~~

复用前执行：

~~~bash
python components/projects/UI-SpotlightHeroCard/prepare-assets.py --public-dir <项目>/public
~~~

脚本校验并复制九张图标、唯一合成音效轨及 MiSans/Smiley Sans 字体；不需要恢复参考源码。依赖 React、Remotion（示例4.0.419）。字体和第三方品牌资产保留各自许可。

- items：九项 SpotlightItem，索引4（第五项）固定为中心主角。每项 name、category、copy、tags；image 可给 public 相对路径、staticFile() 返回值或可访问URL，imageFit 可选 contain/cover。示例 slug 对应内置图标。替换主角时同时更新 items[4] 和注记，其他八项应与本次内容相关。
- introText、pageTitle、pageSubtitle、pageMeta：总览文字；noteLead、noteTitle、noteDetail：主角旁注。保持短句，复核推进后的文字边界。
- showIntro 默认true；withSfx 默认true；sfxSrc 默认 sfx/shouzhuo-spotlight.wav，可替换完整228帧效果轨的 public 路径或URL。showIntro=false 时内置声音同步裁去48帧。外部统一混音时设 withSfx={false}。

正式预览与组件已包含 Shouzhuo SFX 七个主动作声音：锁定、推进、抬升、两圈流光、回落、落定。同一动作不再叠加 CardSfx；装饰及循环悬浮保留听觉留白。没有口播录音，未验证对白混音；进入真实视频时按实际人声校准。调整节奏需依据 skills/shouzhuo-sfx/SKILL.md 重新配声；sfx-actions.json、shouzhuo-spotlight.cues.json 与 sfx-source.json 记录时间轴、固定源版本和校验值。

image-sources.json 保存九张在线图标的页面、图像URL及SHA256；usage-evidence.json 保存 Claude 用途的官网核对。代码改编及品牌资产边界见 NOTICE-shotcraft.md、LICENSE-shotcraft。验收见 validation.json；正式预览为用户选择的原始白版文件，未重新压制。
