import type { TextStyle } from 'react-native';

import { colors } from './colors';
import { s } from './scale';

export const fonts = {
  lightItalic: 'Poppins_300Light_Italic',
  regular: 'Poppins_400Regular',
  italic: 'Poppins_400Regular_Italic',
  medium: 'Poppins_500Medium',
} as const;

/**
 * `tracking` is letter spacing in percent of the size, as Figma shows it.
 * Text on one line has no line height: with less than the font's own, iOS moves it up.
 */
function text(fontFamily: string, size: number, tracking: number, color: string): TextStyle {
  return {
    fontFamily,
    fontSize: s(size),
    letterSpacing: s((size * tracking) / 100),
    color,
  };
}

export const type = {
  caption: text(fonts.italic, 10.452, -5, colors.textMuted),
  mood: text(fonts.lightItalic, 14, -5, colors.white),
  day: text(fonts.regular, 10.73, -4, colors.textFaint),
  button: text(fonts.medium, 12.986, -5, colors.white),
  selectedName: text(fonts.medium, 14.585, -3, colors.white),
  name: text(fonts.medium, 12, -3, colors.textDim),
  title: text(fonts.medium, 17.768, -5, colors.white),
  body: { ...text(fonts.regular, 11.85, -5, colors.textDim), lineHeight: s(18) },
} as const;
