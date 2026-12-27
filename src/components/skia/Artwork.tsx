import { Canvas, Group } from '@shopify/react-native-skia';
import type { ReactNode } from 'react';

import { s } from '../../theme/scale';

type Props = {
  width: number;
  height: number;
  /** Extra room on every side: for shadows that spill out, or so rounding to whole pixels can't cut an edge. */
  bleed?: number;
  children: ReactNode;
};

/** A canvas behind its parent's content. Everything inside is drawn in Figma units, from the box's top left. */
export function Artwork({ width, height, bleed = 0, children }: Props) {
  return (
    <Canvas
      pointerEvents="none"
      colorSpace="srgb"
      style={{
        position: 'absolute',
        left: s(-bleed),
        top: s(-bleed),
        width: s(width + bleed * 2),
        height: s(height + bleed * 2),
      }}
    >
      <Group transform={[{ scale: s(1) }, { translateX: bleed }, { translateY: bleed }]}>{children}</Group>
    </Canvas>
  );
}
