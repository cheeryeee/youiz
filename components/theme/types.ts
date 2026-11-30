export interface YouizTheme {
  id: string;
  name: string;

  colors: {
    background: string;
    surface: string;
    surfaceBorder: string;
    primary: string;       // 主强调色（品牌色/数据高亮）
    text: string;          // 主文字
    textMuted: string;     // 次要文字
    success: string;
    danger: string;
  };

  typography: {
    headline: { family: string; weight: number; sizePx: number };
    body: { family: string; weight: number; sizePx: number };
    mono: { family: string; weight: number; sizePx: number };
    display: { family: string; weight: number; sizePx: number };
  };

  motion: {
    springDamping: number;
    springStiffness: number;
    stepFps: number | null;    // 像素风等需要降帧，null = 用原生帧率
    entryStyle: "spring" | "linear" | "step";
    overshoot: boolean;
  };

  shape: {
    borderRadius: number;      // 0 = 像素方块，12 = 现代圆角
    borderWidth: number;
    shadowBlur: number;        // 0 = 无阴影（像素/扁平），20 = 现代
    glowRadius: number;        // 强调元素的发光半径
  };

  texture: {
    grain: boolean;            // 是否加噪点/纸质纹理
    scanlines: boolean;        // CRT扫描线
    dither: boolean;           // 像素风有序抖动
  };
}
