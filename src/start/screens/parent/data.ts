export type CloneStatus = 'INVITED' | 'CONSENTED' | 'INTERVIEWING' | 'REVIEWING' | 'ACTIVE';

export type CloneCategory = 'LIFESTYLE' | 'ADVICE' | 'EXPRESSION';

export type Letter = {
  id: string;
  from?: string;
  text: string;
  asked: string;
  answer?: string;
};

export type Post = {
  id: string;
  author: string;
  ago: string;
  caption?: string;
  hasImage?: boolean;
};

export type ProfileItem = {
  id: number;
  category: CloneCategory;
  quote: string;
  aiSummary: string;
};

export const ME = '엄마';
export const CHILD = '지민';

export const WAITING: Letter[] = [
  { id: '31', from: CHILD, text: '흰 옷이 누렇게 변했어', asked: '12월 21일' },
  { id: '29', from: CHILD, text: '이불 빨래 주기', asked: '12월 19일' },
  { id: '27', from: CHILD, text: '무생채 물 안 생기게', asked: '12월 18일' },
];

export const ANSWERED: Letter[] = [
  {
    id: '22',
    from: CHILD,
    text: '오늘 뭐 해야 돼?',
    asked: '12월 15일',
    answer: '분리수거는 화요일이랑 금요일이야. 전날 밤에 내놔.',
  },
  {
    id: '18',
    from: CHILD,
    text: '열 나고 어지러워',
    asked: '12월 12일',
    answer: '밥은 거르지 말고, 모르는 거 있으면 전화해.',
  },
];

export const POSTS: Post[] = [
  { id: 'p2', author: CHILD, ago: '2시간 전', caption: '무생채 물 안 생기게 성공했어', hasImage: true },
  { id: 'p1', author: CHILD, ago: '어제', caption: '이불 빨래 했어' },
];

export const PENDING_RECIPES = [
  { id: 'r1', title: '된장찌개' },
  { id: 'r2', title: '무생채' },
];

export const INTERVIEW: { no: number; category: CloneCategory; question: string }[] = [
  { no: 1, category: 'LIFESTYLE', question: '집안일(빨래, 청소, 정리)을 할 때 꼭 지키는 방법이 있나요?' },
  { no: 2, category: 'LIFESTYLE', question: '장보기나 식사를 챙길 때 어떤 원칙이 있나요?' },
  { no: 3, category: 'ADVICE', question: '자녀가 혼자 살면서 꼭 알았으면 하는 생활 지식은 무엇인가요?' },
  { no: 4, category: 'ADVICE', question: '자녀가 아프거나 힘들 때 해 주고 싶은 조언은 무엇인가요?' },
  { no: 5, category: 'EXPRESSION', question: '자녀에게 자주 하는 말이나 잔소리가 있나요?' },
  { no: 6, category: 'EXPRESSION', question: '자녀를 칭찬하거나 응원할 때 어떻게 말하나요?' },
];

export const PROFILE: ProfileItem[] = [
  {
    id: 1,
    category: 'LIFESTYLE',
    quote: '보일러는 끄지 말고 외출 모드로 해 두고 나가.',
    aiSummary: '외출할 때 보일러를 외출 모드로 둬요',
  },
  {
    id: 2,
    category: 'LIFESTYLE',
    quote: '분리수거는 화요일이랑 금요일이야. 전날 밤에 내놔.',
    aiSummary: '분리수거 요일을 미리 챙겨요',
  },
  {
    id: 3,
    category: 'ADVICE',
    quote: '자전거 체인은 체인 오일만 바르고 겉은 닦아내.',
    aiSummary: '체인에는 전용 오일만 써요',
  },
  {
    id: 4,
    category: 'ADVICE',
    quote: '밥은 거르지 말고, 모르는 거 있으면 전화해.',
    aiSummary: '끼니를 거르지 말라고 해요',
  },
  {
    id: 5,
    category: 'EXPRESSION',
    quote: '오늘 오후에 비 온대. 나갈 때 우산 챙겨.',
    aiSummary: '날씨를 보고 미리 챙겨줘요',
  },
];

export const VOICE_SAMPLE =
  '아무 기름이나 바르면 먼지 붙어서 더 망가져. 자전거 가게에서 체인 오일 사서, 헝겊으로 닦고 조금씩 발라. 다 바르고 겉에 남은 건 꼭 닦아내.';

export const withGa = (name: string): string => {
  const code = name.trim().charCodeAt(name.trim().length - 1);
  const hasFinal = code >= 0xac00 && code <= 0xd7a3 && (code - 0xac00) % 28 !== 0;
  return `${name}${hasFinal ? '이' : '가'}`;
};
