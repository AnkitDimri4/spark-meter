import { LinearGradient, RoundedRect } from '@shopify/react-native-skia';
import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text } from 'react-native';

import { colors } from '../theme/colors';
import { s } from '../theme/scale';
import { type } from '../theme/type';
import { Artwork } from './skia/Artwork';
import { GRADIENT_END, GRADIENT_START, gradientMatrix } from './skia/gradient';
import { DropShadows, InnerStroke } from './skia/shapes';

/** The two buttons differ a little in the design: their height, their icon and the middle of their gradient. */
const variants = {
  message: {
    icon: require('../../assets/icons/chat.svg'),
    iconSize: 22.262,
    iconShift: -0.35,
    height: 42.004,
    fill: { positions: [0, 0.538, 1], colors: [colors.buttonEdge, '#2E0073', colors.white] },
  },
  plan: {
    icon: require('../../assets/icons/gift.svg'),
    iconSize: 20.353,
    iconShift: 0,
    height: 40.095,
    fill: { positions: [0, 0.344, 0.553, 1], colors: [colors.buttonEdge, '#643AA3', '#3E0E87', colors.white] },
  },
} as const;

const WIDTH = 164.184;

type Props = { variant: keyof typeof variants; label: string; onPress?: () => void };

export function ActionButton({ variant, label, onPress }: Props) {
  const { icon, iconSize, iconShift, height, fill } = variants[variant];
  const box = { width: WIDTH, height, radius: height / 2 };

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [styles.button, { height: s(height) }, pressed && styles.pressed]}
    >
      <Artwork {...box} bleed={64}>
        <DropShadows box={box} shadows={glow} showBehind />
        <RoundedRect x={0} y={0} width={box.width} height={box.height} r={box.radius} opacity={0.4}>
          <LinearGradient
            start={GRADIENT_START}
            end={GRADIENT_END}
            matrix={gradientMatrix([[-0.967, 0.109, 0.857], [-1.533, -1.413, 1.941]], box.width, box.height)}
            positions={[...fill.positions]}
            colors={[...fill.colors]}
          />
        </RoundedRect>
        <InnerStroke box={box} width={1} opacity={0.6} />
      </Artwork>
      <Image
        source={icon}
        style={{ width: s(iconSize), height: s(iconSize), transform: [{ translateX: s(iconShift) }] }}
      />
      <Text allowFontScaling={false} style={[type.button, styles.label]}>
        {label}
      </Text>
    </Pressable>
  );
}

/** The first one shows through the button, and gives it most of its colour. */
const glow = [
  { x: 0, y: 2.542, blur: 5.084, color: colors.buttonGlow },
  { x: 0, y: 8.897, blur: 8.897, color: 'rgba(255, 151, 238, 0.13)' },
  { x: 0, y: 20.335, blur: 12.71, color: 'rgba(255, 151, 238, 0.08)' },
  { x: 0, y: 36.858, blur: 13.981, color: 'rgba(255, 151, 238, 0.02)' },
];

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: s(5.7),
    width: s(WIDTH),
  },
  label: { top: s(0.6) },
  pressed: { opacity: 0.8, transform: [{ scale: 0.98 }] },
});
