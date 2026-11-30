/**
 * 主题切换演示：同一个 T16f 组件，5 种风格
 *
 * 用法（Remotion）：
 *   <Composition component={ThemeDemo} durationInFrames={300} fps={30} width={1920} height={1080} />
 *
 * 或直接在外层指定 theme prop 来单独预览某个风格：
 *   <ThemeDemo themeId="pixel-retro" />
 */
import { AbsoluteFill, Sequence } from "remotion";
import { ThemeProvider, themeRegistry } from "../../components/theme";
import { T16fThemed } from "../../components/projects/T16f/index.themed";

interface ThemeDemoProps {
  themeId?: string;
}

const allThemeIds = Object.keys(themeRegistry);
const segmentDuration = 60; // 2s per theme at 30fps

export const ThemeDemo: React.FC<ThemeDemoProps> = ({ themeId }) => {
  if (themeId) {
    const theme = themeRegistry[themeId] ?? themeRegistry["dark-tech"];
    return (
      <ThemeProvider theme={theme}>
        <T16fThemed version="4.5.0" />
      </ThemeProvider>
    );
  }

  return (
    <AbsoluteFill>
      {allThemeIds.map((id, i) => (
        <Sequence key={id} from={i * segmentDuration} durationInFrames={segmentDuration}>
          <ThemeProvider theme={themeRegistry[id]}>
            <T16fThemed version="4.5.0" />
            <div style={{
              position: "absolute", bottom: 40, left: 0, right: 0,
              textAlign: "center", color: "#fff", fontSize: 20,
              fontFamily: "Inter, sans-serif", fontWeight: 600,
              textShadow: "0 2px 8px rgba(0,0,0,0.5)",
            }}>
              {themeRegistry[id].name} ({id})
            </div>
          </ThemeProvider>
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

export default ThemeDemo;
