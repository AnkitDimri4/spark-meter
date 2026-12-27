import { LinearGradient, Path, RoundedRect, Shadow, SweepGradient } from '@shopify/react-native-skia';
import { Image } from 'expo-image';
import { Pressable, StyleSheet, View } from 'react-native';

import { s } from '../theme/scale';
import { Artwork } from './skia/Artwork';
import { GRADIENT_CENTER, GRADIENT_END, GRADIENT_START, gradientMatrix, RIM_POSITIONS, RIM_TRANSFORM } from './skia/gradient';
import { DropShadows, InnerStroke } from './skia/shapes';

const SIZE = { width: 216.029, height: 215.475 };
const DISC = { width: 185.862, height: 185.862, radius: 89.035 };
const DISC_AT = { x: 15.563, y: 15.571 };

const ARC = { radius: 105.7, thickness: 11.2 };

type Props = {
  /** How much of the ring is filled, from 0 to 1. */
  progress: number;
  onPress?: () => void;
};

export function SparkRing({ progress, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel="Spark"
      accessibilityHint="Switches between the empty and the active week"
      style={styles.ring}
    >
      <DiscArtwork />
      <View style={styles.disc}>
        <Image source={require('../../assets/images/mascot.png')} style={styles.mascot} contentFit="fill" />
      </View>
      <ArcArtwork progress={progress} />
      <Image source={require('../../assets/images/logs.png')} style={styles.logs} contentFit="fill" />
    </Pressable>
  );
}

function DiscArtwork() {
  return (
    <View style={styles.discArtwork}>
      <Artwork {...DISC} bleed={48}>
        <DropShadows box={DISC} shadows={discShadows} showBehind />
        <RoundedRect x={0} y={0} width={DISC.width} height={DISC.height} r={DISC.radius} color="rgba(93, 0, 255, 0.1)" />
        <InnerStroke box={DISC} width={0.89} opacity={0.5}>
          <SweepGradient
            c={GRADIENT_CENTER}
            matrix={gradientMatrix(RIM_TRANSFORM, DISC.width, DISC.height)}
            positions={RIM_POSITIONS}
            colors={discRim}
          />
        </InnerStroke>
      </Artwork>
    </View>
  );
}

function ArcArtwork({ progress }: { progress: number }) {
  return (
    <Artwork {...SIZE} bleed={16}>
      <Path path={arcPath(progress)} style="stroke" strokeWidth={ARC.thickness} strokeCap="round">
        <LinearGradient
          start={GRADIENT_START}
          end={GRADIENT_END}
          matrix={gradientMatrix([[0.078, 1.011, -0.041], [-1.011, 0.077, 1.028]], SIZE.width, SIZE.height)}
          positions={[0, 0.5, 1]}
          colors={['#8F46FF', '#B686FF', '#FFFFFF']}
        />
        <Shadow dx={0} dy={2.787} blur={4.83} color="rgba(0, 0, 0, 0.36)" />
      </Path>
    </Artwork>
  );
}

/** An arc that starts at the top and runs clockwise. The round caps are part of its length, not added to it. */
function arcPath(progress: number) {
  const inset = 2.215 / ARC.radius;
  const start = -Math.PI / 2 + inset;
  const end = -Math.PI / 2 + progress * Math.PI * 2 - inset;
  const at = (angle: number) =>
    `${SIZE.width / 2 + ARC.radius * Math.cos(angle)} ${SIZE.height / 2 + ARC.radius * Math.sin(angle)}`;

  return `M ${at(start)} A ${ARC.radius} ${ARC.radius} 0 ${end - start > Math.PI ? 1 : 0} 1 ${at(end)}`;
}

const discShadows = [
  { x: -0.89, y: 2.671, blur: 5.342, color: 'rgba(0, 0, 0, 0.08)' },
  { x: -2.671, y: 9.794, blur: 9.794, color: 'rgba(0, 0, 0, 0.07)' },
  { x: -6.232, y: 21.368, blur: 13.355, color: 'rgba(0, 0, 0, 0.04)' },
  { x: 0, y: 0, blur: 16.026, spread: 8.36, color: 'rgba(0, 0, 0, 0.14)' },
];

const discRim = [
  'rgba(108, 108, 108, 0.5)',
  'rgba(64, 64, 64, 0.5)',
  'rgba(64, 64, 64, 0.35)',
  'rgba(255, 255, 255, 0.5)',
  'rgba(255, 255, 255, 0.5)',
  'rgba(64, 64, 64, 0.35)',
  'rgba(249, 249, 249, 1)',
  'rgba(255, 255, 255, 0.5)',
  'rgba(249, 249, 249, 0.5)',
  'rgba(108, 108, 108, 0.5)',
];

const styles = StyleSheet.create({
  ring: { width: s(SIZE.width), height: s(SIZE.height) },
  discArtwork: { position: 'absolute', left: s(DISC_AT.x), top: s(DISC_AT.y) },
  disc: {
    position: 'absolute',
    left: s(DISC_AT.x),
    top: s(DISC_AT.y),
    width: s(DISC.width),
    height: s(DISC.height),
    borderRadius: s(DISC.radius),
    overflow: 'hidden',
  },
  mascot: { position: 'absolute', left: s(12.349), top: s(31.889), width: s(161.248), height: s(161.248) },
  logs: { position: 'absolute', left: s(49.25), top: s(171.9), width: s(116.799), height: s(35.849) },
});
