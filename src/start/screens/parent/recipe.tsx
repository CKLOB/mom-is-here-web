import { Text, View } from '../../rn';
import { AppBar, BottomCTA, Cta, Field, MiniBtn, Screen, TextArea } from '../../ui';

type Draft = {
  title: string;
  minutes: string;
  ings: { name: string; qty: string }[];
  steps: string;
  memo: string;
};

const EMPTY: Draft = { title: '', minutes: '20', ings: [{ name: '', qty: '' }], steps: '', memo: '' };

export const FILLED: Draft = {
  title: '엄마 된장찌개',
  minutes: '30',
  ings: [
    { name: '두부', qty: '반 모' },
    { name: '감자', qty: '1개' },
    { name: '된장', qty: '2숟가락' },
  ],
  steps: '멸치 육수를 먼저 내\n된장 풀고 감자 넣어 10분\n두부 넣고 5분 더',
  memo: '불은 약하게. 급하면 다 탄다',
};

export function ParentRecipe({ draft = EMPTY, scroll = 0 }: { draft?: Draft; scroll?: number }) {
  const { title, minutes, ings, steps, memo } = draft;
  const valid = title.trim() && ings.some((i) => i.name.trim()) && steps.trim();
  return (
    <Screen
      header={<AppBar title="레시피 남기기" />}
      footer={
        <BottomCTA>
          <Cta disabled={!valid}>자녀에게 레시피 보내기</Cta>
        </BottomCTA>
      }>
      <View className="gap-3" style={{ marginTop: -scroll }}>
        <View className="rounded-card bg-card p-5">
          <View className="flex-row gap-2">
            <View className="min-w-0 flex-1">
              <Field label="요리 이름" value={title} placeholder="예: 아빠 된장찌개" />
            </View>
            <View className="w-24">
              <Field label="시간 (분)" value={minutes} />
            </View>
          </View>
        </View>
        <View className="rounded-card bg-card p-5">
          <Text variant="meta" tone="text3">
            재료
          </Text>
          <View className="mt-2 gap-2">
            {ings.map((g, i) => (
              <View key={i} className="flex-row gap-2">
                <View className="min-w-0 flex-1">
                  <Field value={g.name} placeholder="두부" />
                </View>
                <View className="w-28 shrink-0">
                  <Field value={g.qty} placeholder="반 모" />
                </View>
              </View>
            ))}
          </View>
          <View className="mt-3 flex-row">
            <MiniBtn icon="plus">재료 추가</MiniBtn>
          </View>
        </View>
        <View className="rounded-card bg-card p-5">
          <Text variant="meta" tone="text3" className="mb-2">
            만드는 법 · 한 줄에 한 단계
          </Text>
          <TextArea value={steps} placeholder={'멸치 육수를 먼저 내\n된장 풀고 감자 넣어 10분'} />
          <Text variant="meta" tone="text3" className="mb-2 mt-4">
            자녀에게 한마디 (선택)
          </Text>
          <TextArea value={memo} placeholder="불은 약하게. 급하면 다 탄다" />
        </View>
        <Text variant="meta" tone="text3" className="px-1">
          자녀에게만 보여요. 다른 사람에게 공개되지 않아요.
        </Text>
      </View>
    </Screen>
  );
}
