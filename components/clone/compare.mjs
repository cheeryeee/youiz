// 逐帧对比：左原片、右克隆。用法：
//   SOURCE=public/ref.mp4 COMP=MyClone node compare.mjs <ffmpeg路径> 0 15 30 45 60
// 输出 out/compare/f<帧号>.jpg
import { execFileSync } from "node:child_process";
import { mkdirSync } from "node:fs";

const [ffmpeg, ...frameArgs] = process.argv.slice(2);
const SOURCE = process.env.SOURCE ?? "public/ai-news-source.mp4";
const COMP = process.env.COMP ?? "AiNewsClone10s";
if (!ffmpeg || frameArgs.length === 0) {
  console.error("用法: SOURCE=<原片> COMP=<CompositionId> node compare.mjs <ffmpeg> <帧号...>");
  process.exit(1);
}
const FPS = 30;
const dir = "out/compare";
mkdirSync(dir, { recursive: true });

for (const f of frameArgs.map(Number)) {
  const ref = `${dir}/ref-${f}.jpg`;
  const clone = `${dir}/clone-${f}.png`;
  execFileSync(ffmpeg, ["-y", "-loglevel", "error", "-ss", String(f / FPS), "-i", SOURCE, "-frames:v", "1", ref]);
  execFileSync("npx", ["remotion", "still", "src/index.ts", COMP, clone, `--frame=${f}`, "--log=error"], { shell: true, stdio: "inherit" });
  execFileSync(ffmpeg, ["-y", "-loglevel", "error", "-i", ref, "-i", clone, "-filter_complex", "[0]scale=540:960[a];[1]scale=540:960[b];[a][b]hstack", `${dir}/f${f}.jpg`]);
  console.log(`${dir}/f${f}.jpg`);
}
