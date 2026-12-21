import { FAMILY_SLIDES } from './family';
import { KNOWHOW_SLIDES } from './knowhow';
import { LIFE_SLIDES } from './life';
import { MY_SLIDES } from './my';
import { PARENT_SLIDES } from './parent';
import { PARENTS_SLIDES } from './parents';
import { START_SLIDES } from './start';
import { TUTORIAL_SLIDES } from './tutorial';
import type { Slide } from './types';

export type { Slide };

export const SLIDES: Slide[] = [
  ...START_SLIDES,
  ...TUTORIAL_SLIDES,
  ...LIFE_SLIDES,
  ...PARENTS_SLIDES,
  ...KNOWHOW_SLIDES,
  ...FAMILY_SLIDES,
  ...MY_SLIDES,
  ...PARENT_SLIDES,
];
