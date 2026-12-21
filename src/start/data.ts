export type StyleId = 'gentle' | 'careful' | 'cheerful' | 'practical';

export const styles: { id: StyleId; name: string; desc: string; sample: string }[] = [
  {
    id: 'gentle',
    name: '부드러운 안내',
    desc: '다정하게, 부담 없이',
    sample: '오늘 오후에 비 온대. 나갈 때 우산 하나 챙겨 가면 좋겠어.',
  },
  {
    id: 'careful',
    name: '꼼꼼형',
    desc: '빠짐없이 하나씩',
    sample: '오후 3시부터 강수확률 60%야. 우산, 여벌 양말, 휴대폰 충전 확인하자.',
  },
  {
    id: 'cheerful',
    name: '유쾌형',
    desc: '가볍고 재밌게',
    sample: '오늘의 패션 완성템은 우산! 비 맞은 생쥐 모드는 사양할게.',
  },
  {
    id: 'practical',
    name: '실용형',
    desc: '짧고 핵심만',
    sample: '15시 이후 비 60%. 우산 챙기기.',
  },
];

export const terms = [
  {
    id: 'service',
    doc: 'terms',
    label: '서비스 이용약관',
    required: true,
    body: '엄마왔다는 1인 가구의 생활 관리를 돕는 서비스예요. 서비스 안의 정보는 참고용이며, 결제·의료·법률 판단은 앱 밖의 전문 기관을 이용해 주세요.',
  },
  {
    id: 'privacy',
    doc: 'privacy',
    label: '개인정보 수집·이용',
    required: true,
    body: '로그인한 소셜 계정의 회원 번호·이름(이메일은 동의한 경우만), 생활 루틴, 할 일 완료 기록을 수집해 오늘 할 일과 알림을 만드는 데만 써요. AI 답변을 위해 질문과 대화 내용이 AI Hub로, 음성으로 묻거나 들을 때는 음성과 글이 ElevenLabs(미국)로 전달돼요. 탈퇴하면 소셜 계정 연결을 끊고 30일 안에 모두 지워요.',
  },
  {
    id: 'age',
    label: '만 14세 이상이에요',
    required: true,
    body: '만 14세 미만은 보호자 동의 없이 가입할 수 없어요.',
  },
  {
    id: 'ai',
    doc: 'ai-notice',
    label: 'AI 답변 안내 확인',
    required: true,
    body: '엄빠 AI는 AI예요. 실제 부모를 대신하지 않고, 틀릴 수 있어요. 질문과 대화 내용은 답변을 만드는 AI 서비스 업체(AI Hub, 음성은 ElevenLabs)로 전달돼요. 건강·응급 상황은 119나 전문 기관에 먼저 연락해 주세요.',
  },
  {
    id: 'marketing',
    label: '혜택·이벤트 알림 받기',
    required: false,
    body: '새 기능과 이벤트 소식을 알림으로 보내요. 언제든 끌 수 있어요.',
  },
] as const;

export const regions = [
  '서울',
  '부산',
  '대구',
  '인천',
  '광주',
  '대전',
  '울산',
  '세종',
  '경기',
  '강원',
  '충북',
  '충남',
  '전북',
  '전남',
  '경북',
  '경남',
  '제주',
] as const;

export type PermKey = 'mic' | 'calendar' | 'push';
export const permInfo: Record<
  PermKey,
  { title: string; icon: 'microphone' | 'clock' | 'bell'; why: string; without: string }
> = {
  mic: {
    title: '마이크',
    icon: 'microphone',
    why: '음성 질문을 할 때만 써요',
    without: '키보드로 물어볼 수 있어요',
  },
  calendar: {
    title: '캘린더',
    icon: 'clock',
    why: '일정 제목과 시간만 읽어 준비물을 챙겨요',
    without: '일정을 직접 넣을 수 있어요',
  },
  push: {
    title: '알림',
    icon: 'bell',
    why: '할 일 차례, 날씨, 가족 답장을 알려줘요',
    without: '앱을 열면 알림 목록에서 볼 수 있어요',
  },
};
