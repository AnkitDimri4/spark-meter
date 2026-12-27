import { Image } from 'expo-image';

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

export function Lettering({ word }: { word: Word }) {
  const { source, width, height } = words[word];

  return <Image source={source} style={{ width: s(width), height: s(height) }} contentFit="fill" />;
}
