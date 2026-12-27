import { Circle, Path } from '@shopify/react-native-skia';
import { StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme/colors';
import { s } from '../theme/scale';
import { type } from '../theme/type';
import { Hearts } from './Hearts';
import { Lettering, type Word } from './Lettering';
import { Artwork } from './skia/Artwork';

type Props = {
  label: string;
  title: string;
  /** The last word of the title, in Retro Vintage. */
  brand: Word;
  body: string;
};

/** What you reach by scrolling past the people. */
export function ExploreMore({ label, title, brand, body }: Props) {
  return (
    <View>
      <Hearts />
      <View style={styles.content}>
        <Tick />
        <View accessible accessibilityRole="header" accessibilityLabel={label} style={styles.title}>
          <Text allowFontScaling={false} style={[type.title, styles.titleText]}>
            {title}
          </Text>
          <View style={styles.brand}>
            <Lettering word={brand} />
          </View>
        </View>
        <Text allowFontScaling={false} style={[type.body, styles.body]}>
          {body}
        </Text>
      </View>
    </View>
  );
}

const TICK = { width: 51.329, height: 51.329 };
const rings = [
  { radius: 25.664, color: colors.tickEdge },
  { radius: 21.446, color: colors.tickRing },
  { radius: 17.93, color: colors.tickGlow },
  { radius: 13.711, color: colors.white },
];

function Tick() {
  return (
    <View style={styles.tick}>
      <Artwork {...TICK} bleed={1}>
        {rings.map(({ radius, color }) => (
          <Circle key={color} cx={TICK.width / 2} cy={TICK.height / 2} r={radius} color={color} />
        ))}
        <Path
          path="M 19.78 26.02 L 23.95 30.19 L 33.05 21.1"
          style="stroke"
          strokeWidth={2.109}
          strokeCap="round"
          strokeJoin="round"
          color={colors.black}
        />
      </Artwork>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { width: s(272.44), marginLeft: s(58.24), alignItems: 'center', gap: s(3.948) },
  tick: { width: s(TICK.width), height: s(TICK.height) },
  title: { width: '100%', height: s(27) },
  titleText: { position: 'absolute', left: s(39.5), top: s(1.45) },
  brand: { position: 'absolute', left: s(167.6), top: s(5) },
  body: { textAlign: 'center', transform: [{ translateX: s(-0.3) }] },
});
