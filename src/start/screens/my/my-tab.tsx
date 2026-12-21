import { regions, styles, type StyleId } from '../../data';
import { Text, View } from '../../rn';
import {
  Avatar,
  Chips,
  Cta,
  Field,
  Icon,
  LinkRow,
  ListCard,
  Pill,
  Screen,
  SectionTitle,
  Sheet,
  TabBar,
  Toast,
  Toggle,
} from '../../ui';

export const MY_NAME = '지민';

export type MyTabProps = {
  style?: StyleId;
  loading?: boolean;
  notifOff?: boolean;
  checkIn?: boolean;
  calendar?: boolean;
  personaCount?: number;
  region?: string;
  sheet?: 'name' | 'region';
  nameValue?: string;
  regionQuery?: string;
  regionPick?: string;
  toast?: string;
};

function NameSheet({ value }: { value: string }) {
  const trimmed = value.trim();
  return (
    <Sheet>
      <Text variant="head">가족에게 보이는 이름</Text>
      <Text variant="sub" tone="text2" className="mt-1">
        연결된 가족의 질문, 소식, 답장에 이 이름으로 보여요.
      </Text>
      <View className="mt-4">
        <Field value={value} placeholder="예: 민지" />
      </View>
      <Cta className="mt-6" disabled={!trimmed || trimmed === MY_NAME}>
        저장
      </Cta>
    </Sheet>
  );
}

function RegionSheet({ q, pick }: { q: string; pick: string }) {
  const list = regions.filter((d) => d.includes(q.trim()));
  return (
    <Sheet>
      <Text variant="head">날씨 볼 지역</Text>
      <Text variant="sub" tone="text2" className="mt-1">
        위치 권한 없이 고른 지역의 날씨로 챙겨요.
      </Text>
      <View className="mt-4">
        <Field value={q} placeholder="시 · 도 이름으로 찾기" />
      </View>
      <View className="mt-3 flex-row flex-wrap gap-2">
        {list.map((d) => (
          <Pill key={d} size="md" on={pick === d}>
            {d}
          </Pill>
        ))}
        {list.length === 0 && (
          <Text variant="sub" tone="text3" className="py-2">
            찾는 지역이 없어요
          </Text>
        )}
      </View>
      <Cta className="mt-6">저장</Cta>
    </Sheet>
  );
}

export function MyTab({
  style = 'gentle',
  loading,
  notifOff,
  checkIn,
  calendar = true,
  personaCount = 2,
  region = '서울',
  sheet,
  nameValue = MY_NAME,
  regionQuery = '',
  regionPick,
  toast,
}: MyTabProps) {
  const myName = loading ? '내 계정' : MY_NAME;
  const nagSub = loading ? '잔소리 강도 · 조용한 시간' : notifOff ? '꺼져 있어요' : '하루 최대 2회';
  return (
    <View className="relative h-full">
      <Screen
        header={
          <View className="h-14 justify-center px-5">
            <Text variant="title">마이</Text>
          </View>
        }>
        <View className="flex-row items-center gap-4 rounded-card bg-card p-5">
          <Avatar name={myName} size={52} />
          <View className="min-w-0 flex-1">
            <Text variant="head" numberOfLines={1}>
              {myName}
            </Text>
            <Text variant="sub" tone="text3">
              {region}
            </Text>
          </View>
          {!loading && <Icon name="chevronRight" size={20} className="text-text-off" />}
        </View>

        <SectionTitle>엄빠 AI 말투</SectionTitle>
        <View className="rounded-card bg-card pb-5">
          <Chips items={styles.map((x) => [x.id, x.name] as const)} value={style} />
          <View className="mx-5 flex-row items-start gap-3 rounded-inset bg-inset p-4">
            <Avatar name="엄빠" ai size={28} />
            <Text className="flex-1">{styles.find((x) => x.id === style)?.sample}</Text>
          </View>
        </View>

        <SectionTitle>생활 케어</SectionTitle>
        <ListCard>
          <LinkRow title="잔소리 · 알림" sub={nagSub} />
          <LinkRow title="내 AI 엄마" sub={loading ? undefined : `${personaCount}명`} divider />
          <LinkRow title="엄마 안부 전화" sub={checkIn ? '켜짐' : '꺼짐'} divider />
          <LinkRow title="짐작한 생활 패턴" sub="확인 2개" divider />
          <View className="flex-row items-center gap-3 border-t border-divider px-5 py-4">
            <Text weight="medium" className="flex-1">
              캘린더 연동
            </Text>
            <Toggle on={calendar} />
          </View>
          <LinkRow title="날씨 지역" sub={region} divider />
        </ListCard>

        <ListCard className="mt-6">
          <LinkRow title="설정" sub="동의 · 권한 · 화면 · 계정" />
        </ListCard>
      </Screen>
      <TabBar active="my" />
      {sheet === 'name' && <NameSheet value={nameValue} />}
      {sheet === 'region' && <RegionSheet q={regionQuery} pick={regionPick ?? region} />}
      {!!toast && <Toast message={toast} bottom={80} />}
    </View>
  );
}
