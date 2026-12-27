import { Group, Path, Skia } from '@shopify/react-native-skia';

import { FRAME } from '../theme/scale';
import { Artwork } from './skia/Artwork';

/** One broken heart, 8.205 by 8.18. Every heart in the design is this one, resized and turned. */
const heart = Skia.Path.MakeFromSVGString(
  [
    'M1.37 5.44 C1.27 5.39 1.18 5.34 1.08 5.29 C0.68 5.06 0.29 4.78 0.11 4.34 C0.08 4.26 0.05 4.17 0.03 4.08',
    'C-0.02 3.81 -0.01 3.53 0.09 3.3 C0.21 3 0.46 2.79 0.77 2.71 C0.77 2.71 0.78 2.7 0.78 2.7',
    'C1.36 2.55 1.9 2.82 2.35 3.21 C2.67 3.48 2.94 3.81 3.15 4.09 C3.63 4.74 4.35 5.92 4.45 6.1',
    'C4.72 6.56 4.71 6.56 4.68 6.23 C4.66 5.9 4.63 5.23 4.47 4.68 C4.4 4.4 4.29 4.16 4.18 3.92',
    'C4.07 3.69 3.97 3.47 3.89 3.23 C3.58 2.27 3.72 1.2 4.54 0.54 C4.8 0.34 5.08 0.2 5.35 0.11',
    'C5.6 0.04 5.86 0 6.12 0 C6.67 0.01 7.21 0.2 7.6 0.6 C8.13 1.14 8.32 1.95 8.14 2.69',
    'C7.84 3.88 6.8 4.98 6.08 5.94 C6.03 6.01 5.99 6.08 5.94 6.14 C5.84 6.28 5.75 6.42 5.66 6.56',
    'C5.48 6.84 5.33 7.11 5.22 7.35 C5.09 7.63 5.02 7.86 4.97 8.01 C4.94 8.07 4.92 8.11 4.9 8.14',
    'C4.82 8.24 4.71 8.14 4.55 7.9 C4.35 7.58 4.19 7.3 3.95 7.02 C3.92 6.98 3.88 6.95 3.85 6.91',
    'C3.52 6.57 3.08 6.27 2.55 6 C2.38 5.91 2.2 5.83 2.02 5.75 C1.8 5.64 1.57 5.54 1.37 5.44 Z',
  ].join(' '),
)!;
const HEART = { width: 8.205, height: 8.18 };

const hearts = [
  { x: 311.33, y: 36.45, turn: 45.95, width: 8.2, height: 8.18, color: 'rgba(234, 82, 158, 0.3)' },
  { x: 312.44, y: 19.43, turn: 10.78, width: 8.2, height: 8.18, color: 'rgba(234, 82, 158, 0.3)' },
  { x: 333.07, y: 26.31, turn: 18.5, width: 13.83, height: 13.78, color: 'rgba(238, 102, 170, 0.27)' },
  { x: 362.7, y: 31.9, turn: 42.09, width: 16.73, height: 17.74, color: 'rgba(238, 102, 170, 0.158)' },
  { x: 354.89, y: 6.53, turn: 19.72, width: 17.47, height: 17.42, color: 'rgba(238, 101, 170, 0.326)' },
  { x: 390.66, y: 10.73, turn: 51.52, width: 23.03, height: 22.96, color: 'rgba(234, 82, 158, 0.14)' },
] as const;

export const HEARTS_HEIGHT = 110;

/** The hearts at both edges: a group on the right with a fainter copy below it, and the same mirrored on the left. */
export function Hearts() {
  return (
    <Artwork width={FRAME.width} height={HEARTS_HEIGHT}>
      <Side />
      <Group transform={[{ translateX: 388.71 }, { translateY: 1.02 }, { scaleX: -1 }]}>
        <Side />
      </Group>
    </Artwork>
  );
}

function Side() {
  return (
    <>
      <Cluster />
      <Group opacity={0.26} transform={[{ translateX: 21.71 }, { translateY: 45.41 }]}>
        <Cluster />
      </Group>
    </>
  );
}

function Cluster() {
  return hearts.map(({ x, y, turn, width, height, color }) => (
    <Path
      key={`${x}/${y}`}
      path={heart}
      color={color}
      transform={[
        { translateX: x },
        { translateY: y },
        { rotate: (turn * Math.PI) / 180 },
        { scaleX: width / HEART.width },
        { scaleY: height / HEART.height },
      ]}
    />
  ));
}
