# 重点图文卡 · 魔术甩牌揭晓 `UI-MagicianCardFlourish`

2026-12-11 用户确认v2并授权入库。口播提出重点内容时，用图文卡片揭晓对象或主题，例如“本期我们学——这个”“重点是这个”。图片结合口播在网上寻找，文字按本次口播提炼。

保留星芒、弧线旋转飞入、居中定格；卡片向右倾斜约10°，定格后两次流光，镜头缓慢轻推约1.8%。

**场景配色规范：**用户主片背景以橙色为主。实际放进视频时，卡面、星芒、流光、背光与相邻场景协调调色；具体颜色由主题、配图、对比度及场景决定，不固定为示例蓝色，也不强制每次用纯橙色。 当前蓝色预览仅保留本次确认的效果；未来制作橙色主片时主动选择协调方案并看真实关键帧，不把“保留原卡”解释为锁死蓝色。

导入 `components/projects/UI-MagicianCardFlourish` 的 `MagicianCardFlourish`。默认218帧 / 30fps（约7.27秒），含32帧“本期我们学——”前导；实际口播已经说完前导句时用 `showIntro={false}`，为186帧 / 6.2秒，用外层 `Sequence from={thisWordFrame}` 对齐“这个”等触发词，不能把示例的32帧当作每条口播的固定时间。

`imageSrc` 可用本地 `staticFile()` 图片或可访问URL；离线制作优先下载并记录来源。`imagePosition` 控制配图裁切位置；`titleLines` 为两行短标题；`subtitle`、`tag`、`footer`、`backLabel`、`introText` 均按口播替换。当前默认标题为“AI如何 / 赚钱”，配图为电脑工作的实拍；它表达工作场景，不能当作收益截图或AI产品界面。仅使用与口播有关的文字，不添加作者水印。

`theme` 支持 `midnight`（本次蓝色预览）和 `ember`（协调橙色主片的暖色起点）；`look` 与 `palette` 可按场景覆盖。必须统一卡面、卡背、文字强调、星芒、落定描边、两次流光和舞台，不只换背景；配色不能对原始实拍图片统一施加色相滤镜。`ember` 是可选起点，不是强制规范。

```tsx
<Sequence from={thisWordFrame} durationInFrames={186}>
  <MagicianCardFlourish showIntro={false} theme="ember"
    imageSrc={staticFile('images/topic.jpg')}
    titleLines={['AI 如何', '赚钱']} subtitle="把 AI 用在实际工作中"
    footer={['内容创作', '服务交付']} backLabel="AI" />
</Sequence>
```

无前导的局部时间：0–12帧星芒，9–57帧飞行，第57帧定格；65–91与106–132帧流光；57–185帧缓推。含前导版各加32帧；本次定格89帧、流光97–123和138–164帧。右倾在飞行末段平滑达到10°，避免落地跳角；光圈同角度。画面安全边距已留给右倾与微推，改尺寸后重新检查末帧。

依赖react、remotion、@remotion/motion-blur（示例4.0.419）。复制本目录 `assets/images/laptop-work.jpg` 到工程 `public/images/magician/laptop-work.jpg`；或传自己的 `imageSrc`。字体复制 `library/fonts/misans` 和 `library/fonts/smiley-sans` 到 `public/fonts`，保留字体许可。参考源码保留 LICENSE-shotcraft 和 NOTICE-shotcraft.md；配图独立来源见 image-source.json。

本次批准预览为无设计音效的视觉版本；实际成片按库现有声音规范选择并校准音效，不重复叠加原声，不将本预览当作已通过人声混音检查。预览与实际配色版本分别核验。

预览：`docs/gallery/clips/ui-magiciancardflourish.mp4`，封面同名jpg。
