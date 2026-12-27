import { LinearGradient, RoundedRect } from '@shopify/react-native-skia';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { ActionButton } from '../components/ActionButton';
import { Backdrop } from '../components/Backdrop';
import { Lettering } from '../components/Lettering';
import { MoodLine } from '../components/MoodLine';
import { PeopleRow } from '../components/PeopleRow';
import { Artwork } from '../components/skia/Artwork';
import { SparkRing } from '../components/SparkRing';
import { TabBar } from '../components/TabBar';
import { WeekStrip } from '../components/WeekStrip';
import { colors } from '../theme/colors';
import { FRAME, s } from '../theme/scale';
import { type } from '../theme/type';
import { others, selected } from './people';
import { active, empty } from './sparkMeterStates';

/** The ring is filled the same in both states of the design. */
const RING_PROGRESS = 0.466;

export function SparkMeterScreen() {
  const [isActive, setIsActive] = useState(false);
  const { height } = useWindowDimensions();
  const { title, sparks, mood } = isActive ? active : empty;

  return (
    <View style={styles.screen}>
      <Backdrop />
      <ScrollView
        bounces={false}
        contentInsetAdjustmentBehavior="never"
        contentContainerStyle={{ minHeight: Math.max(height, s(FRAME.height)) }}
      >
        <View style={styles.header}>
          <View accessible accessibilityRole="header" accessibilityLabel={title.label} style={{ marginTop: s(title.top) }}>
            <Lettering word={title.word} />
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
          <View style={styles.tabBar}>
            <TabBar selected="Spark" />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const SHEET = { width: 388, height: 337, radius: 48 };
const SHEET_VISIBLE = 215;

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },

  header: { height: s(139), alignItems: 'center' },
  caption: { position: 'absolute', bottom: 0 },

  // Everything below sits 0.5 pt left of the middle in the design.
  meter: { marginTop: s(29), marginLeft: s(-0.93), alignItems: 'center', gap: s(32) },
  actions: { flexDirection: 'row', alignItems: 'flex-start', gap: s(6) },

  sheet: { height: s(SHEET_VISIBLE), marginTop: 'auto', paddingTop: s(24), overflow: 'hidden' },
  tabBar: { position: 'absolute', left: s(44), top: s(141) },
});
