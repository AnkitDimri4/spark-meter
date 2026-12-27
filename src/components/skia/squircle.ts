import type { Box } from './shapes';

type Point = readonly [x: number, y: number];

/** How much iOS smooths its corners, and what Figma's "iOS" corner smoothing sets. */
const IOS_SMOOTHING = 0.6;

const radians = (degrees: number) => (degrees * Math.PI) / 180;

/**
 * The outline of a box with smoothed corners, the way Figma draws it: each corner is a curve, an arc and
 * a curve. The pieces come back one by one, as SVG paths, because Figma fits its dashes to each piece.
 * The maths: https://www.figma.com/blog/desperately-seeking-squircles
 */
export function squircleSegments({ width, height, radius }: Box, smoothing = IOS_SMOOTHING) {
  const room = Math.min(width, height) / 2;
  const amount = Math.min(smoothing, room / radius - 1);

  const length = (1 + amount) * radius;
  const arcAngle = 90 * (1 - amount);
  const arc = Math.sin(radians(arcAngle / 2)) * radius * Math.SQRT2;
  const handle = radius * Math.tan(radians((90 - arcAngle) / 4));
  const c = handle * Math.cos(radians(45 * amount));
  const d = handle * Math.sin(radians(45 * amount));
  const b = (length - arc - c - d) / 3;
  const a = b * 2;

  const corners: { at: Point; from: Point; to: Point }[] = [
    { at: [width, 0], from: [1, 0], to: [0, 1] },
    { at: [width, height], from: [0, 1], to: [-1, 0] },
    { at: [0, height], from: [-1, 0], to: [0, -1] },
    { at: [0, 0], from: [0, -1], to: [1, 0] },
  ];

  let previous = `${length} 0`;

  return corners.flatMap(({ at, from, to }) => {
    /** A point given by how far it is along the edge that comes in, and along the one that goes out. */
    const p = (along: number, out: number) =>
      `${at[0] + (along - length) * from[0] + out * to[0]} ${at[1] + (along - length) * from[1] + out * to[1]}`;

    const start = p(0, 0);
    const end = p(length, length);
    const arcStart = p(a + b + c, d);
    const arcEnd = p(length - d, length - a - b - c);

    const segments = [
      `M ${previous} L ${start}`,
      `M ${start} C ${p(a, 0)} ${p(a + b, 0)} ${arcStart}`,
      `M ${arcStart} A ${radius} ${radius} 0 0 1 ${arcEnd}`,
      `M ${arcEnd} C ${p(length, length - a - b)} ${p(length, length - a)} ${end}`,
    ];
    previous = end;

    return segments;
  });
}

/** The same outline as one closed path, to fill or to clip with. */
export function squirclePath(box: Box, smoothing = IOS_SMOOTHING) {
  const [first, ...rest] = squircleSegments(box, smoothing);
  const joined = rest.map((segment) => segment.replace(/^M \S+ \S+ /, ''));

  return `${[first, ...joined].join(' ')} Z`;
}
