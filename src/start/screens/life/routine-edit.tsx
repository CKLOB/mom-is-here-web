import { Text, View } from '../../rn';
import { AppBar, BottomCTA, Cta, Field, Note, Pill, Toggle } from '../../ui';
import { PageScreen } from './common';
import { cycleLabel, type RoutineCategory } from './data';

const CATEGORIES: readonly (readonly [RoutineCategory, string])[] = [
  ['LAUNDRY', '빨래'],
  ['CLEANING', '청소'],
  ['RECYCLING', '분리수거'],
  ['OTHER', '기타'],
];

const CYCLE_DAYS = [1, 3, 7, 14, 30] as const;

const LAST = [
  ['0', '오늘'],
  ['1', '어제'],
  ['3', '3일 전'],
  ['7', '일주일 전'],
  ['?', '기억 안 나요'],
] as const;

export function RoutineEditScreen({
  name = '',
  area = 'OTHER',
  cycle = 7,
  last = '0',
  remind = true,
  chat,
}: {
  name?: string;
  area?: RoutineCategory;
  cycle?: number;
  last?: string;
  remind?: boolean;
  chat?: { hint?: string };
}) {
  return (
    <PageScreen
      header={<AppBar title="루틴 추가" />}
      footer={
        <BottomCTA>
          <Cta disabled={!name.trim()}>루틴 만들기</Cta>
        </BottomCTA>
      }>
      <View className="gap-3">
        {!!chat && (
          <Note>
            {chat.hint
              ? `AI가 제안한 할 일이에요 · ${chat.hint}. 분야와 주기를 확인하고 만들어 주세요.`
              : 'AI가 제안한 할 일이에요. 분야와 주기를 확인하고 만들어 주세요.'}
          </Note>
        )}
        <View className="rounded-card bg-card p-5">
          <Field
            label="무엇을 할까요?"
            value={name}
            placeholder="예: 빨래, 화장실 청소, 화분 물 주기"
          />
          <Text variant="meta" tone="text3" className="mt-5">
            분야
          </Text>
          <View className="mt-2 flex-row flex-wrap gap-2">
            {CATEGORIES.map(([k, l]) => (
              <Pill key={k} size="md" on={area === k}>
                {l}
              </Pill>
            ))}
          </View>
        </View>
        <View className="rounded-card bg-card p-5">
          <Text variant="meta" tone="text3">
            얼마나 자주?
          </Text>
          <View className="mt-2 flex-row flex-wrap gap-2">
            {CYCLE_DAYS.map((d) => (
              <Pill key={d} size="md" on={cycle === d}>
                {cycleLabel(d)}
              </Pill>
            ))}
          </View>
          <Text variant="meta" tone="text3" className="mt-5">
            마지막으로 한 날
          </Text>
          <View className="mt-2 flex-row flex-wrap gap-2">
            {LAST.map(([k, l]) => (
              <Pill key={k} size="md" on={last === k}>
                {l}
              </Pill>
            ))}
          </View>
          {last === '?' && (
            <Note className="mt-3">
              괜찮아요. 일단 짐작으로 잡아두고 ‘추정’으로 표시할게요. 한 번 완료하면 기록으로
              바뀌어요.
            </Note>
          )}
        </View>
        <View className="flex-row items-center gap-3 rounded-card bg-card px-5 py-4">
          <View className="flex-1">
            <Text weight="medium">차례가 되면 알려주기</Text>
            <Text variant="sub" tone="text2" className="mt-0.5">
              잔소리 · 알림 설정의 강도와 조용한 시간을 따라요
            </Text>
          </View>
          <Toggle on={remind} />
        </View>
      </View>
    </PageScreen>
  );
}
