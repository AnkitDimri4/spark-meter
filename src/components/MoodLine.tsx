import { StyleSheet, Text, View } from 'react-native';

import { s } from '../theme/scale';
import { type } from '../theme/type';
import { Lettering, type Word } from './Lettering';

export type Mood = {
  label: string;
  /** Starts tight, like the design. `loose` is the part set without letter spacing. */
  text: string;
  loose?: string;
  word: Word;
  height: number;
};

export function MoodLine({ label, text, loose, word, height }: Mood) {
  return (
    <View accessible accessibilityLabel={label} style={[styles.line, { height: s(height) }]}>
      <Text allowFontScaling={false} style={[type.mood, styles.text]}>
        {text}
        {loose ? <Text style={styles.loose}>{loose}</Text> : null}
      </Text>
      <Lettering word={word} />
    </View>
  );
}

const styles = StyleSheet.create({
  line: { flexDirection: 'row', alignItems: 'flex-end', gap: s(2.43), paddingLeft: s(0.5) },
  text: { transform: [{ translateY: s(-1) }] },
  loose: { letterSpacing: 0 },
});
