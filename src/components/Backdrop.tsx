import { Blur, Group, Image as SkiaImage, useImage } from '@shopify/react-native-skia';
import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

import { colors } from '../theme/colors';
import { FRAME, s } from '../theme/scale';
import { type Box, toRRect } from './skia/shapes';

/** The glow behind the screen, with its grain. Exported from Figma, as React Native can't draw that noise. */
const glow = require('../../assets/images/glow.png');
const GLOW_HEIGHT = 521.2;

export function Backdrop() {
  return (
    <View style={styles.backdrop}>
      <Image source={glow} style={styles.glow} contentFit="fill" />
    </View>
  );
}

type FrostedGlowProps = {
  box: Box;
  /** Where the box sits on the screen, so that the right part of the glow shows through. */
  x: number;
  y: number;
  /** As Figma shows it. Skia's blur is half of that. */
  blur: number;
};

/** The same glow, blurred, for the shapes that have a background blur. Use it inside an <Artwork>. */
export function FrostedGlow({ box, x, y, blur }: FrostedGlowProps) {
  const image = useImage(glow);

  return (
    <Group clip={toRRect(box)}>
      <SkiaImage image={image} x={-x} y={-y} width={FRAME.width} height={GLOW_HEIGHT} fit="fill">
        <Blur blur={blur / 2} mode="clamp" />
      </SkiaImage>
    </Group>
  );
}

const styles = StyleSheet.create({
  backdrop: { ...StyleSheet.absoluteFill, backgroundColor: colors.background },
  glow: { width: '100%', height: s(GLOW_HEIGHT) },
});
