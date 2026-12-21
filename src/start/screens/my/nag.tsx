import favImg from '../../assets/images/mom-fav.png';
import { cn, Img, Text, View } from '../../rn';
import {
  AppBar,
  Avatar,
  Banner,
  Chips,
  Cta,
  ListCard,
  Note,
  Pill,
  Screen,
  SectionTitle,
  Sheet,
  Toast,
  Toggle,
} from '../../ui';
import { PermissionSheet } from '../sheets';

type Level = 1 | 2 | 3;
type Push = 'ask' | 'granted' | 'denied';

const LEVELS = [
  { v: 1, name: '살살', sample: '분리수거 오늘이야. 시간 날 때 해줘.' },
  { v: 2, name: '적당히', sample: '분리수거 오늘이야. 약속 가기 전에 내놓고 가자.' },
  { v: 3, name: '확실히', sample: '분리수거 오늘이 배출일이야! 지난주도 못 냈으니 오늘은 꼭.' },
] as const;
const DAILY: Record<Level, number> = { 1: 1, 2: 2, 3: 4 };

const HOURS = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, '0'));
const MINUTES = ['00', '10', '20', '30', '40', '50'];

function TimeSheet({ title, value }: { title: string; value: string }) {
  const [h, m] = value.split(':');
  return (
    <Sheet>
      <Text variant="head">{title}</Text>
      <Text variant="meta" tone="text3" className="mt-4">
        시
      </Text>
      <View className="mt-2 flex-row flex-wrap gap-2">
        {HOURS.map((x) => (
          <Pill key={x} on={h === x}>
            {x}
          </Pill>
        ))}
      </View>
      <Text variant="meta" tone="text3" className="mt-5">
        분
      </Text>
      <View className="mt-2 flex-row flex-wrap gap-2">
        {MINUTES.map((x) => (
          <Pill key={x} on={m === x}>
            {x}
          </Pill>
        ))}
      </View>
      <Cta className="mt-6">저장</Cta>
    </Sheet>
  );
}

export type NagProps = {
  push?: Push;
  level?: Level;
  enabled?: boolean;
  snoozedUntil?: string;
  sheet?: 'quietFrom' | 'quietTo' | 'perm';
  toast?: string;
};

const QUIET = { quietFrom: '23:00', quietTo: '08:00' };

export function NagScreen({
  push = 'ask',
  level = 2,
  enabled = true,
  snoozedUntil,
  sheet,
  toast,
}: NagProps) {
  const lv = LEVELS.find((l) => l.v === level) ?? LEVELS[1];
  const timeBtn = (v: string) => (
    <View className="h-9 justify-center rounded-inset bg-fill px-2">
      <Text variant="sub">{v}</Text>
    </View>
  );
  return (
    <View className="relative h-full">
      <Screen header={<AppBar title="잔소리 · 알림" />}>
        {push !== 'granted' && (
          <View className="mb-3 flex-row items-center gap-3 rounded-card bg-card px-5 py-4">
            <View className="min-w-0 flex-1">
              <Text weight="medium">
                휴대폰 알림이 {push === 'denied' ? '꺼져 있어요' : '아직 꺼져 있어요'}
              </Text>
              <Text variant="sub" tone="text2">
                지금은 앱을 열어야 알림을 볼 수 있어요
              </Text>
            </View>
            <View className="h-9 shrink-0 justify-center rounded-chip bg-accent-soft px-3.5">
              <Text variant="sub" weight="semibold" tone="accentInk">
                켜기
              </Text>
            </View>
          </View>
        )}
        <ListCard className="mb-3">
          <View className="flex-row items-center gap-3 px-5 py-4">
            <View className="min-w-0 flex-1">
              <Text weight="medium">알림 받기</Text>
              <Text variant="sub" tone="text2">
                {!enabled
                  ? '잔소리와 가족 답장 알림을 모두 보내지 않아요'
                  : snoozedUntil
                    ? `${snoozedUntil}까지 잔소리를 쉬고 있어요`
                    : '잔소리와 가족 답장을 알려줘요'}
              </Text>
            </View>
            <Toggle on={enabled} />
          </View>
        </ListCard>
        <View className="rounded-card bg-card pb-5">
          <Text variant="meta" tone="text3" className="px-5 pt-5">
            잔소리 강도
          </Text>
          <Chips items={LEVELS.map((l) => [String(l.v), l.name] as const)} value={String(level)} />
          <View className="mx-5 flex-row items-start gap-3 rounded-inset bg-inset p-4">
            <Avatar name="엄빠" ai size={28} />
            <Text className="flex-1">{lv.sample}</Text>
          </View>
          <Text variant="meta" tone="text3" className="mx-5 mt-3">
            어떤 강도에서도 비난하거나 창피 주는 말은 쓰지 않아요.
          </Text>
        </View>
        <View className="mt-3">
          <Banner
            icon="bellFill"
            title="잠금 화면 알림 미리보기"
            sub="강도별로 어떻게 오는지 보기"
          />
        </View>

        <SectionTitle>횟수와 시간</SectionTitle>
        <ListCard>
          <View className="flex-row items-center gap-3 px-5 py-4">
            <View className="min-w-0 flex-1">
              <Text weight="medium">하루 최대</Text>
              <Text variant="sub" tone="text2">
                잔소리 강도에 따라 정해져요
              </Text>
            </View>
            <Text weight="semibold">{DAILY[level]}회</Text>
          </View>
          <View className="flex-row items-center gap-2 border-t border-divider px-5 py-4">
            <Text weight="medium" className="flex-1">
              조용한 시간
            </Text>
            {timeBtn(QUIET.quietFrom)}
            <Text tone="text3">~</Text>
            {timeBtn(QUIET.quietTo)}
          </View>
        </ListCard>
      </Screen>
      {sheet === 'perm' && <PermissionSheet perm="push" />}
      {sheet === 'quietFrom' && <TimeSheet title="조용한 시간 시작" value={QUIET.quietFrom} />}
      {sheet === 'quietTo' && <TimeSheet title="조용한 시간 끝" value={QUIET.quietTo} />}
      {!!toast && <Toast message={toast} bottom={40} />}
    </View>
  );
}

const NAGS: Record<Level, string[]> = {
  1: ['분리수거, 시간 되면 살펴봐 줘.', '빨래 돌린 지 일주일 됐어. 여유 될 때 해 줘.'],
  2: ['분리수거 할 때가 됐어. 오늘 내놓자.', '빨래 돌릴 때 됐어. 저녁에 돌려 두자.'],
  3: ['분리수거 아직이지? 지금 내놓고 와!', '빨래 사흘째 밀렸어. 오늘은 꼭 돌려!'],
};
const PILL_LEVELS = [
  [1, '살살'],
  [2, '적당히'],
  [3, '확실히'],
] as const;

function PushCard({ body, time, divider }: { body: string; time: string; divider?: boolean }) {
  return (
    <View className={cn('px-4 py-3.5', divider && 'border-t border-divider')}>
      <View className="flex-row items-center gap-2">
        <Img src={favImg} className="size-5 rounded-tag" />
        <Text variant="meta" tone="text3">
          엄마왔다
        </Text>
        <Text variant="meta" tone="text3" className="ml-auto">
          {time}
        </Text>
      </View>
      <Text weight="semibold" className="mt-1.5">
        엄빠
      </Text>
      <Text variant="sub" tone="text2">
        {body}
      </Text>
    </View>
  );
}

export function PushPreviewScreen({ level = 2, off }: { level?: Level; off?: boolean }) {
  return (
    <Screen header={<AppBar title="알림 미리보기" />}>
      <Note>
        {off
          ? '지금은 알림 받기가 꺼져 있어 아무 알림도 오지 않아요. 켜면 잠금 화면에 이렇게 보여요.'
          : '잠금 화면에 이렇게 보여요.'}
      </Note>
      <View className="mt-3 rounded-card bg-card pb-1">
        <Text variant="meta" tone="text3" className="px-5 pt-4">
          잔소리 강도
        </Text>
        <View className="flex-row gap-2 px-5 py-3">
          {PILL_LEVELS.map(([v, l]) => (
            <Pill key={v} on={level === v}>
              {l}
            </Pill>
          ))}
        </View>
      </View>

      <SectionTitle>잔소리</SectionTitle>
      <ListCard>
        {NAGS[level].map((body, i) => (
          <PushCard key={body} body={body} time={i ? '오전 10:00' : '오전 9:00'} divider={i > 0} />
        ))}
      </ListCard>
      <Text variant="meta" tone="text3" className="mt-2 px-1">
        매시 정각에 할 때가 지난 루틴을 살펴보고 알려줘요. 같은 루틴은 하루 한 번, 하루 최대{' '}
        {DAILY[level]}회까지만 보내요.
      </Text>

      <SectionTitle>
        조용한 시간 {QUIET.quietFrom}~{QUIET.quietTo}
      </SectionTitle>
      <Text variant="sub" tone="text2" className="px-1">
        이 시간에는 잔소리를 보내지 않아요. 모아 두었다가 나중에 보내지도 않아요.
      </Text>

      <SectionTitle>가족</SectionTitle>
      <ListCard>
        <PushCard body="부모님이 질문에 답했어요." time="오후 9:10" />
        <PushCard
          body="자녀가 생활 질문을 보냈어요. 답변을 남겨 주세요."
          time="오후 8:40"
          divider
        />
      </ListCard>
      <Text variant="meta" tone="text3" className="mt-2 px-1">
        질문과 답변 알림은 조용한 시간에도 바로 와요.
      </Text>
    </Screen>
  );
}
