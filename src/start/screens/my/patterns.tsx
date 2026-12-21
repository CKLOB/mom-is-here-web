import { Text, View } from '../../rn';
import { AppBar, Cta, EmptyState, ErrorState, Illust, Screen, Skeleton, Tag } from '../../ui';

type Routine = { id: number; name: string; observed: boolean; cycle: string; last?: string };

export const ROUTINES: Routine[] = [
  { id: 1, name: '빨래', observed: true, cycle: '3일마다', last: '12월 19일' },
  { id: 2, name: '분리수거', observed: true, cycle: '7일마다', last: '12월 16일' },
  { id: 3, name: '청소', observed: false, cycle: '7일마다' },
];

export function PatternsScreen({
  state = 'list',
}: {
  state?: 'loading' | 'error' | 'empty' | 'list';
}) {
  return (
    <Screen header={<AppBar title="짐작한 생활 패턴" />}>
      <View className="rounded-card bg-card px-5 pb-6 pt-4">
        <View className="items-center">
          <Illust name="calendar" size={96} glow />
        </View>
        <Text variant="title" className="mt-2">
          {'완료 기록으로\n생활 패턴을 짐작했어요'}
        </Text>
        <Text variant="sub" tone="text2" className="mt-2">
          기기 없이 동작해서 세탁물 양이나 재고는 볼 수 없어요. ‘관측’은 내가 완료한 기록으로 계산한
          주기이고, ‘짐작’은 아직 기록이 부족해 처음 정한 주기예요.
        </Text>
      </View>
      {state === 'loading' ? (
        <View className="pt-3">
          <Skeleton variant="list" />
        </View>
      ) : state === 'error' ? (
        <View className="pt-3">
          <ErrorState />
        </View>
      ) : state === 'empty' ? (
        <View className="pt-3">
          <EmptyState
            art="calendar"
            title="아직 짐작할 기록이 없어요"
            sub="루틴을 만들고 할 때마다 완료하면 주기를 계산해요">
            <Cta>루틴 만들기</Cta>
          </EmptyState>
        </View>
      ) : (
        <View className="gap-2.5 pt-3">
          {ROUTINES.map((r) => (
            <View key={r.id} className="rounded-card bg-card px-5 py-4">
              <View className="flex-row items-center justify-between">
                <Text variant="meta" tone="text3">
                  {r.name}
                </Text>
                {r.observed ? <Tag>기록</Tag> : <Tag tone="line">추정 · 확인해줘</Tag>}
              </View>
              <Text weight="medium" className="mt-1">
                {r.cycle}
              </Text>
              <Text variant="sub" tone="text3" className="mt-0.5">
                {r.last ? `마지막으로 ${r.last}에 했어요` : '아직 한 기록이 없어요'}
              </Text>
            </View>
          ))}
        </View>
      )}
    </Screen>
  );
}
