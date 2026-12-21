export type BriefStatus = 'PENDING' | 'ACCEPTED' | 'MODIFIED';

export type Brief = {
  id: number;
  title: string;
  reason: string;
  ai?: boolean;
  status: BriefStatus;
  note?: string;
};

export const BRIEFINGS: Brief[] = [
  { id: 1, title: '우산 챙기기', reason: '15시부터 강수확률 60% · 19시 홍대 약속', status: 'PENDING' },
  { id: 2, title: '분리수거 내놓기', reason: '금요일 배출일 · 지난주 건너뜀', status: 'PENDING' },
  {
    id: 3,
    title: '빨래 돌리기',
    reason: '마지막 세탁 7일 전 · 평소 주기 6~7일',
    ai: true,
    status: 'PENDING',
  },
  { id: 4, title: '일요일 21시부터 금식', reason: '12월 7일 월요일 건강검진', status: 'PENDING' },
];

export const withStatus = (s: Partial<Record<number, Partial<Brief>>>) =>
  BRIEFINGS.map((b) => ({ ...b, ...s[b.id] }));

export type DayEvent = { id: string; time: string; title: string; manual?: boolean };

export const TODAY_EVENTS: DayEvent[] = [
  { id: 'e1', time: '10:00', title: '팀 회의' },
  { id: 'e2', time: '19:00', title: '강현이랑 저녁 · 홍대입구역', manual: true },
];

export const NAGS = {
  gentle: '분리수거 오늘이야. 저녁 약속 가기 전에 내놓고 가면 마음 편할 거야.',
  careful:
    '오늘 할 일 4개 중 2개가 우선이야. 분리수거는 19시 약속 전에, 우산은 현관에 미리 꺼내 두자.',
  cheerful: '분리수거 봉투가 오늘 외출하고 싶대. 약속 가기 전에 같이 데리고 나가줘!',
  practical: '오늘 분리수거 배출일. 18시 전 처리.',
} as const;

export const STYLE_NAMES = {
  gentle: '부드러운 안내',
  careful: '꼼꼼형',
  cheerful: '유쾌형',
  practical: '실용형',
} as const;

export type NagStyle = keyof typeof NAGS;

export type RoutineCategory = 'LAUNDRY' | 'CLEANING' | 'RECYCLING' | 'OTHER';

export type RoutineItem = {
  id: number;
  name: string;
  category: RoutineCategory;
  cycleDays: number;
  due: string;
  estimated?: boolean;
  done?: boolean;
  saving?: boolean;
};

export const ROUTINES: RoutineItem[] = [
  { id: 1, name: '분리수거', category: 'RECYCLING', cycleDays: 3, due: '오늘' },
  { id: 2, name: '빨래', category: 'LAUNDRY', cycleDays: 7, due: '오늘', estimated: true },
  { id: 3, name: '화장실 청소', category: 'CLEANING', cycleDays: 14, due: '내일' },
  { id: 4, name: '냉장고 정리', category: 'OTHER', cycleDays: 14, due: '12월 7일' },
  { id: 5, name: '수건 교체', category: 'LAUNDRY', cycleDays: 3, due: '내일', estimated: true },
  { id: 6, name: '이불 빨래', category: 'LAUNDRY', cycleDays: 30, due: '12월 10일', estimated: true },
  { id: 7, name: '화분 물 주기', category: 'OTHER', cycleDays: 5, due: '12월 6일' },
];

export const cycleLabel = (days?: number) =>
  days == null ? '주기 알아가는 중' : days === 1 ? '매일' : `${days}일마다`;

export type MonthDay = { events: DayEvent[]; chores: string[] };

export const MONTH: Record<number, MonthDay> = {
  1: { events: [], chores: ['분리수거'] },
  4: { events: TODAY_EVENTS, chores: ['분리수거', '빨래'] },
  5: { events: [{ id: 'e3', time: '13:00', title: '자전거 수리 맡기기 · 동네 자전거포', manual: true }], chores: ['화장실 청소', '수건 교체'] },
  6: { events: [], chores: ['화분 물 주기'] },
  7: { events: [{ id: 'e4', time: '08:30', title: '건강검진' }], chores: ['냉장고 정리', '분리수거'] },
  10: { events: [{ id: 'e5', time: '18:00', title: '관리비 납부 마감' }], chores: ['이불 빨래', '분리수거'] },
  11: { events: [], chores: ['빨래', '화분 물 주기'] },
  13: { events: [{ id: 'e6', time: '12:00', title: '엄마 생신' }], chores: [] },
  19: { events: [{ id: 'e7', time: '15:00', title: '집주인 계약 연장 통화' }], chores: [] },
};

export type ShopItem = {
  id: number;
  name: string;
  quantity: string;
  source: 'RECIPE' | 'MANUAL';
  sourceName?: string;
  checked?: boolean;
  saving?: boolean;
};

export const SHOPPING: ShopItem[] = [
  { id: 1, name: '돼지고기 앞다리살', quantity: '300g', source: 'RECIPE', sourceName: '엄마 김치찌개' },
  { id: 2, name: '두부', quantity: '1모', source: 'RECIPE', sourceName: '엄마 김치찌개' },
  { id: 3, name: '대파', quantity: '1단', source: 'RECIPE', sourceName: '엄마 김치찌개' },
  { id: 4, name: '계란', quantity: '10구', source: 'MANUAL' },
  { id: 5, name: '우유', quantity: '900ml', source: 'MANUAL', checked: true },
  { id: 6, name: '종량제 봉투 20L', quantity: '10매', source: 'MANUAL' },
  { id: 7, name: '세탁 세제', quantity: '리필 1개', source: 'MANUAL' },
  { id: 8, name: '휴지', quantity: '30롤', source: 'MANUAL', checked: true },
];

export const PANTRY = [
  { name: '김치', reason: '김치찌개에 필요해요' },
  { name: '고춧가루', reason: '김치찌개에 필요해요' },
  { name: '참기름', reason: '지난달 구매 · 남았을까요?' },
];

export type NotiKind = 'CARE' | 'ROUTINE' | 'FAMILY' | 'AI';

export type Noti = {
  id: number;
  group: '오늘' | '어제' | '이번 주' | '이전';
  kind: NotiKind;
  title: string;
  body: string;
  time: string;
  read?: boolean;
};

export const NOTIS: Noti[] = [
  {
    id: 1,
    group: '오늘',
    kind: 'CARE',
    title: '15시부터 비가 와요',
    body: '저녁 약속 갈 때 우산 챙겨. 현관에 미리 꺼내 두자.',
    time: '오전 8:00',
  },
  {
    id: 2,
    group: '오늘',
    kind: 'ROUTINE',
    title: '오늘은 분리수거 배출일',
    body: '금요일 배출이라 약속 가기 전에 내놓으면 돼요.',
    time: '오전 8:00',
  },
  {
    id: 3,
    group: '오늘',
    kind: 'FAMILY',
    title: '문강현님이 댓글을 남겼어요',
    body: '"다음에 해줘" · 김치찌개 글',
    time: '오전 7:42',
  },
  {
    id: 4,
    group: '어제',
    kind: 'FAMILY',
    title: '엄마가 노하우 저장에 동의했어요',
    body: '패딩 세탁 방법이 가족 노하우에 저장됐어요.',
    time: '오후 9:10',
    read: true,
  },
  {
    id: 5,
    group: '어제',
    kind: 'ROUTINE',
    title: '빨래 돌린 지 7일째예요',
    body: '아직 괜찮으면 내일로 미뤄도 돼요.',
    time: '오후 7:30',
    read: true,
  },
  {
    id: 6,
    group: '이번 주',
    kind: 'AI',
    title: '아빠 AI 인터뷰가 멈춰 있어요',
    body: '12/20 답함 · 이어하기 알림을 보내볼까요?',
    time: '오후 6:20',
    read: true,
  },
  {
    id: 7,
    group: '이번 주',
    kind: 'FAMILY',
    title: '엄마가 답장했어요',
    body: '무생채 할 때 물이 많이 나와요',
    time: '오후 8:05',
    read: true,
  },
];
