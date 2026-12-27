import { Shader, Skia } from '@shopify/react-native-skia';

import { type Box, InnerStroke } from './shapes';

type Props = {
  box: Box;
  /** How bright the edge is where the light hits it, from 0 to 1. */
  strength: number;
};

/**
 * The line of light round Figma's glass, lit from the top left. An edge is bright where it faces the
 * light, less so where the light leaves at the bottom right, and dark where it runs along the light.
 */
export function GlassEdge({ box, strength }: Props) {
  return (
    <InnerStroke box={box} width={0.75}>
      <Shader source={light} uniforms={{ size: [box.width, box.height], radius: box.radius, strength }} />
    </InnerStroke>
  );
}

const light = Skia.RuntimeEffect.Make(`
uniform float2 size;
uniform float radius;
uniform float strength;

half4 main(float2 point) {
  float2 middle = clamp(point, float2(radius), size - radius);
  float facing = dot(normalize(point - middle), float2(-0.7071));
  float glow = smoothstep(0.36, 0.98, abs(facing)) * (facing > 0 ? 1 : 0.6) * strength;

  return half4(half3(1, 0.97, 0.9) * glow, glow);
}`)!;
