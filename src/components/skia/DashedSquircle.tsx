import { DashPathEffect, Path, Skia } from '@shopify/react-native-skia';

import type { Box } from './shapes';
import { squircleSegments } from './squircle';

type Props = { box: Box; color: string; strokeWidth: number; dash: number; gap: number };

/**
 * A dashed outline with Figma's spacing: every piece of the outline gets a whole number of dashes,
 * with half a dash at each end, so the dashes meet at the joins and look the same on both sides.
 */
export function DashedSquircle({ box, color, strokeWidth, dash, gap }: Props) {
  return squircleSegments(box).map((segment) => {
    const length = measure(segment);
    if (length < 0.01) return null;

    const stretch = length / Math.max(1, Math.round(length / (dash + gap))) / (dash + gap);

    return (
      <Path key={segment} path={segment} style="stroke" strokeWidth={strokeWidth} strokeCap="round" color={color}>
        <DashPathEffect intervals={[dash * stretch, gap * stretch]} phase={(dash * stretch) / 2} />
      </Path>
    );
  });
}

function measure(segment: string) {
  const path = Skia.Path.MakeFromSVGString(segment);

  return path ? (Skia.ContourMeasureIter(path, false, 1).next()?.length() ?? 0) : 0;
}
