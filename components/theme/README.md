# Theme Adapter 主题适配层

让同一个 B-roll 组件在不同视觉风格下渲染出完全不同的画面。

## 核心思路

组件 = 逻辑（什么时候出现、怎么编排） + 皮肤（配色、字体、动效质感）

```
┌─────────────────────────────────────────┐
│  ThemeProvider (theme = pixelRetro)      │
│  ┌───────────────────────────────────┐  │
│  │  T16f 版本号翻动                   │  │
│  │  · 像素字体 Press Start 2P        │  │
│  │  · 8fps 步进动画                   │  │
│  │  · 方块无圆角                      │  │
│  │  · 索引色 #f4b41b                  │  │
│  └───────────────────────────────────┘  │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│  ThemeProvider (theme = darkTech)        │
│  ┌───────────────────────────────────┐  │
│  │  T16f 版本号翻动                   │  │
│  │  · Inter Tight 800                │  │
│  │  · spring 弹跳 + overshoot        │  │
│  │  · 12px 圆角 + 发光               │  │
│  │  · 橙色 #F97316                   │  │
│  └───────────────────────────────────┘  │
└─────────────────────────────────────────┘
```

## 使用方法

### 1. 组件中读取主题

```tsx
import { useTheme } from "../../theme";

const t = useTheme();
// t.colors.primary, t.typography.display.family, t.motion.springDamping ...
```

### 2. 外层包裹 ThemeProvider

```tsx
import { ThemeProvider, pixelRetro } from "../../components/theme";
import { T16fThemed } from "../../components/projects/T16f/index.themed";

<ThemeProvider theme={pixelRetro}>
  <T16fThemed version="4.5.0" />
</ThemeProvider>
```

### 3. 动态选择主题

```tsx
import { themeRegistry } from "../../components/theme";

const theme = themeRegistry[userSelectedThemeId];
```

## 现有主题

| ID | 名称 | 适合场景 |
|---|---|---|
| dark-tech | 暗色科技 | 数码评测、工具推荐、AI产品 |
| pixel-retro | 像素复古 | 游戏化科普、怀旧风 |
| finance-data | 财经数据 | 行情分析、商业解读 |
| ink-wash | 中国水墨 | 传统文化、诗词、历史 |
| whiteboard | 白板讲解 | 知识科普、教程 |

## 改造现有组件

原组件（硬编码样式）保留为 `index.tsx`，主题化版本为 `index.themed.tsx`。
改造步骤：

1. `import { useTheme } from "../../theme"`
2. 把 `#111827` → `t.colors.background`
3. 把 `#F97316` → `t.colors.primary`
4. 把 `borderRadius: 12` → `t.shape.borderRadius`
5. 把 `spring({ config: { damping: 12 } })` → `spring({ config: { damping: t.motion.springDamping } })`
6. 如果有降帧需求，用 `stepFrame()` 包裹 frame

## YouizTheme 字段一览

见 `types.ts`，分为 5 组：colors / typography / motion / shape / texture
