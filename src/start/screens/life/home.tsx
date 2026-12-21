import type { ReactNode } from 'react';

import { cn, Text, View } from '../../rn';
import {
  Avatar,
  Banner,
  BrandHeader,
  Check,
  Chips,
  Cta,
  EmptyState,
  ErrorState,
  Field,
  Hero,
  Icon,
  Illust,
  ListCard,
  MiniBtn,
  SectionTitle,
  Sheet,
  Skeleton,
  TabBar,
  Tile,
  TileGrid,
  Toast,
  TopTabs,
} from '../../ui';
import { BasisTag, Scroll, todayLabel } from './common';
import {
  BRIEFINGS,
  NAGS,
  STYLE_NAMES,
  TODAY_EVENTS,
  type Brief,
  type DayEvent,
  type NagStyle,
} from './data';

const TABS = [
  ['today', '오늘'],
  ['routine', '루틴'],
] as const;
const VIEWS = [
  ['chores', '집안일'],
  ['cal', '캘린더'],
] as const;

export function LifeShell({
  tab = 'today',
  view,
  y,
  sheet,
  toast,
  children,
}: {
  tab?: 'today' | 'routine';
  view?: 'chores' | 'cal';
  y?: number | 'end';
  sheet?: ReactNode;
  toast?: string;
  children: ReactNode;
}) {
  return (
    <View className="h-full">
      <View className="flex-1 overflow-hidden bg-page">
        <BrandHeader unread={3} />
        <TopTabs items={TABS} value={tab} />
        {!!view && <Chips items={VIEWS} value={view} />}
        <Scroll y={y} className={cn('px-4 pb-10', !view && 'pt-4')}>
          {children}
        </Scroll>
      </View>
      <TabBar active="index" />
      {!!toast && <Toast message={toast} />}
      {sheet}
    </View>
  );
}

export function EventRow({ e, divider }: { e: DayEvent; divider?: boolean }) {
  return (
    <View className={cn('flex-row gap-4 px-5 py-4', divider && 'border-t border-divider')}>
      <Text weight="semibold" className="w-11 shrink-0 tabular-nums">
        {e.time}
      </Text>
      <View className="min-w-0 flex-1">
        <Text weight="medium">{e.title}</Text>
      </View>
      {e.manual && (
        <View className="size-8 shrink-0 items-center justify-center rounded-inset">
          <Icon name="trash" size={18} className="text-text-off" />
        </View>
      )}
    </View>
  );
}

export function AddEventAction() {
  return (
    <View className="flex-row items-center gap-1">
      <Icon name="plus" size={14} className="text-text-3" />
      <Text variant="sub" tone="text3">
        일정 넣기
      </Text>
    </View>
  );
}

export type TodayProps = {
  clone?: 'INVITED' | 'INTERVIEWING';
  weather?: boolean;
  items?: Brief[];
  listState?: 'loading' | 'error';
  menu?: number;
  style?: NagStyle;
  snoozed?: string;
  linked?: boolean;
  events?: DayEvent[];
};

export function Today({
  clone,
  weather = true,
  items = BRIEFINGS,
  listState,
  menu,
  style = 'gentle',
  snoozed,
  linked = true,
  events = TODAY_EVENTS,
}: TodayProps) {
  const list = items;
  const left = list.filter((b) => b.status !== 'ACCEPTED').length;
  return (
    <>
      <View className="gap-3">
        {!!clone && (
          <Banner
            icon="sendFill"
            title={
              clone === 'INVITED' ? '엄마가 아직 동의하지 않았어요' : '아빠 AI 인터뷰가 진행 중이에요'
            }
            sub="클론 진행 상황 보기"
          />
        )}
        <Hero
          date={todayLabel()}
          title={
            weather ? '오늘은 흐리고 오후 비, 3°\n할 일을 챙겨볼게요' : '오늘 할 일을\n같이 챙겨볼게요'
          }
          art={<Illust name={weather ? 'umbrella' : 'calendar'} size={112} glow />}
          cta={
            left || list.length === 0 ? `오늘 할 일 ${left}개 확인하기` : '오늘 할 일을 다 했어요'
          }
        />
      </View>

      <SectionTitle
        action={
          <Text variant="sub" tone="text3">
            {list.length - left}/{list.length}
          </Text>
        }>
        오늘 할 일
      </SectionTitle>
      {listState === 'loading' ? (
        <Skeleton variant="list" />
      ) : listState === 'error' ? (
        <ErrorState />
      ) : list.length === 0 ? (
        <EmptyState
          art="calendar"
          title="오늘 할 일이 없어요"
          sub="루틴이나 일정이 생기면 여기에 모여요"
        />
      ) : (
        <ListCard>
          {list.map((b, i) => {
            const done = b.status === 'ACCEPTED';
            const edited = b.status === 'MODIFIED' && !!b.note;
            return (
              <View key={b.id} className={cn('px-5 py-4', i > 0 && 'border-t border-divider')}>
                <View className="flex-row items-start gap-3.5">
                  <Check on={done} />
                  <View className={cn('min-w-0 flex-1', done && 'opacity-40')}>
                    <Text weight="medium" className={cn(done && 'line-through')}>
                      {b.title}
                    </Text>
                    <Text variant="sub" tone="text2" className="mt-0.5">
                      {edited ? `${b.note} · 내가 고침` : b.reason}
                    </Text>
                    <View className="mt-2">
                      <BasisTag basis={b.ai && !edited ? 'estimated' : 'observed'} />
                    </View>
                  </View>
                  <View className="-mr-2 -mt-1 size-9 items-center justify-center">
                    <Icon name="moreHorizontal" size={20} className="text-text-off" />
                  </View>
                </View>
                {menu === b.id && (
                  <View className="mt-3 flex-row flex-wrap gap-2 pl-[38px]">
                    <MiniBtn icon="pencil">고치기</MiniBtn>
                    <MiniBtn icon="close">오늘은 빼기</MiniBtn>
                  </View>
                )}
              </View>
            );
          })}
        </ListCard>
      )}

      <SectionTitle>엄빠 한마디</SectionTitle>
      <View className="rounded-card bg-card p-5">
        <View className="flex-row items-center gap-3">
          <Avatar name="엄빠" ai size={36} />
          <View>
            <Text weight="medium">엄빠 AI</Text>
            <Text variant="meta" tone="text3">
              {STYLE_NAMES[style]} · AI가 쓴 말이에요
            </Text>
          </View>
        </View>
        <View className="mt-4 rounded-inset bg-inset px-4 py-3.5">
          <Text>{snoozed ? `${snoozed}까지 잔소리를 쉴게요` : NAGS[style]}</Text>
        </View>
        {snoozed ? (
          <View className="mt-3">
            <MiniBtn icon="clock">다시 받을래요</MiniBtn>
          </View>
        ) : (
          <View className="mt-3 flex-row gap-2">
            <View className="flex-1">
              <MiniBtn icon="clock">1시간 뒤에</MiniBtn>
            </View>
            <View className="flex-1">
              <MiniBtn icon="moon">오늘 그만</MiniBtn>
            </View>
          </View>
        )}
      </View>

      <SectionTitle action={<AddEventAction />}>오늘 일정</SectionTitle>
      {!linked && (
        <View className="mb-3 flex-row items-center gap-4 rounded-card bg-card px-5 py-4">
          <Illust name="calendar" size={48} />
          <View className="min-w-0 flex-1">
            <Text weight="medium">캘린더 연동이 꺼져 있어요</Text>
            <Text variant="sub" tone="text2">
              연결하면 오늘 일정과 준비물을 챙겨요
            </Text>
          </View>
          <View className="h-9 shrink-0 items-center justify-center rounded-chip bg-accent-soft px-3.5">
            <Text variant="sub" weight="semibold" tone="accentInk">
              연결
            </Text>
          </View>
        </View>
      )}
      {events.length === 0 ? (
        <View className="rounded-card bg-card py-8">
          <Text variant="sub" tone="text3" className="text-center">
            오늘은 일정이 없어요
          </Text>
        </View>
      ) : (
        <ListCard>
          {events.map((e, i) => (
            <EventRow key={e.id} e={e} divider={i > 0} />
          ))}
        </ListCard>
      )}

      <SectionTitle>챙겨둔 것</SectionTitle>
      <TileGrid>
        <Tile
          art={<Illust name="basket" size={84} />}
          label="장보기"
          title="6개 남았어요"
          date="김치찌개 재료 3개"
        />
        <Tile
          art={<Illust name="letter" size={84} />}
          label="From."
          title="엄마 · 무생채 질문에 답장"
          date="2026.12.02"
        />
      </TileGrid>
    </>
  );
}

export function BriefEditSheet({ item, note }: { item: Brief; note?: string }) {
  return (
    <Sheet>
      <Text variant="meta" tone="text3">
        엄빠가 짐작한 이유 · {item.reason}
      </Text>
      <Text variant="head" className="mt-1">
        {item.title}
      </Text>
      <View className="mt-4">
        <Field label="메모" value={note} placeholder="예: 저녁 먹고 할래" />
      </View>
      <Text variant="meta" tone="text3" className="mt-3">
        고친 내용은 다음 추천에도 반영돼요.
      </Text>
      <Cta className="mt-5" disabled={!note?.trim()}>
        저장
      </Cta>
    </Sheet>
  );
}

const STEPS: [string, string][] = [
  ['빨래 · 분리수거 주기 알려주기', '차례가 되면 먼저 알려줘요'],
  ['캘린더 연결하기', '일정에 맞춰 준비물을 챙겨줘요'],
  ['엄빠에게 첫 질문 해보기', '요리, 세탁, 청소 뭐든'],
  ['가족 초대하기', '선택 · 안 해도 모든 기능을 써요'],
];

export function FirstDay() {
  return (
    <View className="gap-3">
      <View className="rounded-card bg-card px-5 pb-5 pt-6">
        <Text variant="meta" tone="text3">
          {todayLabel()}
        </Text>
        <Text variant="title" className="mt-2">
          {'반가워요! 아직 챙길 게 없어요\n몇 가지만 알려주면 내일부터 먼저 챙길게요'}
        </Text>
        <View className="items-center pb-1 pt-5">
          <Illust name="list" size={104} glow />
        </View>
      </View>
      <View className="flex-row items-center gap-4 rounded-card bg-card px-5 py-4">
        <Illust name="umbrella" size={44} />
        <View className="min-w-0 flex-1">
          <Text weight="medium">날씨는 기록 없이도 챙겨요</Text>
          <Text variant="meta" weight="medium" tone="accent" className="mt-0.5">
            오늘 15시부터 비 · 우산 챙기기
          </Text>
        </View>
      </View>
      <SectionTitle
        action={
          <Text variant="sub" tone="text3">
            0/{STEPS.length}
          </Text>
        }>
        시작하기
      </SectionTitle>
      <ListCard>
        {STEPS.map(([t, d], i) => (
          <View
            key={t}
            className={cn(
              'flex-row items-center gap-3.5 px-5 py-4',
              i > 0 && 'border-t border-divider',
            )}>
            <View className="size-6 shrink-0 items-center justify-center rounded-chip bg-fill">
              <Text variant="meta" weight="semibold" tone="text2">
                {i + 1}
              </Text>
            </View>
            <View className="min-w-0 flex-1">
              <Text weight="medium">{t}</Text>
              <Text variant="sub" tone="text3" className="mt-0.5">
                {d}
              </Text>
            </View>
            <Icon name="chevronRight" size={20} className="shrink-0 text-text-off" />
          </View>
        ))}
      </ListCard>
    </View>
  );
}

export function NoRoutine() {
  return (
    <EmptyState
      art="calendar"
      title="아직 등록한 루틴이 없어요"
      sub={'빨래, 분리수거처럼 반복되는 일을 알려주면\n차례가 됐을 때 먼저 알려줘요'}>
      <Cta>루틴 추가하기</Cta>
    </EmptyState>
  );
}
