// 指尖工坊介绍片：时间全部来自口播词级时间（work/cursor-video/audio/asr.json，faster-whisper small）。
// 场景组件只读这里的数据，不在 JSX 里写秒数。
export const FPS = 60;
export const DURATION = 31.7; // 口播 31.634s
export const f = (s: number) => Math.round(s * FPS);

// 口播字幕：按 ASR 分句，错字按原稿校正（帽→吗、解冕→简约、一间→一键、制鼠标→自制鼠标）
export const CUES = [
  { start: 0.08, end: 3.3, text: "你的鼠标还在用系统默认的白色箭头吗？" },
  { start: 3.42, end: 6.5, text: "指尖工坊，一个专门分享免费皮肤的网站" },
  { start: 6.88, end: 9.4, text: "这里有九套不同风格的鼠标皮肤" },
  { start: 9.66, end: 12.9, text: "从可爱的吉伊卡哇，到简约的线条小狗" },
  { start: 13.22, end: 15.6, text: "每套皮肤都包含八种完整状态" },
  { start: 15.94, end: 17.9, text: "覆盖你的日常使用场景" },
  { start: 18.16, end: 19.5, text: "预览后一键下载" },
  { start: 19.66, end: 21.7, text: "按照简单安装说明就能更换" },
  { start: 22.08, end: 24.1, text: "未来还会上线自制鼠标功能" },
  { start: 24.4, end: 27.5, text: "用云端算力，生成属于你自己的独特皮肤" },
  { start: 27.76, end: 29.4, text: "现在就去指尖工坊" },
  { start: 29.54, end: 31.6, text: "换个皮肤，换个心情" },
];

// 触发词 → 秒（词级时间）
export const T = {
  baiseJiantou: 2.48,
  zhijian: 3.42,
  mianfei: 5.34,
  jiutao: 7.36,
  jiyikawa: 10.42,
  xiantiao: 12.16,
  bazhong: 14.42,
  fugai: 15.94,
  yulan: 18.16,
  yijian: 18.64,
  anzhuang: 20.26,
  genghuan: 21.24,
  weilai: 22.08,
  zizhi: 23.0,
  yunduan: 24.56,
  shengcheng: 25.56,
  xianzai: 27.76,
  qu: 28.28,
  huanPifu: 29.54,
  huanXinqing: 30.36,
};

// 场景区间（秒）
export const SCENES = {
  intro: [0, 3.3],
  home: [3.3, 6.7],
  popular: [6.7, 13.1],
  states: [13.1, 18.0],
  install: [18.0, 21.95],
  create: [21.95, 27.6],
  outro: [27.6, DURATION],
} as const;

export type SkinId = "default" | "milkfrog" | "laowu" | "klee" | "chiikawa" | "line-dog";
export type StateId = "normal" | "action" | "text" | "forbidden" | "busy" | "open_hand" | "resize_horizontal" | "resize_vertical";

// 网站 orangeCatDetail 的八种状态顺序和名称
export const STATES: [StateId, string][] = [
  ["normal", "正常选择"],
  ["text", "文字输入"],
  ["action", "链接 / 点击"],
  ["forbidden", "不可用"],
  ["busy", "忙碌中"],
  ["open_hand", "移动画布"],
  ["resize_horizontal", "左右调整"],
  ["resize_vertical", "上下调整"],
];

// 热点：从安装包里实际光标文件的 128px 图像读出（奶蛙 .ani、老吴 .cur），按画面尺寸比例换算。
// 可莉包内 .ani 只有 76 字节，取不到热点，借用奶蛙的同构图热点。
const H = (x: number, y: number): [number, number] => [x / 128, y / 128];
const HOT_ANI: Record<StateId, [number, number]> = {
  normal: H(32, 32), action: H(20, 28), text: H(52, 64), busy: H(20, 64),
  forbidden: H(76, 48), open_hand: H(40, 44), resize_horizontal: H(64, 64), resize_vertical: H(64, 64),
};
const HOT_CUR: Record<StateId, [number, number]> = {
  normal: H(36, 44), action: H(32, 48), text: H(48, 64), busy: H(64, 68),
  forbidden: H(64, 64), open_hand: H(36, 36), resize_horizontal: H(64, 72), resize_vertical: H(48, 64),
};
export const hotspot = (skin: SkinId, state: StateId) => (skin === "laowu" ? HOT_CUR : HOT_ANI)[state];

// 网站 skin-catalog.js 里的 9 套主题（顺序、分类、卡片底色）
export const CATALOG = [
  { id: "orange-cat", name: "老吴日常", cat: "萌宠", color: "#ffca7e" },
  { id: "dynamic-usagi", name: "乌萨奇", cat: "可爱", color: "#f2e5c9" },
  { id: "dynamic-milk-frog", name: "奶蛙", cat: "萌宠", color: "#c8dcd6" },
  { id: "dynamic-fade", name: "黑梦", cat: "简约", color: "#dbd6ed" },
  { id: "dynamic-chiikawa", name: "吉伊卡哇", cat: "可爱", color: "#e9e0bd" },
  { id: "dynamic-klee", name: "可莉", cat: "可爱", color: "#eed8d2" },
  { id: "dynamic-hamster", name: "大鼠鼠", cat: "萌宠", color: "#f2e5c9" },
  { id: "dynamic-roco", name: "洛克王国", cat: "搞怪", color: "#b8dfe4" },
  { id: "dynamic-line-dog", name: "线条小狗", cat: "萌宠", color: "#c8dcd6" },
];

// 奶蛙安装包实际内容（动态鼠标皮肤合集_8套.zip → 奶蛙动态鼠标_动态专用版.zip）
export const PACKAGE = {
  zip: "奶蛙-Windows.zip", // 网站下载对话框的 download 文件名
  size: "8.76 MB", // skin-catalog packageBytes 9180305
  root: ["GIF动态表情包", "Windows动态鼠标", "preview.png", "奶蛙动态鼠标_8状态动态预览.gif", "安装说明.txt"],
  winDir: ["animated", "安装动态鼠标.ps1", "恢复安装前鼠标.ps1"],
  psOk: "动态鼠标已应用。",
};
