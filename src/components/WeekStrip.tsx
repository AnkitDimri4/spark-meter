import { RoundedRect, SweepGradient } from '@shopify/react-native-skia';
import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme/colors';
import { s } from '../theme/scale';
import { type } from '../theme/type';
import { FrostedGlow } from './Backdrop';
import { Artwork } from './skia/Artwork';
import { GRADIENT_CENTER, gradientMatrix, RIM_POSITIONS, RIM_TRANSFORM } from './skia/gradient';
import { DropShadows, InnerStroke } from './skia/shapes';

/** `shift` is how far the letters sit from the middle of the circle in the design. */
const days = [
  { id: 'mon', short: 'M', name: 'Monday', shift: { x: 0.8, y: -0.6 } },
  { id: 'tue', short: 'Tu', name: 'Tuesday', shift: { x: 1.2, y: -0.6 } },
  { id: 'wed', short: 'W', name: 'Wednesday', shift: { x: 1.1, y: -0.6 } },
  { id: 'thu', short: 'Th', name: 'Thursday', shift: { x: -0.1, y: -1 } },
  { id: 'fri', short: 'F', name: 'Friday', shift: { x: 0.6, y: -0.6 } },
  { id: 'sat', short: 'Sa', name: 'Saturday', shift: { x: 0.5, y: -1 } },
  { id: 'sun', short: 'Su', name: 'Sunday', shift: { x: 0.1, y: -1 } },
] as const;

export type DayId = (typeof days)[number]['id'];

const PILL = { width: 227, height: 40, radius: 20 };
const PILL_ON_SCREEN = { x: 80, y: 168 };
const DAY = 28.614;

export function WeekStrip({ sparks }: { sparks: readonly DayId[] }) {
  return (
    <View style={styles.pill}>
      <PillArtwork />
      {days.map((day) => (
        <Day key={day.id} {...day} hasSpark={sparks.includes(day.id)} />
      ))}
    </View>
  );
}

type DayProps = { short: string; name: string; shift: { x: number; y: number }; hasSpark: boolean };

function Day({ short, name, shift, hasSpark }: DayProps) {
  return (
    <View
      accessible
      accessibilityLabel={`${name}, ${hasSpark ? 'spark' : 'no spark'}`}
      style={[styles.day, hasSpark && styles.daySpark]}
    >
      {/* Always there, so the flame is already loaded when the day gets its spark. */}
      <Image
        source={require('../../assets/images/day-flame.png')}
        style={[styles.flame, !hasSpark && styles.hidden]}
        contentFit="fill"
      />
      {hasSpark ? null : (
        <Text
          allowFontScaling={false}
          style={[type.day, { transform: [{ translateX: s(shift.x) }, { translateY: s(shift.y) }] }]}
        >
          {short}
        </Text>
      )}
    </View>
  );
}

function PillArtwork() {
  return (
    <Artwork {...PILL} bleed={96}>
      <FrostedGlow box={PILL} {...PILL_ON_SCREEN} blur={15} />
      <DropShadows box={PILL} shadows={haze} showBehind />
      <DropShadows box={PILL} shadows={[{ x: 0, y: 2, blur: 5, color: 'rgba(0, 0, 0, 0.35)' }]} />
      <RoundedRect x={0} y={0} width={PILL.width} height={PILL.height} r={PILL.radius} color={colors.frost} />
      <InnerStroke box={PILL} width={1}>
        <SweepGradient
          c={GRADIENT_CENTER}
          matrix={gradientMatrix(RIM_TRANSFORM, PILL.width, PILL.height)}
          positions={RIM_POSITIONS}
          colors={pillRim}
        />
      </InnerStroke>
    </Artwork>
  );
}

/** A faint grey haze, down and to the left of the pill. */
const haze = [
  { x: -2, y: 4, blur: 10, color: 'rgba(145, 145, 145, 0.05)' },
  { x: -7, y: 17, blur: 18, color: 'rgba(145, 145, 145, 0.04)' },
  { x: -15, y: 37, blur: 24, color: 'rgba(145, 145, 145, 0.03)' },
  { x: -27, y: 66, blur: 29, color: 'rgba(145, 145, 145, 0.01)' },
];

const pillRim = [
  'rgba(108, 108, 108, 0.5)',
  'rgba(64, 64, 64, 0.5)',
  'rgba(64, 64, 64, 0.35)',
  'rgba(255, 255, 255, 1)',
  'rgba(255, 255, 255, 0.5)',
  'rgba(64, 64, 64, 0.35)',
  'rgba(249, 249, 249, 0.68)',
  'rgba(255, 255, 255, 1)',
  'rgba(249, 249, 249, 0.5)',
  'rgba(108, 108, 108, 0.5)',
];

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    gap: s(2.683),
    width: s(PILL.width),
    height: s(PILL.height),
    paddingLeft: s(6.047),
    paddingTop: s(5.367),
  },
  day: {
    width: s(DAY),
    height: s(DAY),
    borderRadius: s(DAY / 2),
    borderWidth: s(0.894),
    borderColor: colors.dayOutline,
    alignItems: 'center',
    justifyContent: 'center',
  },
  daySpark: { backgroundColor: colors.sparkFill, borderColor: colors.sparkOutline },
  // The picture is larger than the flame, to leave room for its glow.
  flame: {
    position: 'absolute',
    left: s(3.404),
    top: s(-2.081),
    width: s(20.023),
    height: s(29.539),
    transform: [{ translateX: s(0.21) }],
  },
  hidden: { opacity: 0 },
});
