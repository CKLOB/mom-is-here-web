import type { ReactNode } from 'react';

import mascotImg from '../assets/images/mom-mascot.png';
import { Img, Text, tokenColor, View } from '../rn';
import { Cta, type TabName } from '../ui';

type Step = { title: string; body: string; tab?: TabName; tap?: boolean };

export const TUTORIAL_STEPS: Step[] = [
  {
    title: '안녕, 나는 엄마야',
    body: '처음이니까 내가 앱을 구경시켜 줄게. 금방 끝나고, 언제든 건너뛸 수 있어.',
  },
  {
    title: '생활',
    body: '오늘 할 일이랑 일정, 날씨를 여기서 챙겨 줄게. 깜빡하기 쉬운 건 내가 먼저 말해 줄게.',
    tab: 'index',
  },
  {
    title: '엄빠',
    body: '궁금한 건 여기서 물어봐. 글로도 말로도 되고, 전화도 걸 수 있어. 한번 눌러 볼래?',
    tab: 'parents',
    tap: true,
  },
  {
    title: '노하우',
    body: '요리, 세탁, 청소 팁이랑 우리 집 레시피가 여기 모여 있어. 눌러 볼래?',
    tab: 'knowhow',
    tap: true,
  },
  {
    title: '가족',
    body: '부모님이나 형제를 초대하면 소식과 답장을 주고받을 수 있어. 눌러 볼래?',
    tab: 'family',
    tap: true,
  },
  {
    title: '마이',
    body: '말투, 알림, 계정은 여기서 바꿔. 눌러 볼래?',
    tab: 'my',
    tap: true,
  },
  {
    title: '다 봤어!',
    body: '이제 편하게 써 봐. 이 설명은 마이 > 설정에서 다시 볼 수 있어.',
  },
];

const TAB_INDEX: Record<TabName, number> = { index: 0, parents: 1, knowhow: 2, family: 3, my: 4 };
const PAD = 6;
const TAIL = 14;
const BAR = 64;
const BAR_PAD = 6;

export function TutorialOverlay({ index, children }: { index: number; children: ReactNode }) {
  const step = TUTORIAL_STEPS[index];
  const last = index === TUTORIAL_STEPS.length - 1;
  const scrim = tokenColor('scrim');
  const i = step.tab ? TAB_INDEX[step.tab] : -1;
  const holeTop = BAR + PAD;
  const cardBottom = holeTop + TAIL;

  const card = (
    <View className="rounded-card bg-card px-5 pb-5 pt-5">
      <View className="flex-row items-center gap-3">
        <View className="size-12 items-center justify-center overflow-hidden rounded-chip bg-accent-soft">
          <Img src={mascotImg} style={{ width: 44, height: 44 }} />
        </View>
        <View className="min-w-0 flex-1">
          <Text variant="head">{step.title}</Text>
          <Text variant="meta" tone="text3">
            {index + 1} / {TUTORIAL_STEPS.length}
          </Text>
        </View>
        {!last && (
          <View className="h-9 justify-center px-2">
            <Text variant="sub" tone="text3">
              건너뛰기
            </Text>
          </View>
        )}
      </View>
      <Text className="mt-3">{step.body}</Text>
      {!step.tap && (
        <Cta className="mt-4">{last ? '시작할게요' : index === 0 ? '좋아요' : '다음'}</Cta>
      )}
    </View>
  );

  return (
    <View className="h-full">
      {children}
      <View className="absolute inset-0 overflow-hidden">
        {i >= 0 ? (
          <>
            <View
              className="absolute"
              style={{
                left: `calc(${i * 20}% - ${PAD}px)`,
                width: `calc(20% + ${PAD * 2}px)`,
                bottom: BAR_PAD - PAD,
                height: BAR - BAR_PAD + PAD * 2,
                boxShadow: `0 0 0 2000px ${scrim}`,
              }}
            />
            <View className="absolute inset-x-0 px-4" style={{ bottom: cardBottom }}>
              {card}
            </View>
            <View
              className="absolute size-3.5 rotate-45 bg-card"
              style={{
                bottom: cardBottom - TAIL / 2 + 1,
                left: `calc(${(i + 0.5) * 20}% - ${TAIL / 2}px)`,
              }}
            />
          </>
        ) : (
          <View
            className="absolute inset-0 justify-center px-4"
            style={{ backgroundColor: scrim }}>
            {card}
          </View>
        )}
      </View>
    </View>
  );
}
