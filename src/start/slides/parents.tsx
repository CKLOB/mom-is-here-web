import {
  CallFailed,
  CallIdle,
  CallLive,
  CallSummary,
  MAX_DURATION_NOTICE,
} from '../screens/parents/ai-call';
import {
  HistorySheet,
  ParentsScreen,
  ReportSheet,
  VoiceConsentSheet,
} from '../screens/parents/chat';
import {
  A_BLANKET,
  A_CUSTOM,
  A_FEVER,
  A_RADISH,
  A_TODAY,
  A_WHITE,
  CONVERSATIONS,
  FAIL_BUSY,
  FAIL_NETWORK,
  PERSONAS,
  Q_BLANKET,
  Q_FEVER,
  Q_RADISH,
  Q_TODAY,
  Q_WHITE,
} from '../screens/parents/data';
import { PermissionSheet } from '../screens/sheets';

import type { Slide } from './types';

const me = (text: string) => ({ kind: 'me' as const, text });
const WHITE = [me(Q_WHITE), A_WHITE];
const CALL_TARGETS = ['AI 엄마', 'AI 아빠'];
const ALL_TARGETS = ['AI 엄마', 'AI 아빠', '엄마 클론', ...PERSONAS];
const SUMMARY =
  '흰 옷이 누렇게 변한 일과 이불 빨래 주기를 이야기했어요. 이번 주말에 흰 옷을 따로 빨고, 이불 커버는 2주마다 빨기로 했어요.';
const CANDIDATES = [
  { title: '흰 옷 따로 빨기', dueHint: '이번 주말' },
  { title: '이불 커버 빨기', dueHint: '2주마다' },
  { title: '분리수거 내놓기' },
];

export const PARENTS_SLIDES: Slide[] = [
  { id: 'parents-empty', title: '엄빠 AI · 첫 화면', render: () => <ParentsScreen /> },
  {
    id: 'parents-loading',
    title: '엄빠 AI · 지난 대화 불러오는 중',
    render: () => <ParentsScreen loading />,
  },
  {
    id: 'parents-load-error',
    title: '엄빠 AI · 지난 대화 불러오기 실패',
    render: () => <ParentsScreen loadError />,
  },
  {
    id: 'parents-typing',
    title: '엄빠 AI · 질문 입력 중',
    render: () => <ParentsScreen text={Q_WHITE} />,
  },
  {
    id: 'parents-sending',
    title: '엄빠 AI · 답을 기다리는 중',
    render: () => <ParentsScreen chat={[me(Q_WHITE)]} typing />,
  },
  {
    id: 'parents-answer',
    title: '엄빠 AI · 답변과 출처',
    render: () => <ParentsScreen chat={WHITE} />,
  },
  {
    id: 'parents-answer-tasks',
    title: '엄빠 AI · 루틴 제안과 부모님께 묻기',
    render: () => (
      <ParentsScreen
        stickBottom
        chat={[...WHITE, me(Q_BLANKET), { ...A_BLANKET, feedback: 'up' }]}
      />
    ),
  },
  {
    id: 'parents-health',
    title: '엄빠 AI · 건강 질문 안전 안내',
    render: () => <ParentsScreen stickBottom chat={[me(Q_FEVER), A_FEVER]} />,
  },
  {
    id: 'parents-failed',
    title: '엄빠 AI · 답을 못 가져옴',
    render: () => (
      <ParentsScreen chat={[me(Q_TODAY), { kind: 'failed', reason: FAIL_NETWORK }]} />
    ),
  },
  {
    id: 'parents-failed-busy',
    title: '엄빠 AI · 질문이 몰림',
    render: () => (
      <ParentsScreen
        stickBottom
        chat={[...WHITE, me(Q_BLANKET), { kind: 'failed', reason: FAIL_BUSY }]}
      />
    ),
  },
  {
    id: 'parents-long',
    title: '엄빠 AI · 긴 대화',
    render: () => (
      <ParentsScreen
        stickBottom
        chat={[...WHITE, me(Q_BLANKET), A_BLANKET, me(Q_TODAY), A_TODAY, me(Q_FEVER), A_FEVER]}
      />
    ),
  },
  {
    id: 'parents-report',
    title: '엄빠 AI · 아쉬운 점 신고 시트',
    render: () => <ParentsScreen chat={WHITE} overlay={<ReportSheet />} />,
  },
  {
    id: 'parents-report-picked',
    title: '엄빠 AI · 신고 이유 선택',
    render: () => (
      <ParentsScreen
        chat={WHITE}
        overlay={<ReportSheet picked={['사실과 달라요', '위험할 수 있어요']} />}
      />
    ),
  },
  {
    id: 'parents-voice-consent',
    title: '엄빠 AI · 음성 동의 시트',
    render: () => <ParentsScreen overlay={<VoiceConsentSheet />} />,
  },
  {
    id: 'parents-mic-permission',
    title: '엄빠 AI · 마이크 권한 안내',
    render: () => <ParentsScreen overlay={<PermissionSheet perm="mic" />} />,
  },
  {
    id: 'parents-voice-idle',
    title: '엄빠 AI · 음성 모드 대기',
    render: () => <ParentsScreen voice="idle" />,
  },
  {
    id: 'parents-voice-listening',
    title: '엄빠 AI · 음성 듣는 중',
    render: () => <ParentsScreen voice="listening" />,
  },
  {
    id: 'parents-voice-transcribing',
    title: '엄빠 AI · 음성을 글로 바꾸는 중',
    render: () => <ParentsScreen voice="transcribing" />,
  },
  {
    id: 'parents-voice-speaking',
    title: '엄빠 AI · 답변 읽어주는 중',
    render: () => (
      <ParentsScreen
        voice="idle"
        chat={[me(Q_WHITE), { ...A_WHITE, speaking: '기본 합성 음성으로 읽는 중' }]}
      />
    ),
  },
  {
    id: 'parents-voice-noconsent',
    title: '엄빠 AI · 음성 동의 꺼짐',
    render: () => <ParentsScreen voice="noconsent" />,
  },
  {
    id: 'parents-mom-off',
    title: '엄빠 AI · 켜진 부모 클론 없음',
    render: () => <ParentsScreen persona="mom" />,
  },
  {
    id: 'parents-mom-clone',
    title: '엄빠 AI · 엄마 클론 대화',
    render: () => (
      <ParentsScreen
        persona="mom"
        momOn
        voice="idle"
        chat={[
          me(Q_RADISH),
          { ...A_RADISH, speaking: '엄마 목소리를 본뜬 합성 음성으로 읽는 중' },
        ]}
      />
    ),
  },
  {
    id: 'parents-custom-none',
    title: '엄빠 AI · 만든 AI 엄마 없음',
    render: () => <ParentsScreen persona="custom" text={Q_TODAY} />,
  },
  {
    id: 'parents-custom',
    title: '엄빠 AI · 내가 만든 AI 엄마와 대화',
    render: () => (
      <ParentsScreen persona="custom" personas={PERSONAS} chat={[me(Q_TODAY), A_CUSTOM]} />
    ),
  },
  {
    id: 'parents-history',
    title: '엄빠 AI · 지난 대화 시트',
    render: () => <ParentsScreen chat={WHITE} overlay={<HistorySheet items={CONVERSATIONS} />} />,
  },
  {
    id: 'parents-history-empty',
    title: '엄빠 AI · 지난 대화 없음',
    render: () => <ParentsScreen overlay={<HistorySheet state="empty" />} />,
  },
  {
    id: 'parents-call-idle',
    title: 'AI 통화 · 통화 상대 고르기',
    render: () => <CallIdle targets={CALL_TARGETS} />,
  },
  {
    id: 'parents-call-idle-targets',
    title: 'AI 통화 · 클론과 만든 엄마까지',
    render: () => <CallIdle targets={ALL_TARGETS} picked={2} />,
  },
  {
    id: 'parents-call-connecting',
    title: 'AI 통화 · 연결 중',
    render: () => <CallLive label="AI 엄마" phase="connecting" />,
  },
  {
    id: 'parents-call-live',
    title: 'AI 통화 · 듣고 있어요',
    render: () => <CallLive label="AI 엄마" phase="live" />,
  },
  {
    id: 'parents-call-muted',
    title: 'AI 통화 · 음소거',
    render: () => <CallLive label="AI 엄마" phase="live" muted />,
  },
  {
    id: 'parents-call-notice',
    title: 'AI 통화 · 최대 시간 안내',
    render: () => (
      <CallLive label="우리 엄마" phase="live" persona notice={MAX_DURATION_NOTICE} />
    ),
  },
  {
    id: 'parents-call-ending',
    title: 'AI 통화 · 통화 정리 중',
    render: () => <CallLive label="AI 엄마" phase="ending" />,
  },
  {
    id: 'parents-call-summary',
    title: 'AI 통화 · 통화 요약과 작업 제안',
    render: () => <CallSummary summary={SUMMARY} candidates={CANDIDATES} registered={[0]} />,
  },
  {
    id: 'parents-call-register',
    title: 'AI 통화 · 생활 작업 등록 시트',
    render: () => (
      <CallSummary
        summary={SUMMARY}
        candidates={CANDIDATES}
        registered={[0]}
        draft={{ hint: '2주마다', name: '이불 커버 빨기', category: 'LAUNDRY', cycle: 14 }}
      />
    ),
  },
  {
    id: 'parents-call-summary-limit',
    title: 'AI 통화 · 최대 시간으로 끝남',
    render: () => <CallSummary endedByLimit />,
  },
  {
    id: 'parents-call-failed',
    title: 'AI 통화 · 마이크 권한 없어 실패',
    render: () => <CallFailed error="마이크 권한이 필요해요. 설정에서 허용해 주세요." />,
  },
];
