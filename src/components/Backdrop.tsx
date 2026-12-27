import MaskedView from '@react-native-masked-view/masked-view';
import { Blur, Group, Image as SkiaImage, useImage } from '@shopify/react-native-skia';
import { Image } from 'expo-image';
import { Animated, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors } from '../theme/colors';
import { FRAME, s } from '../theme/scale';
import { type Box, toRRect } from './skia/shapes';

/** The glow behind the screen, with its grain. Exported from Figma, as React Native can't draw that noise. */
const glow = require('../../assets/images/glow.png');
const GLOW_HEIGHT = 521.2;

function Glow() {
  return <Image source={glow} style={styles.glow} contentFit="fill" />;
}

export function Backdrop() {
  return (
    <View style={styles.backdrop}>
      <Glow />
    </View>
  );
}

/** How far below the status bar the page fades out. It ends above the title, so the first screen stays as designed. */
const FADE = 12;

/**
 * The same backdrop again, on top of the page but only behind the status bar. Its glow moves with the page, so
 * it can't be told apart from it, and what scrolls up fades out here instead of running into the clock.
 * The glow is taller than the status bar, so without `pointerEvents` it would take the taps meant for the mascot.
 */
export function StatusBarBackdrop({ scrollY }: { scrollY: Animated.Value }) {
  const { top } = useSafeAreaInsets();
  const fade = { experimental_backgroundImage: `linear-gradient(black ${top}px, transparent)` };

  return (
    <MaskedView
      pointerEvents="none"
      style={[styles.statusBar, { height: top + s(FADE) }]}
      maskElement={<View style={[StyleSheet.absoluteFill, fade]} />}
    >
      <View style={styles.backdrop}>
        <Animated.View style={{ transform: [{ translateY: Animated.multiply(scrollY, -1) }] }}>
          <Glow />
        </Animated.View>
      </View>
    </MaskedView>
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
  statusBar: { position: 'absolute', top: 0, left: 0, right: 0 },
});
