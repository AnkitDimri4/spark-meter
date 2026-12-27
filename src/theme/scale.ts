import { Dimensions } from 'react-native';

/** The Figma frame. An iPhone 15 or 16 has the same shape and is 1.3% larger. */
export const FRAME = { width: 387.926, height: 841 } as const;

const unit = Dimensions.get('window').width / FRAME.width;

/** Turns a length from Figma into points on this screen. The app is portrait only, so it never changes. */
export const s = (figma: number) => figma * unit;
