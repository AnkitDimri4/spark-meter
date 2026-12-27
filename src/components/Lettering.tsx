import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

import { s } from '../theme/scale';

/**
 * The words set in Retro Vintage. The font file isn't in the design, so these are its letter shapes,
 * exported from Figma at the size of their text box. With the font, each one becomes a <Text>.
 */
const words = {
  threeDays: { source: require('../../assets/lettering/three-days.svg'), width: 80, height: 45 },
  startShowingUp: { source: require('../../assets/lettering/start-showing-up.svg'), width: 231, height: 69 },
  great: { source: require('../../assets/lettering/great.svg'), width: 48, height: 23 },
  sparkeefy: { source: require('../../assets/lettering/sparkeefy.svg'), width: 65, height: 20 },
  dry: { source: require('../../assets/lettering/dry.svg'), width: 28.5, height: 22 },
} as const;

export type Word = keyof typeof words;

type Props = {
  word: Word;
  /** Every word this one can change to. They stay loaded, so a change never shows a stretched or missing word. */
  options?: readonly Word[];
};

export function Lettering({ word, options = [word] }: Props) {
  return (
    <View style={sizeOf(word)}>
      {options.map((option) => (
        <Image
          key={option}
          source={words[option].source}
          style={[styles.word, sizeOf(option), option !== word && styles.hidden]}
          contentFit="fill"
        />
      ))}
    </View>
  );
}

const sizeOf = (word: Word) => ({ width: s(words[word].width), height: s(words[word].height) });

const styles = StyleSheet.create({
  word: { position: 'absolute' },
  hidden: { opacity: 0 },
});
