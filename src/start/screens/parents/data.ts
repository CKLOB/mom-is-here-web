import type { Conversation, Msg } from './chat';

export const Q_WHITE = '흰 옷이 누렇게 변했어';
export const Q_TODAY = '오늘 뭐 해야 돼?';
export const Q_BLANKET = '이불 빨래 주기';
export const Q_RADISH = '무생채 물 안 생기게';
export const Q_FEVER = '열 나고 어지러워';

export const A_WHITE: Extract<Msg, { kind: 'ai' }> = {
  kind: 'ai',
  text: '누렇게 변한 건 땀이랑 피지가 남아서 그래.\n\n**과탄산소다**를 40~50도 따뜻한 물에 풀고 30분 정도 담가 둬. 그다음 평소처럼 세탁하면 돼.\n\n- 색깔 옷이나 울, 실크에는 쓰지 마\n- 고무장갑 꼭 끼고',
  sources: [{ type: 'common', label: '한국소비자원', checked: '25.11' }],
  tasks: [{ title: '흰 옷 따로 빨기', dueHint: '이번 주말' }],
};

export const A_BLANKET: Extract<Msg, { kind: 'ai' }> = {
  kind: 'ai',
  text: '이불 커버는 **1~2주에 한 번**, 이불 속은 계절 바뀔 때 한 번씩 빨면 돼. 햇볕 좋은 날 널어서 바짝 말려.',
  sources: [
    { type: 'common', label: '한국소비자원', checked: '25.11' },
    { type: 'family', label: '가족 노하우 · 생활 습관' },
  ],
  tasks: [{ title: '이불 커버 빨기', dueHint: '2주마다' }],
  askParent: true,
};

export const A_TODAY: Extract<Msg, { kind: 'ai' }> = {
  kind: 'ai',
  text: '오늘은 **분리수거 날**이야. 저녁 8시 전에 내놓으면 돼. 우유팩은 헹궈서 펼쳐 두고.',
};

export const A_FEVER: Extract<Msg, { kind: 'ai' }> = {
  kind: 'ai',
  text: '열이 나고 어지러우면 우선 **물을 충분히 마시고** 누워서 쉬어. 체온을 재 보고 38도가 넘거나 숨쉬기 힘들면 바로 병원에 가야 해.',
  sources: [{ type: 'common', label: '질병관리청', checked: '25.10' }],
  safety: true,
};

export const A_RADISH: Extract<Msg, { kind: 'ai' }> = {
  kind: 'ai',
  text: '무를 채 썰고 **소금에 10분 절여서** 물기를 꼭 짜. 고춧가루로 먼저 색을 입히고 나서 양념해야 물이 덜 생겨.',
  sources: [
    { type: 'family', label: '가족 노하우 · 생활 습관' },
    { type: 'family', label: '가족 노하우 · 말투' },
  ],
};

export const A_CUSTOM: Extract<Msg, { kind: 'ai' }> = {
  kind: 'ai',
  text: '오늘은 **분리수거 날**이야. 저녁 8시 전에 내놓으면 돼. 밥은 챙겨 먹었지?',
};

export const FAIL_NETWORK = '연결이 잠깐 끊겼어요. 질문은 그대로 있어요.';
export const FAIL_BUSY = '질문이 몰려서 잠깐 쉬어야 해요. 조금 뒤에 다시 물어봐 주세요.';

export const CONVERSATIONS: Conversation[] = [
  { title: Q_WHITE, day: '오늘', preview: '누렇게 변한 건 땀이랑 피지가 남아서 그래.' },
  { title: Q_BLANKET, day: '12월 20일', preview: '이불 커버는 1~2주에 한 번, 이불 속은 계절 바뀔 때' },
  { title: Q_RADISH, day: '12월 18일', preview: '무를 채 썰고 소금에 10분 절여서 물기를 꼭 짜.' },
  { title: Q_FEVER, day: '12월 15일', preview: '열이 나고 어지러우면 우선 물을 충분히 마시고' },
  { title: Q_TODAY, day: '12월 12일', preview: '오늘은 분리수거 날이야. 저녁 8시 전에 내놓으면 돼.' },
];

export const PERSONAS = ['우리 엄마', '할머니'];
