import type { ReactNode } from 'react';

import { FamilyTab } from '../screens/family/tab';
import { KnowhowTab } from '../screens/knowhow/tab';
import { FirstDay, LifeShell } from '../screens/life/home';
import { MyTab } from '../screens/my/my-tab';
import { ParentsScreen } from '../screens/parents/chat';
import { TutorialOverlay } from '../screens/tutorial';

import type { Slide } from './types';

const life = () => (
  <LifeShell>
    <FirstDay />
  </LifeShell>
);

const BEHIND: (() => ReactNode)[] = [
  life,
  life,
  life,
  () => <ParentsScreen />,
  () => <KnowhowTab />,
  () => <FamilyTab />,
  () => <MyTab />,
];

const TITLES = [
  '튜토리얼 1/7 · 인사',
  '튜토리얼 2/7 · 생활 탭',
  '튜토리얼 3/7 · 엄빠 탭 눌러 보기',
  '튜토리얼 4/7 · 노하우 탭 눌러 보기',
  '튜토리얼 5/7 · 가족 탭 눌러 보기',
  '튜토리얼 6/7 · 마이 탭 눌러 보기',
  '튜토리얼 7/7 · 다 봤어요',
];

export const TUTORIAL_SLIDES: Slide[] = TITLES.map((title, i) => ({
  id: `tutorial-${i + 1}`,
  title,
  render: () => <TutorialOverlay index={i}>{BEHIND[i]()}</TutorialOverlay>,
}));
