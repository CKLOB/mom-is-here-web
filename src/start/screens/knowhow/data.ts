import type { IllustName } from '../../ui';

export type KnowledgeCategory = 'COOKING' | 'LAUNDRY' | 'CLEANING' | 'HOUSING' | 'GROCERY';

export const KNOWLEDGE_LABEL: Record<KnowledgeCategory, string> = {
  COOKING: '요리',
  LAUNDRY: '세탁',
  CLEANING: '청소',
  HOUSING: '주거',
  GROCERY: '장보기',
};

export const CAT_ART: Record<KnowledgeCategory, IllustName> = {
  COOKING: 'pot',
  LAUNDRY: 'shirt',
  CLEANING: 'spray',
  HOUSING: 'house',
  GROCERY: 'basket',
};

export type KnowledgeDoc = {
  id: number;
  category: KnowledgeCategory;
  title: string;
  body: string;
  sourceName: string;
  lastVerifiedAt: string;
};

export const DOCS: KnowledgeDoc[] = [
  {
    id: 1,
    category: 'LAUNDRY',
    title: '흰 옷이 누렇게 변했을 때',
    body: '과탄산소다로 불렸다가 세탁기에 돌리면 대부분 돌아와요.\n\n라벨부터 확인해요. 울·실크는 과탄산소다를 쓰면 상해요. 면·폴리 소재인지 확인해요.\n\n40~60℃ 물 4L에 과탄산소다 2스푼을 완전히 녹여요.\n\n옷이 물에 다 잠기게 눌러 두세요. 1시간을 넘기지 않아요.\n\n가볍게 헹구고 세탁기에 넣어 일반 코스로 돌려요.',
    sourceName: '한국소비자원 생활정보',
    lastVerifiedAt: '2026-10-14',
  },
  {
    id: 2,
    category: 'CLEANING',
    title: '욕실 실리콘 곰팡이 지우기',
    body: '락스 젤을 바르고 랩으로 덮어 두는 게 핵심이에요.\n\n창문을 열고 환풍기를 켜요. 다른 세제와 절대 섞지 않아요.\n\n곰팡이 핀 실리콘 줄을 따라 제거제를 발라요.\n\n키친타월을 올리고 랩으로 덮어 2시간 둬요.\n\n충분히 헹군 뒤 마른 수건으로 물기를 닦아요.',
    sourceName: '질병관리청 실내환경 안내',
    lastVerifiedAt: '2026-08-21',
  },
  {
    id: 3,
    category: 'HOUSING',
    title: '헷갈리는 분리수거 품목 정리',
    body: '컵라면 용기, 아이스팩, 영수증처럼 헷갈리는 것만 모았어요.\n\n컵라면 용기는 씻어서 말리면 플라스틱 또는 스티로폼, 기름이 안 지워지면 일반쓰레기.\n\n영수증은 감열지라 재활용이 안 돼요. 일반쓰레기로.',
    sourceName: '환경부 분리배출 가이드',
    lastVerifiedAt: '2026-11-03',
  },
  {
    id: 4,
    category: 'GROCERY',
    title: '자취 첫 장보기 체크리스트',
    body: '처음엔 오래가는 기본 양념부터. 신선식품은 3일치만.',
    sourceName: '식품의약품안전처 식생활 정보',
    lastVerifiedAt: '2026-09-10',
  },
  {
    id: 5,
    category: 'HOUSING',
    title: '전기요금 아끼는 겨울 난방',
    body: '보일러는 외출 모드, 문풍지와 러그로 체감 온도를 올려요.',
    sourceName: '한국에너지공단',
    lastVerifiedAt: '2026-11-18',
  },
  {
    id: 6,
    category: 'COOKING',
    title: '김치찌개 끓일 때 설탕 반 숟갈',
    body: '신김치의 신맛을 설탕 반 숟갈이 잡아 줘요.',
    sourceName: '식품의약품안전처 식생활 정보',
    lastVerifiedAt: '2026-12-06',
  },
];

export type Ingredient = { name: string; qty: string; have: boolean };

export type Recipe = {
  id: string;
  title: string;
  by: string;
  minutes: number;
  serves: string;
  ingredients: Ingredient[];
  steps: string[];
  memo?: string;
  source: { type: 'common' | 'family' | 'community'; label: string; checked?: string };
};

const family = (r: Omit<Recipe, 'by' | 'minutes' | 'serves' | 'source'>): Recipe => ({
  ...r,
  by: '가족',
  minutes: 0,
  serves: '',
  source: { type: 'family', label: '가족 레시피' },
});

export const RECIPES: Recipe[] = [
  family({
    id: 'f1',
    title: '엄마 김치찌개',
    ingredients: [
      { name: '신김치', qty: '1/4포기', have: false },
      { name: '돼지고기 앞다리살', qty: '300g', have: false },
      { name: '두부', qty: '1/2모', have: false },
      { name: '대파', qty: '1/2대', have: false },
      { name: '고춧가루', qty: '1큰술', have: false },
      { name: '설탕', qty: '1/2작은술', have: false },
    ],
    steps: [
      '냄비에 기름 조금 두르고 돼지고기를 먼저 볶아.',
      '고기 겉이 하얘지면 김치 넣고 5분 더 볶아. 여기서 설탕 조금.',
      '물 2컵 붓고 센 불에서 끓으면 중불로 15분.',
      '두부, 대파 넣고 5분만 더. 간은 김치 국물로 맞춰.',
    ],
    memo: '김치가 덜 시었으면 식초 반 숟갈. 이건 외할머니 방식이야.\n조리 시간 30분',
  }),
  family({
    id: 'f2',
    title: '아빠 계란말이',
    ingredients: [
      { name: '계란', qty: '4개', have: false },
      { name: '당근', qty: '1/4개', have: false },
      { name: '쪽파', qty: '2대', have: false },
    ],
    steps: [
      '계란 풀고 다진 채소, 소금 넣어 섞기.',
      '약불 팬에 1/3만 붓고 반쯤 익으면 말기.',
      '남은 계란 나눠 부으며 같은 방법으로 말기.',
    ],
    memo: '불은 무조건 약불. 급하면 다 탄다.\n조리 시간 15분',
  }),
];

export type PendingRecipe = { id: number; title: string; mine: boolean };

export const PENDING: PendingRecipe[] = [
  { id: 11, title: '아빠 된장찌개', mine: false },
  { id: 12, title: '간장 계란밥', mine: true },
];

export type Tip = {
  id: string;
  author: string;
  title: string;
  body: string;
  category: string;
  saves: number;
  verified: boolean;
  saved?: boolean;
};

const tip = (t: Omit<Tip, 'author' | 'saves'>): Tip => ({ ...t, author: '자취 사용자', saves: 0 });

export const TIPS: Tip[] = [
  tip({
    id: 't1',
    title: '양파 썰 때 눈 안 매운 법',
    body: '썰기 전에 10분 냉장고에 넣어 두면 훨씬 덜 매워요. 칼이 잘 들면 더 좋아요.',
    category: '요리',
    verified: true,
    saved: true,
  }),
  tip({
    id: 't2',
    title: '빨래 냄새는 세탁조 청소부터',
    body: '한 달에 한 번 세탁조 클리너 돌리니까 쉰내가 사라졌어요.',
    category: '세탁',
    verified: true,
  }),
  tip({
    id: 't3',
    title: '밥은 한 번에 지어서 냉동',
    body: '1공기씩 랩으로 싸서 얼려두고 전자레인지 2분. 평일 저녁이 편해져요.',
    category: '요리',
    verified: false,
  }),
  tip({
    id: 't4',
    title: '배수구 냄새엔 베이킹소다+식초',
    body: '베이킹소다 반 컵 넣고 식초 한 컵, 30분 뒤 뜨거운 물. 일주일에 한 번.',
    category: '청소',
    verified: false,
  }),
];

export type MyTip = {
  id: number;
  title: string;
  body: string;
  category: string;
  status: 'review' | 'posted' | 'hidden';
  when: string;
  reason?: string;
  saves: number;
};

export const MY_TIPS: MyTip[] = [
  {
    id: 1,
    title: '원룸 결로엔 가구를 벽에서 띄우기',
    body: '벽에서 5cm만 띄워도 곰팡이가 덜 생겨요.',
    category: '주거',
    status: 'review',
    when: '어제',
    saves: 0,
  },
  {
    id: 2,
    title: '수건 쉰내는 식초 한 컵',
    body: '헹굼 단계에 식초 한 컵 넣으면 냄새가 빠져요.',
    category: '세탁',
    status: 'posted',
    when: '11월 20일',
    saves: 41,
  },
  {
    id: 3,
    title: '우리 동네 분리수거 요일 정리',
    body: '○○빌라 앞은 화·금 저녁 8시 이후에 내놓으면 돼요.',
    category: '주거',
    status: 'hidden',
    when: '11월 29일',
    reason: '사는 곳을 알 수 있는 내용이 있어서 숨겼어요',
    saves: 0,
  },
];

export type GuideItem = { id: number; content: string; checked: boolean };

export type Guide = {
  id: number;
  title: string;
  routineTaskId?: number;
  supplies: GuideItem[];
  steps: GuideItem[];
  checklist: GuideItem[];
  sources: { title: string; category: string; sourceName: string }[];
};

const items = (start: number, list: string[], done = 0): GuideItem[] =>
  list.map((content, i) => ({ id: start + i, content, checked: i < done }));

const SUPPLIES = ['과탄산소다 2스푼', '40~60℃ 물', '대야', '고무장갑'];
const STEPS = [
  '라벨부터 확인해요. 울·실크는 과탄산소다를 쓰면 상해요.',
  '40~60℃ 물 4L에 과탄산소다 2스푼을 완전히 녹여요.',
  '옷이 물에 다 잠기게 눌러 두세요. 1시간을 넘기지 않아요.',
  '가볍게 헹구고 세탁기에 넣어 일반 코스로 돌려요.',
];
const CHECKLIST = ['누런 기가 빠졌는지 밝은 곳에서 확인', '대야와 고무장갑 헹궈 말리기'];

export const makeGuide = (supplies = 0, steps = 0, checklist = 0, routine = false): Guide => ({
  id: 101,
  title: '흰 옷이 누렇게 변했을 때',
  routineTaskId: routine ? 7 : undefined,
  supplies: items(1, SUPPLIES, supplies),
  steps: items(11, STEPS, steps),
  checklist: items(21, CHECKLIST, checklist),
  sources: [
    { title: '흰 옷이 누렇게 변했을 때', category: '세탁', sourceName: '한국소비자원 생활정보' },
    { title: '빨래 냄새는 세탁조 청소부터', category: '세탁', sourceName: '한국소비자원 생활정보' },
  ],
});

export const MY_GUIDES = [
  { title: '흰 옷이 누렇게 변했을 때', done: 3, total: 10 },
  { title: '욕실 실리콘 곰팡이 지우기', done: 0, total: 9 },
];

export const ROUTINE_CATEGORIES = [
  ['LAUNDRY', '빨래'],
  ['CLEANING', '청소'],
  ['RECYCLING', '분리수거'],
  ['OTHER', '기타'],
] as const;

export const CYCLE_DAYS = [1, 3, 7, 14, 30] as const;

export const cycleLabel = (days: number) => (days === 1 ? '매일' : `${days}일마다`);

export type Amount = { name: string; quantity?: number; unit?: string };

export type Recommendation = {
  source: 'FAMILY' | 'COMMON';
  title: string;
  ingredients: Amount[];
  missingIngredients: Amount[];
  steps: string[];
};

export const amountLabel = (a: Amount) =>
  [a.name, a.quantity != null ? String(a.quantity) + (a.unit ?? '') : (a.unit ?? '')]
    .filter(Boolean)
    .join(' ');

export const RECOMMENDATIONS: Recommendation[] = [
  {
    source: 'FAMILY',
    title: '아빠 계란말이',
    ingredients: [
      { name: '계란', quantity: 4, unit: '개' },
      { name: '당근', quantity: 1, unit: '개' },
      { name: '소금', unit: '한 꼬집' },
    ],
    missingIngredients: [{ name: '당근', quantity: 1, unit: '개' }],
    steps: [
      '계란 풀고 다진 채소, 소금 넣어 섞기.',
      '약불 팬에 1/3만 붓고 반쯤 익으면 말기.',
      '남은 계란 나눠 부으며 같은 방법으로 말기.',
    ],
  },
  {
    source: 'COMMON',
    title: '간장 계란밥',
    ingredients: [
      { name: '밥', quantity: 1, unit: '공기' },
      { name: '계란', quantity: 1, unit: '개' },
      { name: '간장', quantity: 1, unit: '큰술' },
    ],
    missingIngredients: [
      { name: '밥', quantity: 1, unit: '공기' },
      { name: '간장', quantity: 1, unit: '큰술' },
    ],
    steps: ['계란 프라이를 반숙으로 부쳐요.', '따뜻한 밥 위에 올리고 간장, 참기름을 둘러요.'],
  },
];
