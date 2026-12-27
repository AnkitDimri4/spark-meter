import type { TextStyle } from 'react-native';

import { colors } from './colors';
import { s } from './scale';

export const fonts = {
  lightItalic: 'Poppins_300Light_Italic',
  regular: 'Poppins_400Regular',
  italic: 'Poppins_400Regular_Italic',
  medium: 'Poppins_500Medium',
} as const;

/** `tracking` is letter spacing in percent of the size, as Figma shows it. */
function text(fontFamily: string, size: number, tracking: number, lineHeight: number, color: string): TextStyle {
  return {
    fontFamily,
    fontSize: s(size),
    letterSpacing: s((size * tracking) / 100),
    lineHeight: s(lineHeight),
    color,
  };
}

export const type = {
  caption: text(fonts.italic, 10.452, -5, 16, colors.textMuted),
  mood: text(fonts.lightItalic, 14, -5, 21, colors.white),
  day: text(fonts.regular, 10.73, -4, 11.374, colors.textFaint),
  button: text(fonts.medium, 12.986, -5, 15.583, colors.white),
  selectedName: text(fonts.medium, 14.585, -3, 16.472, colors.white),
  name: text(fonts.medium, 12, -3, 18, colors.textDim),
} as const;
