import type { Word } from '../components/Lettering';
import type { Mood } from '../components/MoodLine';
import type { DayId } from '../components/WeekStrip';

export type SparkMeterState = {
  title: { label: string; word: Word; left: number; top: number };
  sparks: readonly DayId[];
  mood: Mood;
};

export const empty: SparkMeterState = {
  title: { label: 'Start showing up', word: 'startShowingUp', left: 78, top: 54 },
  sparks: [],
  mood: {
    label: 'Things are looking a bit dry',
    text: 'Things are looking ',
    loose: 'a bit',
    word: 'dry',
    height: 22,
    shift: 0,
  },
};

export const active: SparkMeterState = {
  title: { label: '3 days', word: 'threeDays', left: 154, top: 64 },
  sparks: ['tue', 'wed', 'fri'],
  mood: { label: 'Things are looking great!', text: 'Things are looking', word: 'great', height: 23, shift: 0.25 },
};
