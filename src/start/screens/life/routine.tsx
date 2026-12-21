import { cn, Text, View } from '../../rn';
import {
  Banner,
  Cta,
  ErrorState,
  Icon,
  Illust,
  ListCard,
  SectionTitle,
  Sheet,
  Skeleton,
  Tile,
  TileGrid,
  type IllustName,
} from '../../ui';
import { BASE_DATE, BasisTag } from './common';
import {
  cycleLabel,
  MONTH,
  ROUTINES,
  type RoutineCategory,
  type RoutineItem,
} from './data';
import { AddEventAction, EventRow } from './home';

const AREA_ART: Record<RoutineCategory, IllustName> = {
  LAUNDRY: 'shirt',
  CLEANING: 'spray',
  RECYCLING: 'basket',
  OTHER: 'list',
};

export function Chores({
  items = ROUTINES,
  state,
}: {
  items?: RoutineItem[];
  state?: 'loading' | 'error';
}) {
  const guessed = items.filter((c) => c.estimated).length;
  return (
    <View>
      {guessed > 0 && (
        <Banner
          icon="sparkleFill"
          title={`짐작한 날짜 ${guessed}개가 있어요`}
          sub="날짜가 맞는지 알려주세요"
        />
      )}
      <View className="mt-3">
        {state === 'loading' ? (
          <Skeleton variant="list" />
        ) : state === 'error' ? (
          <ErrorState />
        ) : (
          <TileGrid>
            {items.map((c) => (
              <Tile
                key={c.id}
                art={<Illust name={AREA_ART[c.category]} size={80} />}
                label={cycleLabel(c.cycleDays)}
                title={c.name}
                date={
                  c.saving
                    ? '만드는 중'
                    : c.done
                      ? '완료했어요'
                      : c.due === '오늘'
                        ? '오늘 할 차례'
                        : `다음 · ${c.due}`
                }
                badge={
                  c.done ? (
                    <View className="rounded-tag bg-accent px-1.5 py-0.5">
                      <Text variant="tiny" weight="semibold" tone="onAccent">
                        완료
                      </Text>
                    </View>
                  ) : c.estimated ? (
                    <BasisTag basis="estimated" />
                  ) : undefined
                }
                dim={c.done || c.saving}
                more={!c.saving}
              />
            ))}
          </TileGrid>
        )}
      </View>
      <View className="mt-3 gap-3">
        <Banner
          icon="plus"
          title="루틴 추가하기"
          sub="반복되는 일을 알려주면 차례에 먼저 알려줘요"
        />
        <Banner icon="pouch" title="세제 · 종량제 봉투를 담아뒀어요" sub="장보기 목록 보기" />
      </View>
    </View>
  );
}

export function RoutineSheet({ item, confirm }: { item: RoutineItem; confirm?: boolean }) {
  return (
    <Sheet>
      {confirm ? (
        <>
          <Text variant="head">{`'${item.name}' 루틴을 지울까요?`}</Text>
          <Text variant="sub" tone="text2" className="mt-1.5">
            더 이상 차례를 알려주지 않아요. 지금까지의 완료 기록은 생활 패턴 짐작에 남아요.
          </Text>
          <View className="mt-6 flex-row gap-2">
            <Cta tone="fill" className="flex-1">
              취소
            </Cta>
            <Cta tone="danger" className="flex-1">
              지우기
            </Cta>
          </View>
        </>
      ) : (
        <>
          <Text variant="meta" tone="text3">
            {cycleLabel(item.cycleDays)}
          </Text>
          <Text variant="head" className="mt-1">
            {item.name}
          </Text>
          <View className="mt-5 gap-2">
            <Cta>지금 했어요</Cta>
            <Cta tone="fill" icon="clock">
              내일로 미루기
            </Cta>
            <Cta tone="fill" icon="book">
              이 일 가이드 받기
            </Cta>
            <Cta tone="danger" icon="trash">
              루틴 지우기
            </Cta>
          </View>
        </>
      )}
    </Sheet>
  );
}

const WEEK = ['일', '월', '화', '수', '목', '금', '토'];

export function CalendarView({
  sel = BASE_DATE.getDate(),
  integrated = true,
}: {
  sel?: number;
  integrated?: boolean;
}) {
  const year = BASE_DATE.getFullYear();
  const month = BASE_DATE.getMonth() + 1;
  const today = BASE_DATE.getDate();
  const firstDow = new Date(year, month - 1, 1).getDay();
  const lastDay = new Date(year, month, 0).getDate();
  const cells = [
    ...Array.from({ length: firstDow }, () => null),
    ...Array.from({ length: lastDay }, (_, i) => i + 1),
  ];
  const day = MONTH[sel];
  const events = integrated ? (day?.events ?? []) : [];
  const chores = day?.chores ?? [];
  return (
    <View>
      <View className="rounded-card bg-card px-3 pb-3 pt-5">
        <View className="flex-row items-center justify-between px-2">
          <Text variant="head">
            {year}년 {month}월
          </Text>
          <View className="flex-row items-center gap-1">
            {(['chevronLeft', 'chevronRight'] as const).map((n) => (
              <View key={n} className="size-9 items-center justify-center rounded-inset">
                <Icon name={n} size={20} className="text-text-2" />
              </View>
            ))}
          </View>
        </View>
        <View className="mt-4 flex-row">
          {WEEK.map((w) => (
            <Text key={w} variant="meta" tone="text3" className="flex-1 pb-2 text-center">
              {w}
            </Text>
          ))}
        </View>
        <View className="flex-row flex-wrap gap-y-1">
          {cells.map((d, i) => {
            const isSel = d === sel;
            const isToday = d === today;
            const has =
              d !== null &&
              !!MONTH[d] &&
              (MONTH[d].chores.length > 0 || (integrated && MONTH[d].events.length > 0));
            return (
              <View key={d === null ? 'x' + i : d} className="w-[14.2857%] items-center">
                {d !== null && (
                  <View
                    className={cn(
                      'h-11 w-10 items-center justify-center rounded-inset',
                      isSel && 'bg-toast',
                    )}>
                    <Text
                      weight={isSel || isToday ? 'semibold' : undefined}
                      tone={isSel ? 'onAccent' : isToday ? 'accent' : 'text1'}>
                      {d}
                    </Text>
                    <View
                      className={cn(
                        'mt-0.5 size-1 rounded-chip',
                        has ? (isSel ? 'bg-on-accent' : 'bg-text-off') : 'bg-transparent',
                      )}
                    />
                  </View>
                )}
              </View>
            );
          })}
        </View>
      </View>
      <SectionTitle action={<AddEventAction />}>
        {month}월 {sel}일
      </SectionTitle>
      {events.length + chores.length === 0 ? (
        <View className="rounded-card bg-card py-10">
          <Text variant="sub" tone="text3" className="text-center">
            {integrated ? '비어 있는 날이에요' : '캘린더 연동을 켜면 일정도 보여요'}
          </Text>
        </View>
      ) : (
        <ListCard>
          {events.map((e) => (
            <EventRow key={e.id} e={e} />
          ))}
          {chores.map((c) => (
            <View key={c} className="flex-row gap-4 px-5 py-4">
              <Text variant="sub" weight="medium" tone="text3" className="w-11 shrink-0">
                할 일
              </Text>
              <Text weight="medium">{c}</Text>
            </View>
          ))}
        </ListCard>
      )}
    </View>
  );
}
