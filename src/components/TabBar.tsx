import { LinearGradient, RoundedRect } from '@shopify/react-native-skia';
import { Image } from 'expo-image';
import { Pressable, StyleSheet, View } from 'react-native';

import { colors } from '../theme/colors';
import { s } from '../theme/scale';
import { Artwork } from './skia/Artwork';
import { GlassEdge } from './skia/GlassEdge';
import { DropShadows } from './skia/shapes';

const BAR = { width: 300, height: 61, radius: 30.5 };

/** Each tab is as wide as the selected one, and `x` is where it starts. */
const tabs = [
  { name: 'Home', icon: require('../../assets/icons/home.svg'), x: 24.26, width: 28.52, height: 28.52, iconTop: 7.5 },
  { name: 'Messages', icon: require('../../assets/icons/messages.svg'), x: 110.1, width: 27.33, height: 27.33, iconTop: 8.75 },
  { name: 'Spark', icon: require('../../assets/icons/spark.svg'), x: 192, width: 19.28, height: 29.34, iconTop: 7 },
] as const;

/** 15% grey in the design. It's stronger at the top as the glass there also blurs, and so evens out, the sheet behind. */
const glass = {
  positions: [0, 0.2, 0.7, 1],
  colors: ['rgba(38, 38, 38, 0.24)', 'rgba(38, 38, 38, 0.17)', 'rgba(38, 38, 38, 0.14)', 'rgba(38, 38, 38, 0.07)'],
};

type TabName = (typeof tabs)[number]['name'];

export function TabBar({ selected }: { selected: TabName }) {
  return (
    <View accessibilityRole="tablist" style={styles.bar}>
      <Artwork {...BAR} bleed={8}>
        <DropShadows box={BAR} shadows={[{ x: 0, y: 3, blur: 4, color: 'rgba(0, 0, 0, 0.3)' }]} />
        <RoundedRect x={0} y={0} width={BAR.width} height={BAR.height} r={BAR.radius}>
          <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 0, y: BAR.height }} {...glass} />
        </RoundedRect>
        <GlassEdge box={BAR} strength={0.8} />
      </Artwork>
      {tabs.map(({ name, icon, x, width, height, iconTop }) => (
        <Pressable
          key={name}
          accessibilityRole="tab"
          accessibilityLabel={name}
          accessibilityState={{ selected: name === selected }}
          style={[styles.tab, { left: s(x) }, name === selected && styles.tabSelected]}
        >
          <Image source={icon} style={{ marginTop: s(iconTop), width: s(width), height: s(height) }} />
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { width: s(BAR.width), height: s(BAR.height) },
  tab: { position: 'absolute', top: s(10), width: s(88), height: s(44), borderRadius: s(22), alignItems: 'center' },
  tabSelected: { backgroundColor: colors.tabActive },
});
