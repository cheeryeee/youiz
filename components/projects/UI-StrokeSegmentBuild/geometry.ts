/**
 * Stroke-centerline artworks for the segment ignition examples.
 * Latin letters and digits are original monoline drawings.
 * Chinese medians derive from chanind/hanzi-writer-data (Arphic Public
 * License); exact upstream files, license and hashes are in ../sources/.
 * All shapes stay geometrically fixed: only the segments' light changes.
 */
export type Segment = {d: string; start: number; key?: boolean};
export type Artwork = {
  id: 'tool' | 'concept' | 'number';
  viewBox: string;
  width: number;
  height: number;
  strokeWidth: number;
  segments: Segment[];
};

/** Mix fragments across letters; the structural fragments close last. */
const sequence = (
  paths: string[],
  earlyOrder: number[],
  keyOrder: number[],
): Segment[] => {
  if (new Set([...earlyOrder, ...keyOrder]).size !== paths.length ||
      earlyOrder.length + keyOrder.length !== paths.length) {
    throw new Error('Every artwork fragment must have exactly one cue.');
  }
  const starts = new Map<number, {start: number; key?: boolean}>();
  earlyOrder.forEach((index, position) => starts.set(index, {
    start: Math.round(12 + (60 * position) / Math.max(1, earlyOrder.length - 1)),
  }));
  keyOrder.forEach((index, position) => starts.set(index, {
    start: [86, 93, 99][Math.min(2, Math.floor(position * 3 / keyOrder.length))],
    key: true,
  }));
  return paths.map((d, index) => ({d, ...starts.get(index)!}));
};

// CLAUDE. Each fragment belongs to a recognizable monoline letter,
// rather than to a grid or to the outline of an installed font.
const toolPaths = [
  'M 180 80 C 160 55 140 45 115 45',
  'M 115 45 C 60 45 35 85 35 175',
  'M 35 175 C 35 260 60 305 115 305',
  'M 115 305 C 145 305 170 292 185 270',
  'M 260 45 L 260 175',
  'M 260 175 L 260 305',
  'M 260 305 L 430 305',
  'M 475 305 L 515 175',
  'M 515 175 L 555 45',
  'M 555 45 L 595 175',
  'M 595 175 L 635 305',
  'M 510 190 L 600 190',
  'M 690 45 L 690 180',
  'M 690 180 L 690 235 C 690 275 710 305 752 305',
  'M 752 305 C 800 305 825 275 825 235',
  'M 825 235 L 825 45',
  'M 895 45 L 895 305',
  'M 895 45 L 935 45 C 1020 45 1070 75 1070 175',
  'M 1070 175 C 1070 275 1020 305 935 305',
  'M 935 305 L 895 305',
  'M 1150 45 L 1150 175',
  'M 1150 175 L 1150 305',
  'M 1150 45 L 1345 45',
  'M 1150 175 L 1308 175',
  'M 1150 305 L 1345 305',
];

type Point = readonly [number, number];
const round = (value: number) => Math.round(value * 100) / 100;
const polyline = (points: Point[]) => points.map(([x, y], index) =>
  `${index ? 'L' : 'M'} ${round(x)} ${round(y)}`).join(' ');

/** Split medians by length, retaining their full authentic centerline. */
const splitMedian = (points: Point[], pieces: number): Point[][] => {
  const lengths = points.slice(1).map(([x, y], index) =>
    Math.hypot(x - points[index][0], y - points[index][1]));
  const total = lengths.reduce((sum, length) => sum + length, 0);
  const result: Point[][] = [];
  let nextCut = total / pieces;
  let travelled = 0;
  let current: Point[] = [points[0]];
  for (let index = 1; index < points.length; index++) {
    const left = points[index - 1];
    const right = points[index];
    const length = lengths[index - 1];
    while (result.length < pieces - 1 && nextCut <= travelled + length) {
      const ratio = (nextCut - travelled) / length;
      const cut: Point = [
        left[0] + (right[0] - left[0]) * ratio,
        left[1] + (right[1] - left[1]) * ratio,
      ];
      current.push(cut);
      result.push(current);
      current = [cut];
      nextCut += total / pieces;
    }
    current.push(right);
    travelled += length;
  }
  result.push(current);
  return result;
};

// Original 1024-unit median coordinates. Convert y-up data to SVG y-down.
// U+884C (xing) and U+52A8 (dong), in the user's requested simplified form.
const xing: Point[][] = [
  [[334,817],[352,793],[358,771],[338,738],[241,620],[196,578],[156,553]],
  [[331,615],[350,591],[357,564],[324,514],[266,439],[176,346],[120,297],[77,269]],
  [[270,407],[285,352],[283,220],[272,94],[278,34]],
  [[541,659],[606,655],[748,693],[808,695]],
  [[414,449],[463,443],[590,473],[889,520],[971,504]],
  [[673,455],[708,435],[715,425],[717,108],[712,58],[689,15],[645,30],[580,70]],
];
const dong: Point[][] = [
  [[234,634],[297,628],[431,660],[491,660]],
  [[104,442],[167,433],[394,483],[442,489],[481,483]],
  [[349,432],[315,413],[292,355],[229,239],[226,210],[256,213],[420,273],[445,275]],
  [[414,361],[472,289],[486,256],[488,230]],
  [[513,464],[563,457],[809,521],[837,516],[857,497],[827,275],[811,206],[774,115],[754,93],[733,82],[625,147]],
  [[661,785],[700,739],[669,521],[644,417],[613,326],[568,227],[510,135],[434,46]],
];
const characterPaths = (strokes: Point[][], pieces: number[], xOffset: number) =>
  strokes.flatMap((stroke, index) => splitMedian(stroke, pieces[index]).map(
    (fragment) => polyline(fragment.map(([x, y]) =>
      [xOffset + x * 0.42, (1024 - y) * 0.42] as Point)),
  ));
const conceptPaths = [
  ...characterPaths(xing, [2, 2, 1, 1, 2, 2], 70),
  ...characterPaths(dong, [1, 2, 2, 1, 2, 2], 540),
];

// Rounded, typographic 03: eight fragments in the zero and twelve in 3.
// The cubic segments are split at t=.5 without changing their shape.
const midpoint = (a: Point, b: Point): Point => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
const cubicHalves = (a: Point, b: Point, c: Point, d: Point): string[] => {
  const ab = midpoint(a, b), bc = midpoint(b, c), cd = midpoint(c, d);
  const abc = midpoint(ab, bc), bcd = midpoint(bc, cd), center = midpoint(abc, bcd);
  const path = (p: Point, q: Point, r: Point, s: Point) =>
    `M ${p.map(round).join(' ')} C ${q.map(round).join(' ')} ${r.map(round).join(' ')} ${s.map(round).join(' ')}`;
  return [path(a, ab, abc, center), path(center, bcd, cd, d)];
};
const numberPaths = [
  ...cubicHalves([210,45], [278,45], [325,94], [325,180]),
  ...cubicHalves([325,180], [325,266], [278,315], [210,315]),
  ...cubicHalves([210,315], [142,315], [95,266], [95,180]),
  ...cubicHalves([95,180], [95,94], [142,45], [210,45]),
  ...cubicHalves([500,70], [545,40], [600,35], [650,50]),
  ...cubicHalves([650,50], [700,65], [715,95], [710,125]),
  ...cubicHalves([710,125], [705,155], [670,178], [610,180]),
  ...cubicHalves([610,180], [680,178], [724,205], [725,250]),
  ...cubicHalves([725,250], [726,295], [690,315], [640,320]),
  ...cubicHalves([640,320], [590,325], [535,310], [500,285]),
];

export const ARTWORKS: Record<Artwork['id'], Artwork> = {
  tool: {
    id: 'tool', viewBox: '0 0 1380 350', width: 1380, height: 350, strokeWidth: 22,
    segments: sequence(toolPaths,
      [20, 4, 12, 8, 0, 17, 24, 10, 5, 15, 2, 19, 9, 16, 1, 22, 7, 21, 13],
      [3, 11, 6, 18, 14, 23]),
  },
  concept: {
    id: 'concept', viewBox: '0 0 1000 500', width: 1000, height: 500, strokeWidth: 22,
    segments: sequence(conceptPaths,
      [10, 1, 16, 5, 12, 3, 0, 15, 7, 18, 11, 2, 13, 6],
      [4, 14, 8, 17, 9, 19]),
  },
  number: {
    id: 'number', viewBox: '0 0 820 360', width: 820, height: 360, strokeWidth: 22,
    segments: sequence(numberPaths,
      [0, 8, 4, 11, 15, 1, 12, 5, 9, 3, 16, 7, 13, 18],
      [2, 10, 6, 14, 17, 19]),
  },
};
