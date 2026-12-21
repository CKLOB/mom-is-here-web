import { ErrorState, Skeleton } from '../ui';
import { BRIEFINGS, NOTIS, ROUTINES, SHOPPING, withStatus } from '../screens/life/data';
import { EventNewScreen } from '../screens/life/event-new';
import { BriefEditSheet, FirstDay, LifeShell, NoRoutine, Today } from '../screens/life/home';
import { NotificationsScreen } from '../screens/life/notifications';
import { CalendarView, Chores, RoutineSheet } from '../screens/life/routine';
import { RoutineEditScreen } from '../screens/life/routine-edit';
import { ShoppingScreen } from '../screens/life/shopping';

import type { Slide } from './types';

const LIST_Y = 360;
const NAG_Y = 830;
const PARTIAL = withStatus({ 1: { status: 'ACCEPTED' }, 2: { status: 'ACCEPTED' } });
const ALL_DONE = withStatus({
  1: { status: 'ACCEPTED' },
  2: { status: 'ACCEPTED' },
  3: { status: 'ACCEPTED' },
  4: { status: 'ACCEPTED' },
});
const EDITED = withStatus({ 3: { status: 'MODIFIED', note: '저녁 먹고 할래' } });
const DONE_ROUTINES = ROUTINES.map((r) => (r.id === 1 ? { ...r, done: true } : r));
const SAVING_ROUTINES = ROUTINES.map((r) => (r.id === 7 ? { ...r, saving: true } : r));
const SHOP_PROGRESS = [
  ...SHOPPING.map((i) => (i.id === 1 || i.id === 2 ? { ...i, checked: true } : i)),
  { id: 9, name: '김치', quantity: '', source: 'MANUAL' as const, saving: true },
];
const SHOP_DONE = SHOPPING.map((i) => ({ ...i, checked: true }));
const ALL_READ = NOTIS.map((n) => ({ ...n, read: true }));

export const LIFE_SLIDES: Slide[] = [
  {
    id: 'life-loading',
    title: '생활 · 오늘 불러오는 중',
    render: () => (
      <LifeShell>
        <Skeleton variant="feed" />
      </LifeShell>
    ),
  },
  {
    id: 'life-error',
    title: '생활 · 오늘 불러오기 실패',
    render: () => (
      <LifeShell>
        <ErrorState />
      </LifeShell>
    ),
  },
  {
    id: 'life-first-day',
    title: '생활 · 첫날 (챙길 게 없음)',
    render: () => (
      <LifeShell>
        <FirstDay />
      </LifeShell>
    ),
  },
  {
    id: 'life-first-day-steps',
    title: '생활 · 첫날 시작하기 목록',
    render: () => (
      <LifeShell y="end">
        <FirstDay />
      </LifeShell>
    ),
  },
  {
    id: 'life-today',
    title: '생활 · 오늘 브리핑 (날씨)',
    render: () => (
      <LifeShell>
        <Today />
      </LifeShell>
    ),
  },
  {
    id: 'life-today-interview',
    title: '생활 · 오늘 · 날씨 없음, AI 인터뷰 진행 중 배너',
    render: () => (
      <LifeShell>
        <Today clone="INTERVIEWING" weather={false} />
      </LifeShell>
    ),
  },
  {
    id: 'life-today-list',
    title: '생활 · 오늘 할 일 목록',
    render: () => (
      <LifeShell y={LIST_Y}>
        <Today />
      </LifeShell>
    ),
  },
  {
    id: 'life-today-menu',
    title: '생활 · 할 일 더보기 (고치기·오늘은 빼기)',
    render: () => (
      <LifeShell y={LIST_Y}>
        <Today menu={3} />
      </LifeShell>
    ),
  },
  {
    id: 'life-edit-sheet',
    title: '생활 · 할 일 고치기 시트 (빈 메모)',
    render: () => (
      <LifeShell y={LIST_Y} sheet={<BriefEditSheet item={BRIEFINGS[2]} />}>
        <Today />
      </LifeShell>
    ),
  },
  {
    id: 'life-today-edited',
    title: '생활 · 할 일 고친 뒤',
    render: () => (
      <LifeShell y={LIST_Y} toast="고쳤어요">
        <Today items={EDITED} />
      </LifeShell>
    ),
  },
  {
    id: 'life-today-partial',
    title: '생활 · 할 일 일부 완료',
    render: () => (
      <LifeShell y={LIST_Y}>
        <Today items={PARTIAL} />
      </LifeShell>
    ),
  },
  {
    id: 'life-today-all-done',
    title: '생활 · 오늘 할 일 다 함',
    render: () => (
      <LifeShell>
        <Today items={ALL_DONE} />
      </LifeShell>
    ),
  },
  {
    id: 'life-today-list-empty',
    title: '생활 · 오늘 할 일 없음',
    render: () => (
      <LifeShell y={LIST_Y}>
        <Today items={[]} />
      </LifeShell>
    ),
  },
  {
    id: 'life-today-nag',
    title: '생활 · 엄빠 한마디와 오늘 일정',
    render: () => (
      <LifeShell y={NAG_Y}>
        <Today />
      </LifeShell>
    ),
  },
  {
    id: 'life-today-nag-snoozed',
    title: '생활 · 잔소리 1시간 쉬기',
    render: () => (
      <LifeShell y={NAG_Y} toast="1시간 뒤에 다시 알려줄게요">
        <Today snoozed="10:00" />
      </LifeShell>
    ),
  },
  {
    id: 'life-today-unlinked',
    title: '생활 · 캘린더 연동 꺼짐 · 일정 없음',
    render: () => (
      <LifeShell y={NAG_Y}>
        <Today style="practical" linked={false} events={[]} />
      </LifeShell>
    ),
  },
  {
    id: 'life-today-bottom',
    title: '생활 · 오늘 일정과 챙겨둔 것',
    render: () => (
      <LifeShell y="end">
        <Today />
      </LifeShell>
    ),
  },
  {
    id: 'life-routine-loading',
    title: '루틴 · 불러오는 중',
    render: () => (
      <LifeShell tab="routine" view="chores">
        <Chores items={[]} state="loading" />
      </LifeShell>
    ),
  },
  {
    id: 'life-routine-empty',
    title: '루틴 · 등록한 루틴 없음',
    render: () => (
      <LifeShell tab="routine">
        <NoRoutine />
      </LifeShell>
    ),
  },
  {
    id: 'life-routine-chores',
    title: '루틴 · 집안일 타일',
    render: () => (
      <LifeShell tab="routine" view="chores">
        <Chores />
      </LifeShell>
    ),
  },
  {
    id: 'life-routine-done',
    title: '루틴 · 완료 처리 후',
    render: () => (
      <LifeShell tab="routine" view="chores" toast="분리수거 완료 · 다음 차례를 다시 계산했어요">
        <Chores items={DONE_ROUTINES} />
      </LifeShell>
    ),
  },
  {
    id: 'life-routine-bottom',
    title: '루틴 · 만드는 중 타일과 추가 배너',
    render: () => (
      <LifeShell tab="routine" view="chores" y="end">
        <Chores items={SAVING_ROUTINES} />
      </LifeShell>
    ),
  },
  {
    id: 'life-routine-sheet',
    title: '루틴 · 더보기 시트',
    render: () => (
      <LifeShell tab="routine" view="chores" sheet={<RoutineSheet item={ROUTINES[1]} />}>
        <Chores />
      </LifeShell>
    ),
  },
  {
    id: 'life-routine-delete',
    title: '루틴 · 지우기 확인',
    render: () => (
      <LifeShell tab="routine" view="chores" sheet={<RoutineSheet item={ROUTINES[1]} confirm />}>
        <Chores />
      </LifeShell>
    ),
  },
  {
    id: 'life-calendar',
    title: '루틴 · 캘린더 오늘',
    render: () => (
      <LifeShell tab="routine" view="cal">
        <CalendarView />
      </LifeShell>
    ),
  },
  {
    id: 'life-calendar-empty-day',
    title: '루틴 · 캘린더 빈 날',
    render: () => (
      <LifeShell tab="routine" view="cal">
        <CalendarView sel={16} />
      </LifeShell>
    ),
  },
  {
    id: 'life-shopping-loading',
    title: '장보기 · 불러오는 중',
    render: () => <ShoppingScreen state="loading" />,
  },
  {
    id: 'life-shopping-error',
    title: '장보기 · 불러오기 실패',
    render: () => <ShoppingScreen state="error" />,
  },
  {
    id: 'life-shopping-empty',
    title: '장보기 · 살 게 없음',
    render: () => <ShoppingScreen items={[]} pantry={[]} />,
  },
  {
    id: 'life-shopping',
    title: '장보기 · 남은 것과 집에 있는지 확인',
    render: () => <ShoppingScreen />,
  },
  {
    id: 'life-shopping-list',
    title: '장보기 · 담은 목록 (체크·담는 중)',
    render: () => <ShoppingScreen items={SHOP_PROGRESS} pantry={[]} y="end" />,
  },
  {
    id: 'life-shopping-done',
    title: '장보기 · 다 샀어요',
    render: () => <ShoppingScreen items={SHOP_DONE} pantry={[]} input="고춧가루" />,
  },
  {
    id: 'life-noti-loading',
    title: '알림 · 불러오는 중',
    render: () => <NotificationsScreen state="loading" />,
  },
  {
    id: 'life-noti-error',
    title: '알림 · 불러오기 실패',
    render: () => <NotificationsScreen state="error" />,
  },
  {
    id: 'life-noti-empty',
    title: '알림 · 받은 알림 없음',
    render: () => <NotificationsScreen notis={[]} />,
  },
  {
    id: 'life-noti',
    title: '알림 · 전체',
    render: () => <NotificationsScreen />,
  },
  {
    id: 'life-noti-more',
    title: '알림 · 지난 알림과 더 보기',
    render: () => <NotificationsScreen more y="end" />,
  },
  {
    id: 'life-noti-unread',
    title: '알림 · 안 읽음 필터',
    render: () => <NotificationsScreen filter="unread" />,
  },
  {
    id: 'life-noti-unread-empty',
    title: '알림 · 안 읽은 알림 없음',
    render: () => <NotificationsScreen notis={ALL_READ} filter="unread" />,
  },
  {
    id: 'life-noti-all-read',
    title: '알림 · 모두 읽음',
    render: () => <NotificationsScreen notis={ALL_READ} />,
  },
  {
    id: 'life-routine-new',
    title: '루틴 추가 · 빈 상태',
    render: () => <RoutineEditScreen />,
  },
  {
    id: 'life-routine-new-filled',
    title: '루틴 추가 · 입력함',
    render: () => <RoutineEditScreen name="화분 물 주기" cycle={3} last="1" />,
  },
  {
    id: 'life-routine-new-unknown',
    title: '루틴 추가 · 마지막 날 기억 안 남',
    render: () => <RoutineEditScreen name="이불 빨래" area="LAUNDRY" cycle={30} last="?" />,
  },
  {
    id: 'life-routine-new-chat',
    title: '루틴 추가 · AI 제안에서 옴',
    render: () => <RoutineEditScreen name="빨래 돌리기" area="LAUNDRY" chat={{}} />,
  },
  {
    id: 'life-routine-new-quiet',
    title: '루틴 추가 · 차례 알림 끔',
    render: () => (
      <RoutineEditScreen name="분리수거" area="RECYCLING" cycle={3} last="3" remind={false} />
    ),
  },
  {
    id: 'life-event-new',
    title: '일정 넣기 · 빈 상태',
    render: () => <EventNewScreen />,
  },
  {
    id: 'life-event-new-filled',
    title: '일정 넣기 · 입력함',
    render: () => <EventNewScreen title="건강검진" place="마포 연세내과" pick={3} time="08:30" />,
  },
  {
    id: 'life-event-new-time',
    title: '일정 넣기 · 시간 고르기 시트',
    render: () => (
      <EventNewScreen title="건강검진" place="마포 연세내과" pick={3} time="08:30" sheet />
    ),
  },
  {
    id: 'life-event-new-unlinked',
    title: '일정 넣기 · 캘린더 연동 꺼짐',
    render: () => <EventNewScreen linked={false} />,
  },
];
