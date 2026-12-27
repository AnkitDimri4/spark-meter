/** Values the design uses for more than one thing. */
const purple = '#8535FF';
const white70 = 'rgba(255, 255, 255, 0.7)';
const black30 = 'rgba(0, 0, 0, 0.3)';

export const colors = {
  background: '#160038',
  white: '#FFFFFF',
  black: '#000000',
  textMuted: white70,
  textDim: 'rgba(255, 255, 255, 0.6)',
  textFaint: 'rgba(255, 255, 255, 0.4)',

  frost: black30,
  dayOutline: 'rgba(255, 255, 255, 0.2)',
  sparkFill: '#5800DD',
  sparkOutline: white70,

  buttonEdge: '#DFC9FF',
  buttonGlow: purple,

  sheetTop: purple,
  sheetMiddle: '#8133F7',
  sheetBottom: '#502099',
  dash: '#F9EFE0',
  photoEmpty: '#C1C1C1',
  photoDim: 'rgba(0, 0, 0, 0.5)',
  photoShadow: 'rgba(0, 0, 0, 0.2)',
  tabActive: '#EADDFF',
  tabShadow: black30,

  tickEdge: '#265C00',
  tickRing: '#69FF00',
  tickGlow: '#CDFFAA',
} as const;
