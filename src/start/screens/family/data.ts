export type Person = {
  id: string;
  memberId: number;
  name: string;
  relation: string;
  status: 'connected' | 'invited';
  clone?: 'active' | 'interview' | 'none';
  perms: { feed: boolean; ask: boolean; knowhow: boolean };
  since: string;
};

export const PEOPLE: Person[] = [
  {
    id: 'u1',
    memberId: 1,
    name: '엄마',
    relation: '부모',
    status: 'connected',
    clone: 'active',
    perms: { feed: true, ask: true, knowhow: true },
    since: '2026.04.12',
  },
  {
    id: 'u2',
    memberId: 2,
    name: '아빠',
    relation: '부모',
    status: 'connected',
    clone: 'interview',
    perms: { feed: true, ask: true, knowhow: true },
    since: '2026.04.12',
  },
  {
    id: 'u3',
    memberId: 3,
    name: '문강현',
    relation: '형제자매',
    status: 'connected',
    perms: { feed: true, ask: false, knowhow: false },
    since: '2026.06.03',
  },
  {
    id: 'u4',
    memberId: 4,
    name: '문강현',
    relation: '친구',
    status: 'invited',
    perms: { feed: true, ask: false, knowhow: false },
    since: '2026.12.03',
  },
];

export const PARENTS = PEOPLE.filter((p) => p.relation === '부모');
export const CONNECTED = PEOPLE.filter((p) => p.status === 'connected' && p.perms.feed);

export type Question = {
  id: string;
  to: string;
  text: string;
  status: 'waiting' | 'answered';
  asked: string;
  answer?: string;
  addedToFamily?: boolean;
};

export const QUESTIONS: Question[] = [
  {
    id: 'q1',
    to: '엄마',
    text: '무생채 할 때 무에서 물 너무 많이 나오는데 어떻게 해?',
    status: 'answered',
    asked: '12월 2일',
    answer: '소금에 10분 절였다가 물기 꽉 짜고 양념해. 식초는 마지막에.',
    addedToFamily: false,
  },
  {
    id: 'q2',
    to: '아빠',
    text: '자전거 체인에서 소리 나는데 기름 아무거나 발라도 돼?',
    status: 'waiting',
    asked: '오늘 오전',
  },
  {
    id: 'q3',
    to: '엄마',
    text: '패딩 세탁기에 돌려도 돼?',
    status: 'answered',
    asked: '11월 28일',
    answer: '울 코스, 중성세제, 지퍼 다 잠그고. 말릴 때 테니스공 넣고 두드려.',
    addedToFamily: true,
  },
];

export const DATE: Record<string, string> = {
  '12월 2일': '2026.12.02',
  '11월 28일': '2026.11.28',
  '오늘 오전': '2026.12.04',
  방금: '2026.12.04',
  오늘: '2026.12.04',
};

export type Post = {
  id: string;
  author: string;
  mine: boolean;
  ago: string;
  caption: string;
  hasImage: boolean;
  targets: number[];
};

export const POSTS: Post[] = [
  {
    id: 'f1',
    author: '나',
    mine: true,
    ago: '어제',
    caption: '엄마 레시피로 김치찌개 처음 성공! 김치가 덜 시어서 식초 반 숟갈 넣었어.',
    hasImage: true,
    targets: [1, 2, 3],
  },
  {
    id: 'f2',
    author: '엄마',
    mine: false,
    ago: '12월 2일',
    caption: '베란다 국화 폈다. 너 이사 간 집에도 화분 하나 들여.',
    hasImage: true,
    targets: [],
  },
  {
    id: 'f3',
    author: '나',
    mine: true,
    ago: '11월 29일',
    caption: '처음으로 이불 빨래 함. 건조기 없이 말리는 데 이틀 걸림…',
    hasImage: false,
    targets: [1],
  },
];

export const audienceOf = (post: Post) => {
  const names = post.targets
    .map((id) => PEOPLE.find((p) => p.memberId === id)?.name)
    .filter((n): n is string => !!n);
  return names.length ? names.join(', ') : `${post.targets.length}명`;
};

export type CloneStatus =
  | 'INVITED'
  | 'CONSENTED'
  | 'INTERVIEWING'
  | 'REVIEWING'
  | 'ACTIVE'
  | 'RELEASED';
export type ParentLabel = 'MOM' | 'DAD';
export type Clone = { id: number; parentLabel: ParentLabel; status: CloneStatus };

export const parentName = (label: ParentLabel) => (label === 'DAD' ? '아빠' : '엄마');

export const CLONE_STATUS: Record<CloneStatus, { label: string; step: number }> = {
  INVITED: { label: '동의 기다리는 중', step: 1 },
  CONSENTED: { label: '인터뷰 전', step: 2 },
  INTERVIEWING: { label: '인터뷰 중', step: 2 },
  REVIEWING: { label: '프로필 검토 중', step: 3 },
  ACTIVE: { label: '활성', step: 5 },
  RELEASED: { label: '해제됨', step: 0 },
};

export const CLONES: Clone[] = [
  { id: 1, parentLabel: 'MOM', status: 'ACTIVE' },
  { id: 2, parentLabel: 'DAD', status: 'INTERVIEWING' },
];

export const cloneSteps = [
  { key: 'invite', title: '초대·동의', desc: '부모가 초대를 수락하고 이용 범위에 동의해요' },
  {
    key: 'interview',
    title: 'AI 인터뷰',
    desc: '생활 방식, 자주 하는 조언, 말투를 질문으로 정리해요',
  },
  { key: 'review', title: '프로필 검토', desc: '분석된 내용을 부모가 직접 보고 고치거나 지워요' },
  { key: 'active', title: '활성화', desc: '승인된 내용만 답변에 쓰여요' },
];

export const INVITE_PARENT_LINK = 'https://mom-is-here-web.vercel.app/invite/K7Q2M9XA?type=parent';
export const INVITE_FRIEND_LINK = 'https://mom-is-here-web.vercel.app/invite/P4N8W2LE?type=friend';
