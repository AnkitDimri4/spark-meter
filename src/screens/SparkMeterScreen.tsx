import { LinearGradient, RoundedRect } from '@shopify/react-native-skia';
import { type ReactNode, useState } from 'react';
import { Animated, StyleSheet, Text, useAnimatedValue, View } from 'react-native';

import { ActionButton } from '../components/ActionButton';
import { Backdrop, StatusBarBackdrop } from '../components/Backdrop';
import { ExploreMore } from '../components/ExploreMore';
import { Lettering } from '../components/Lettering';
import { MoodLine } from '../components/MoodLine';
import { PeopleRow } from '../components/PeopleRow';
import { Artwork } from '../components/skia/Artwork';
import { SparkRing } from '../components/SparkRing';
import { TabBar } from '../components/TabBar';
import { WeekStrip } from '../components/WeekStrip';
import { colors } from '../theme/colors';
import { s } from '../theme/scale';
import { type } from '../theme/type';
import { exploreMore } from './exploreMore';
import { others, selected } from './people';
import { active, empty } from './sparkMeterStates';

/** The ring is filled the same in both states of the design. */
const RING_PROGRESS = 0.466;

export function SparkMeterScreen() {
  const [isActive, setIsActive] = useState(false);
  const { title, sparks, mood } = isActive ? active : empty;
  const scrollY = useAnimatedValue(0);

  return (
    <View style={styles.screen}>
      <Page scrollY={scrollY}>
        <Backdrop />
        <View style={styles.header}>
          <View
            accessible
            accessibilityRole="header"
            accessibilityLabel={title.label}
            style={[styles.title, { left: s(title.left), top: s(title.top) }]}
          >
            <Lettering word={title.word} options={[empty.title.word, active.title.word]} />
          </View>
          <Text allowFontScaling={false} style={[type.caption, styles.caption]}>
            This Week
          </Text>
        </View>

        <View style={styles.meter}>
          <WeekStrip sparks={sparks} />
          <MoodLine {...mood} />
          <SparkRing progress={RING_PROGRESS} onPress={() => setIsActive((current) => !current)} />
          <View style={styles.actions}>
            <ActionButton variant="message" label="A thoughtful text" />
            <ActionButton variant="plan" label="Plan Something" />
          </View>
        </View>

        <View style={styles.sheet}>
          <Artwork {...SHEET}>
            <RoundedRect x={0} y={0} width={SHEET.width} height={SHEET.height} r={SHEET.radius}>
              <LinearGradient
                start={{ x: 0, y: 0 }}
                end={{ x: 0, y: SHEET.height }}
                positions={[0, 0.41729, 0.66711]}
                colors={[colors.sheetTop, colors.sheetMiddle, colors.sheetBottom]}
              />
            </RoundedRect>
          </Artwork>
          <PeopleRow selected={selected} others={others} />
        </View>

        <ExploreMore {...exploreMore} />
      </Page>

      <StatusBarBackdrop scrollY={scrollY} />
      <View style={styles.tabBar}>
        <TabBar selected="Spark" />
      </View>
    </View>
  );
}

/**
 * The part that scrolls. iOS blurs whatever passes under the status bar, which the design doesn't, and
 * React Native only turns that off for a scroll view that is upside down. So it's flipped twice: once
 * itself, and once by its parent to put it back.
 */
function Page({ scrollY, children }: { scrollY: Animated.Value; children: ReactNode }) {
  return (
    <View style={[styles.fill, styles.flipped]}>
      <Animated.ScrollView
        style={styles.flipped}
        contentContainerStyle={styles.page}
        bounces={false}
        showsVerticalScrollIndicator={false}
        contentInsetAdjustmentBehavior="never"
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], { useNativeDriver: true })}
      >
        {children}
      </Animated.ScrollView>
    </View>
  );
}

/** Where the page ends in Figma's preview. */
const PAGE_HEIGHT = 1376.55;
const SHEET = { width: 388, height: 337, radius: 48 };

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  fill: { flex: 1 },
  flipped: { transform: [{ scaleY: -1 }] },
  page: { height: s(PAGE_HEIGHT) },

  header: { height: s(139), alignItems: 'center' },
  title: { position: 'absolute' },
  caption: { position: 'absolute', bottom: s(0.2) },

  // Everything in the meter sits 0.5 pt left of the middle in the design.
  meter: { height: s(458), marginTop: s(29), marginLeft: s(-0.93), alignItems: 'center', gap: s(32) },
  actions: { flexDirection: 'row', alignItems: 'flex-start', gap: s(6) },

  sheet: { height: s(SHEET.height), marginBottom: s(31.98), paddingTop: s(24) },
  tabBar: { position: 'absolute', left: s(44), bottom: s(13) },
});
