import { Skia } from '@shopify/react-native-skia';

/** The top two rows of a gradient's transform, exactly as the Figma file stores them. */
export type GradientTransform = readonly [
  readonly [number, number, number],
  readonly [number, number, number],
];

/**
 * Figma stores how to get from the shape to the gradient, in units of 0 to 1.
 * Skia wants the way back, in points. So this is the inverse, scaled to the shape.
 *
 * Draw a linear gradient from (0, 0) to (1, 0), and an angular one around (0.5, 0.5).
 */
export function gradientMatrix([[a, b, c], [d, e, f]]: GradientTransform, width: number, height: number) {
  const det = a * e - b * d;

  return Skia.Matrix([
    (width * e) / det, (-width * b) / det, (width * (b * f - c * e)) / det,
    (-height * d) / det, (height * a) / det, (height * (c * d - a * f)) / det,
    0, 0, 1,
  ]);
}

export const GRADIENT_START = { x: 0, y: 0 };
export const GRADIENT_END = { x: 1, y: 0 };
export const GRADIENT_CENTER = { x: 0.5, y: 0.5 };

/**
 * The angular gradient round the week pill and the ring's disc: same stops and turn, different colours.
 * The first and last stops aren't Figma's. They join its last stop to its first, where the turn closes.
 */
export const RIM_TRANSFORM: GradientTransform = [[0.919, 0.199, -0.062], [-0.228, 1.052, 0.212]];
export const RIM_POSITIONS = [0, 0.029, 0.089, 0.167, 0.299, 0.521, 0.577, 0.798, 0.908, 1];

const RIM = {
  join: 'rgba(108, 108, 108, 0.5)',
  dark: 'rgba(64, 64, 64, 0.5)',
  dim: 'rgba(64, 64, 64, 0.35)',
  light: 'rgba(255, 255, 255, 0.5)',
  fade: 'rgba(249, 249, 249, 0.5)',
};

/** One colour for each stop. Only the two bright spots and the grey between them change from rim to rim. */
export function rimColors({ grey, bright = RIM.light }: { grey: string; bright?: string }) {
  return [RIM.join, RIM.dark, RIM.dim, bright, RIM.light, RIM.dim, grey, bright, RIM.fade, RIM.join];
}
