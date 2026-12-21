import { cn, Text, View } from '../../rn';
import {
  AppBar,
  Chips,
  EmptyState,
  ErrorState,
  IconDot,
  ListCard,
  Skeleton,
  type IconName,
} from '../../ui';
import { PageScreen } from './common';
import { NOTIS, type Noti, type NotiKind } from './data';

const KIND: Record<NotiKind, { icon: IconName; label: string }> = {
  CARE: { icon: 'sparkleFill', label: '생활' },
  ROUTINE: { icon: 'clock', label: '루틴' },
  FAMILY: { icon: 'personsFill', label: '가족' },
  AI: { icon: 'bubbleFill', label: '엄빠 AI' },
};

const GROUPS = ['오늘', '어제', '이번 주', '이전'] as const;

function NoNotis({ filtered }: { filtered?: boolean }) {
  return (
    <EmptyState
      art="envelope"
      title={filtered ? '안 읽은 알림이 없어요' : '아직 받은 알림이 없어요'}
      sub={
        filtered
          ? '새 소식이 오면 여기에 먼저 보여요'
          : '할 일, 가족 답장, 날씨 소식이 오면 여기에 모여요'
      }>
      {!filtered && (
        <View className="self-center">
          <Text variant="sub" weight="semibold" tone="text2" className="underline">
            알림 받을 항목 고르기
          </Text>
        </View>
      )}
    </EmptyState>
  );
}

export function NotificationsScreen({
  state,
  notis = NOTIS,
  filter = 'all',
  more,
  y,
}: {
  state?: 'loading' | 'error';
  notis?: Noti[];
  filter?: 'all' | 'unread';
  more?: boolean;
  y?: number | 'end';
}) {
  const unread = state ? 0 : notis.filter((n) => !n.read).length;
  const list = filter === 'all' ? notis : notis.filter((n) => !n.read);
  return (
    <PageScreen
      y={y}
      header={
        <>
          <AppBar
            title="알림"
            right={
              <View className="h-10 justify-center px-2">
                <Text variant="sub" weight="semibold" tone="text2">
                  설정
                </Text>
              </View>
            }
          />
          <View className="flex-row items-center justify-between pr-4">
            <View className="min-w-0 shrink">
              <Chips
                items={[
                  ['all', '전체'],
                  ['unread', `안 읽음 ${unread}`],
                ]}
                value={filter}
              />
            </View>
            <View className="shrink-0">
              <Text variant="sub" weight="semibold" tone={unread ? 'text2' : 'textOff'}>
                모두 읽음
              </Text>
            </View>
          </View>
        </>
      }>
      {state === 'loading' ? (
        <View className="pt-4">
          <Skeleton variant="list" />
        </View>
      ) : state === 'error' ? (
        <View className="pt-4">
          <ErrorState />
        </View>
      ) : (
        <>
          {list.length === 0 ? (
            <NoNotis filtered={filter === 'unread'} />
          ) : (
            GROUPS.filter((g) => list.some((n) => n.group === g)).map((g, gi) => {
              const items = list.filter((n) => n.group === g);
              return (
                <View key={g}>
                  <Text variant="head" className={cn('px-1 pb-3', gi === 0 ? 'pt-1' : 'pt-8')}>
                    {g}
                  </Text>
                  <ListCard>
                    {items.map((n, i) => {
                      const k = KIND[n.kind];
                      return (
                        <View
                          key={n.id}
                          className={cn(
                            'flex-row items-start gap-3.5 px-5 py-4',
                            i > 0 && 'border-t border-divider',
                          )}>
                          <IconDot name={k.icon} dim={n.read} />
                          <View className="min-w-0 flex-1">
                            <Text variant="meta" tone="text3">
                              {k.label} · {n.time}
                            </Text>
                            <Text weight="medium" tone={n.read ? 'text2' : 'text1'} className="mt-0.5">
                              {n.title}
                            </Text>
                            <Text variant="sub" tone="text3" numberOfLines={1} className="mt-0.5">
                              {n.body}
                            </Text>
                          </View>
                          {!n.read && (
                            <View className="mt-1.5 size-2 shrink-0 rounded-chip bg-accent" />
                          )}
                        </View>
                      );
                    })}
                  </ListCard>
                </View>
              );
            })
          )}
        </>
      )}
      {more && (
        <View className="mt-4 h-11 items-center justify-center rounded-cta bg-fill">
          <Text variant="sub" weight="semibold" tone="text2">
            더 보기
          </Text>
        </View>
      )}
      <Text variant="meta" tone="text3" className="pt-6 text-center">
        30일이 지난 알림은 자동으로 지워져요
      </Text>
    </PageScreen>
  );
}
