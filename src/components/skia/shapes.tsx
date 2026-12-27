import { BlurMask, Group, RoundedRect, rect, rrect } from '@shopify/react-native-skia';
import type { ReactNode } from 'react';

export type Box = { width: number; height: number; radius: number };

export type DropShadow = {
  x: number;
  y: number;
  /** As Figma shows it. Skia's blur is half of that. */
  blur: number;
  spread?: number;
  color: string;
};

type DropShadowsProps = {
  box: Box;
  shadows: readonly DropShadow[];
  /** Figma's "show behind transparent areas". When off, the shadow is cut out where the shape is. */
  showBehind?: boolean;
};

export function DropShadows({ box, shadows, showBehind = false }: DropShadowsProps) {
  const drawn = shadows.map(({ x, y, blur, spread = 0, color }) => (
    <RoundedRect
      key={`${x}/${y}/${blur}`}
      x={x - spread}
      y={y - spread}
      width={box.width + spread * 2}
      height={box.height + spread * 2}
      r={box.radius + spread}
      color={color}
    >
      <BlurMask blur={blur / 2} style="normal" />
    </RoundedRect>
  ));

  if (showBehind) return <>{drawn}</>;

  return (
    <Group clip={toRRect(box)} invertClip>
      {drawn}
    </Group>
  );
}

type InnerStrokeProps = {
  box: Box;
  width: number;
  color?: string;
  opacity?: number;
  /** A gradient, if the stroke has one. */
  children?: ReactNode;
};

/** A stroke that stays inside the shape, like Figma's "inside" setting. */
export function InnerStroke({ box, width, color = 'white', opacity = 1, children }: InnerStrokeProps) {
  return (
    <RoundedRect
      x={width / 2}
      y={width / 2}
      width={box.width - width}
      height={box.height - width}
      r={box.radius - width / 2}
      style="stroke"
      strokeWidth={width}
      color={color}
      opacity={opacity}
    >
      {children}
    </RoundedRect>
  );
}

export function toRRect({ width, height, radius }: Box) {
  return rrect(rect(0, 0, width, height), radius, radius);
}
