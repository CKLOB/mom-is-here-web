import type { ReactNode } from 'react';

import { regions, styles, type StyleId } from '../data';
import { cn, Text, View } from '../rn';
import {
  Avatar,
  BackHeader,
  BottomCTA,
  Cta,
  Field,
  Icon,
  Illust,
  Logo,
  NumberStepper,
  Pill,
  Screen,
  SocialButton,
  StepBar,
  StepCard,
  type IllustName,
} from '../ui';

const AREAS = ['집안일', '요리', '장보기', '일정', '세탁', '청소', '돈 관리', '건강'];
const AREA_ROWS = [AREAS.slice(0, 4), AREAS.slice(4)];
const DAYS = ['월', '화', '수', '목', '금', '토', '일'];

const INTRO: [string, string][] = [
  ['오늘 할 일을 먼저 알려줘요', '일정 · 날씨 · 집안일 기록을 보고'],
  ['모르는 건 바로 물어봐요', '요리 · 세탁 · 청소 생활 질문'],
  ['가족 노하우는 원할 때만', '부모 등록 없이도 모든 기능을 써요'],
];

const STEP: { art: IllustName; title: string; sub: string }[] = [
  {
    art: 'house',
    title: '어떻게 불러드릴까요?',
    sub: '가족에게 보이는 이름이에요. 날씨를 볼 지역도 골라 주세요',
  },
  { art: 'list', title: '어떤 도움이 필요해요?', sub: '고른 것부터 먼저 챙길게요' },
  { art: 'bubble', title: '어떤 말투가 편해요?', sub: '비난하거나 창피 주는 말은 쓰지 않아요' },
  {
    art: 'calendar',
    title: '생활 루틴을 알려줘요',
    sub: '대충 맞아도 괜찮아요. 기록 보면서 맞춰갈게요',
  },
  { art: 'heart', title: '가까운 사람을 초대할까요?', sub: '선택이에요. 안 해도 모든 기능을 써요' },
];

export function LoginScreen() {
  return (
    <Screen
      scroll={false}
      contentClassName="pt-6"
      footer={
        <BottomCTA>
          <View className="gap-2">
            <SocialButton provider="kakao" />
            <SocialButton provider="google" />
            <SocialButton provider="apple" />
          </View>
        </BottomCTA>
      }>
      <View className="px-1">
        <Logo />
      </View>
      <Text variant="display" weight="extrabold" className="mt-3 px-1">
        {'혼자 살아도,\n다 혼자 할 필요는 없어'}
      </Text>
      <View className="mx-1 mt-6 rounded-card bg-card px-5 pb-3 pt-2">
        <View className="items-center">
          <Illust name="house" size={104} glow />
        </View>
        {INTRO.map(([t, d], i) => (
          <View key={t} className={cn('py-3.5', i > 0 && 'border-t border-divider')}>
            <Text weight="medium">{t}</Text>
            <Text variant="sub" tone="text3">
              {d}
            </Text>
          </View>
        ))}
      </View>
    </Screen>
  );
}

export type OnboardingDraft = {
  name: string;
  region: string;
  areas: string[];
  style: StyleId;
  laundry: number;
  trash: string[];
};

export const DRAFT: OnboardingDraft = {
  name: '',
  region: '서울',
  areas: ['집안일', '요리', '일정'],
  style: 'gentle',
  laundry: 7,
  trash: ['화', '금'],
};

export function OnboardingStep({
  step,
  draft = DRAFT,
  overlay,
}: {
  step: 1 | 2 | 3 | 4 | 5;
  draft?: OnboardingDraft;
  overlay?: ReactNode;
}) {
  const cur = STEP[step - 1];
  const { name, region, areas, style, laundry, trash } = draft;
  return (
    <Screen
      overlay={overlay}
      header={
        <BackHeader>
          <View className="mr-5 flex-1 flex-row gap-1">
            {[1, 2, 3, 4, 5].map((i) => (
              <StepBar key={i} on={i <= step} />
            ))}
          </View>
        </BackHeader>
      }
      footer={
        <BottomCTA>
          {step < 5 ? (
            <Cta disabled={(step === 1 && !name.trim()) || (step === 2 && !areas.length)}>
              다음
            </Cta>
          ) : (
            <View className="gap-2">
              <Cta>시작하기</Cta>
              <Cta tone="fill">나중에 할게요</Cta>
            </View>
          )}
        </BottomCTA>
      }>
      <StepCard art={cur.art} title={cur.title} sub={cur.sub}>
        {step === 1 && (
          <View>
            <Field label="이름" value={name} placeholder="이름" />
            <Text variant="meta" tone="text3" className="mb-2 mt-5">
              날씨 볼 지역
            </Text>
            <View className="flex-row flex-wrap gap-2">
              {regions.map((d) => (
                <Pill key={d} size="md" on={region === d}>
                  {d}
                </Pill>
              ))}
            </View>
          </View>
        )}

        {step === 2 && (
          <View className="gap-2">
            {AREA_ROWS.map((row) => (
              <View key={row[0]} className="flex-row gap-2">
                {row.map((a) => (
                  <Pill key={a} size="md" fill on={areas.includes(a)}>
                    {a}
                  </Pill>
                ))}
              </View>
            ))}
          </View>
        )}

        {step === 3 && (
          <View className="gap-2.5">
            {styles.map((st) => {
              const on = style === st.id;
              return (
                <View
                  key={st.id}
                  className={cn('w-full rounded-inset px-4 py-3.5', on ? 'bg-fill' : 'bg-inset')}>
                  <View className="flex-row items-center gap-3">
                    <View className="flex-1">
                      <Text weight="semibold">{st.name}</Text>
                      <Text variant="sub" tone="text3" className="mt-0.5">
                        {st.desc}
                      </Text>
                    </View>
                    <View
                      className={cn(
                        'size-6 items-center justify-center rounded-chip',
                        on ? 'bg-accent' : 'border-2 border-control',
                      )}>
                      {on && <Icon name="checkThick" size={16} className="text-on-accent" />}
                    </View>
                  </View>
                  {on && (
                    <View className="mt-3 flex-row items-start gap-2 rounded-card bg-card px-3 py-2.5">
                      <Avatar name="엄빠" ai size={24} />
                      <Text variant="sub" tone="text2" className="flex-1">
                        {st.sample}
                      </Text>
                    </View>
                  )}
                </View>
              );
            })}
          </View>
        )}

        {step === 4 && (
          <View className="gap-5">
            <View>
              <Text variant="meta" tone="text3">
                빨래는 며칠에 한 번?
              </Text>
              <View className="mt-2">
                <NumberStepper value={laundry} min={1} max={30} unit="일" caption="에 한 번" />
              </View>
            </View>
            <View>
              <Text variant="meta" tone="text3">
                분리수거 배출 요일
              </Text>
              <View className="mt-2 flex-row gap-1.5">
                {DAYS.map((d) => (
                  <Cell key={d} on={trash.includes(d)}>
                    {d}
                  </Cell>
                ))}
              </View>
            </View>
          </View>
        )}

        {step === 5 && (
          <View className="gap-2">
            {['부모님', '형제자매', '친구'].map((t) => (
              <View
                key={t}
                className="flex-row items-center justify-between rounded-inset bg-inset px-4 py-3">
                <Text weight="medium">{t}</Text>
                <View className="h-9 items-center justify-center rounded-chip bg-accent-soft px-4">
                  <Text variant="sub" weight="medium" tone="accentInk">
                    초대
                  </Text>
                </View>
              </View>
            ))}
          </View>
        )}
      </StepCard>
    </Screen>
  );
}

function Cell({ on, children }: { on: boolean; children: string }) {
  return (
    <View
      className={cn(
        'h-11 flex-1 items-center justify-center rounded-inset',
        on ? 'bg-toast' : 'bg-fill',
      )}>
      <Text variant="sub" weight="medium" tone={on ? 'onAccent' : 'text2'}>
        {children}
      </Text>
    </View>
  );
}
