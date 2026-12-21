import { VOICE_SAMPLE, WAITING } from '../screens/parent/data';
import { ParentHome } from '../screens/parent/home';
import { InterviewFinish, InterviewGate, InterviewQuestion } from '../screens/parent/interview';
import { FILLED, ParentRecipe } from '../screens/parent/recipe';
import { ParentReply, ReplyGate, ReplySent } from '../screens/parent/reply';
import { ParentReview } from '../screens/parent/review';
import { VoiceFlow, VoiceRecord, VoiceResult } from '../screens/parent/voice';

import type { Slide } from './types';

const ONE = WAITING.slice(0, 1);
const TWO = WAITING.slice(0, 2);
const TYPED = '과탄산소다 푼 따뜻한 물에 한 시간 담가 뒀다가 빨아.';

export const PARENT_SLIDES: Slide[] = [
  {
    id: 'parent-home-invited',
    title: '부모님 홈 · 클론 요청 배너와 답장 대기',
    render: () => <ParentHome clone="INVITED" />,
  },
  {
    id: 'parent-home-consent-sheet',
    title: '부모님 홈 · AI 클론 동의 시트',
    render: () => <ParentHome clone="INVITED" sheet="consent" />,
  },
  {
    id: 'parent-home-interviewing',
    title: '부모님 홈 · AI 인터뷰 진행 중',
    render: () => <ParentHome clone="INTERVIEWING" answered={2} waiting={ONE} />,
  },
  {
    id: 'parent-home-interview-done',
    title: '부모님 홈 · 인터뷰 다 답함',
    render: () => <ParentHome clone="INTERVIEWING" answered={6} waiting={TWO} />,
  },
  {
    id: 'parent-home-reviewing',
    title: '부모님 홈 · 프로필 검토 요청',
    render: () => <ParentHome clone="REVIEWING" waiting={TWO} />,
  },
  {
    id: 'parent-home-active-empty',
    title: '부모님 홈 · 클론 켜짐, 답장할 질문 없음',
    render: () => <ParentHome clone="ACTIVE" waiting={[]} />,
  },
  {
    id: 'parent-home-noclone-loading',
    title: '부모님 홈 · 클론 없음, 소식 불러오는 중',
    render: () => <ParentHome waiting={ONE} news="loading" />,
  },
  {
    id: 'parent-home-news-error',
    title: '부모님 홈 · 자녀 소식 오류',
    render: () => <ParentHome clone="ACTIVE" waiting={ONE} news="error" scroll={180} />,
  },
  {
    id: 'parent-home-news-empty',
    title: '부모님 홈 · 공유된 소식 없음',
    render: () => <ParentHome clone="ACTIVE" waiting={ONE} news="empty" scroll={180} />,
  },
  {
    id: 'parent-home-news',
    title: '부모님 홈 · 자녀 소식과 승인 대기 레시피',
    render: () => <ParentHome clone="ACTIVE" waiting={ONE} pending scroll={420} />,
  },
  {
    id: 'parent-home-manage',
    title: '부모님 홈 · 내 정보 · 동의와 보낸 답장',
    render: () => <ParentHome clone="ACTIVE" waiting={ONE} voice replied scroll={980} />,
  },
  {
    id: 'parent-home-withdraw-sheet',
    title: '부모님 홈 · 목소리 동의 철회 시트',
    render: () => (
      <ParentHome clone="ACTIVE" waiting={ONE} voice replied scroll={980} sheet="withdraw" />
    ),
  },
  {
    id: 'parent-home-leave-sheet',
    title: '부모님 홈 · 자녀와 연결 끊기 시트',
    render: () => (
      <ParentHome clone="ACTIVE" waiting={ONE} voice replied scroll={980} sheet="leave" />
    ),
  },
  {
    id: 'parent-interview-loading',
    title: 'AI 인터뷰 · 불러오는 중',
    render: () => <InterviewGate gate="loading" />,
  },
  {
    id: 'parent-interview-none',
    title: 'AI 인터뷰 · 진행 중인 클론 없음',
    render: () => <InterviewGate gate="none" />,
  },
  {
    id: 'parent-interview-invited',
    title: 'AI 인터뷰 · 동의 전',
    render: () => <InterviewGate gate="invited" />,
  },
  {
    id: 'parent-interview-error',
    title: 'AI 인터뷰 · 불러오기 오류',
    render: () => <InterviewGate gate="error" />,
  },
  {
    id: 'parent-interview-q1',
    title: 'AI 인터뷰 · 첫 질문 빈칸',
    render: () => <InterviewQuestion answered={0} />,
  },
  {
    id: 'parent-interview-q1-typed',
    title: 'AI 인터뷰 · 첫 질문 답 입력',
    render: () => (
      <InterviewQuestion answered={0} text="빨래는 흰 옷이랑 색깔 옷 꼭 따로 돌려." />
    ),
  },
  {
    id: 'parent-interview-q4',
    title: 'AI 인터뷰 · 4번째 질문 답 입력',
    render: () => (
      <InterviewQuestion answered={3} text="밥은 거르지 말고, 모르는 거 있으면 전화해." />
    ),
  },
  {
    id: 'parent-interview-done',
    title: 'AI 인터뷰 · 다 답함',
    render: () => <InterviewFinish answered={6} skipped={false} />,
  },
  {
    id: 'parent-interview-partial',
    title: 'AI 인터뷰 · 일부 건너뜀',
    render: () => <InterviewFinish answered={3} skipped />,
  },
  {
    id: 'parent-interview-zero',
    title: 'AI 인터뷰 · 모두 건너뜀',
    render: () => <InterviewFinish answered={0} skipped />,
  },
  {
    id: 'parent-review-loading',
    title: '프로필 검토 · 불러오는 중',
    render: () => <ParentReview state="loading" />,
  },
  {
    id: 'parent-review-none',
    title: '프로필 검토 · 검토할 프로필 없음',
    render: () => <ParentReview state="none" />,
  },
  {
    id: 'parent-review-interview',
    title: '프로필 검토 · 인터뷰 먼저',
    render: () => <ParentReview state="interview" />,
  },
  {
    id: 'parent-review-error',
    title: '프로필 검토 · 불러오기 오류',
    render: () => <ParentReview state="error" />,
  },
  {
    id: 'parent-review-drafts',
    title: '프로필 검토 · 정리된 항목 모두 켜짐',
    render: () => <ParentReview state="reviewing" />,
  },
  {
    id: 'parent-review-some-off',
    title: '프로필 검토 · 일부 항목 끔',
    render: () => <ParentReview state="reviewing" off={[2, 4]} />,
  },
  {
    id: 'parent-review-scrolled',
    title: '프로필 검토 · 아래 항목과 안내',
    render: () => <ParentReview state="reviewing" off={[4]} scroll={360} />,
  },
  {
    id: 'parent-review-all-off',
    title: '프로필 검토 · 모두 끔',
    render: () => <ParentReview state="reviewing" off={[1, 2, 3, 4, 5]} />,
  },
  {
    id: 'parent-review-empty',
    title: '프로필 검토 · 정리할 내용 없음',
    render: () => <ParentReview state="empty" />,
  },
  {
    id: 'parent-review-active',
    title: '프로필 검토 · 승인된 내용',
    render: () => <ParentReview state="active" />,
  },
  {
    id: 'parent-review-release-sheet',
    title: '프로필 검토 · 클론 해제 시트',
    render: () => <ParentReview state="active" sheet />,
  },
  {
    id: 'parent-reply-loading',
    title: '답장하기 · 불러오는 중',
    render: () => <ReplyGate gate="loading" />,
  },
  {
    id: 'parent-reply-missing',
    title: '답장하기 · 질문을 찾을 수 없음',
    render: () => <ReplyGate gate="missing" />,
  },
  { id: 'parent-reply-empty', title: '답장하기 · 빈칸', render: () => <ParentReply /> },
  {
    id: 'parent-reply-listening',
    title: '답장하기 · 말로 답하는 중',
    render: () => <ParentReply listening />,
  },
  {
    id: 'parent-reply-voice',
    title: '답장하기 · 말한 내용 입력됨',
    render: () => <ParentReply text={VOICE_SAMPLE} />,
  },
  {
    id: 'parent-reply-typed-off',
    title: '답장하기 · 직접 입력, 노하우 저장 끔',
    render: () => <ParentReply text={TYPED} toFamily={false} />,
  },
  {
    id: 'parent-reply-sending',
    title: '답장하기 · 보내는 중',
    render: () => <ParentReply text={VOICE_SAMPLE} sending />,
  },
  {
    id: 'parent-reply-sent',
    title: '답장하기 · 보냄, 노하우 저장',
    render: () => <ReplySent toFamily />,
  },
  {
    id: 'parent-reply-sent-plain',
    title: '답장하기 · 보냄',
    render: () => <ReplySent toFamily={false} />,
  },
  { id: 'parent-recipe-empty', title: '레시피 남기기 · 빈칸', render: () => <ParentRecipe /> },
  {
    id: 'parent-recipe-filled',
    title: '레시피 남기기 · 다 채움',
    render: () => <ParentRecipe draft={FILLED} />,
  },
  {
    id: 'parent-recipe-filled-bottom',
    title: '레시피 남기기 · 만드는 법과 한마디',
    render: () => <ParentRecipe draft={FILLED} scroll={260} />,
  },
  { id: 'parent-voice-intro', title: '목소리 등록 · 안내', render: () => <VoiceFlow step="intro" /> },
  {
    id: 'parent-voice-consent',
    title: '목소리 등록 · 동의 빈칸',
    render: () => <VoiceFlow step="consent" />,
  },
  {
    id: 'parent-voice-consent-error',
    title: '목소리 등록 · 생년월일 오류, 일부 동의',
    render: () => <VoiceFlow step="consent" birth="1970-13-45" agree={[0, 1]} />,
  },
  {
    id: 'parent-voice-consent-all',
    title: '목소리 등록 · 모두 동의',
    render: () => <VoiceFlow step="consent" birth="1970-05-15" agree={[0, 1, 2, 3, 4]} />,
  },
  {
    id: 'parent-voice-mic-ask',
    title: '목소리 등록 · 마이크 권한 요청',
    render: () => (
      <VoiceFlow step="consent" birth="1970-05-15" agree={[0, 1, 2, 3, 4]} mic="ask" />
    ),
  },
  {
    id: 'parent-voice-mic-denied',
    title: '목소리 등록 · 마이크 권한 꺼짐',
    render: () => (
      <VoiceFlow step="consent" birth="1970-05-15" agree={[0, 1, 2, 3, 4]} mic="denied" />
    ),
  },
  {
    id: 'parent-voice-rec-idle',
    title: '목소리 등록 · 첫 문장 녹음 전',
    render: () => <VoiceRecord line={0} rec="idle" />,
  },
  {
    id: 'parent-voice-rec-on',
    title: '목소리 등록 · 녹음 중',
    render: () => <VoiceRecord line={0} rec="on" />,
  },
  {
    id: 'parent-voice-rec-ok',
    title: '목소리 등록 · 잘 녹음됨',
    render: () => <VoiceRecord line={0} rec="ok" />,
  },
  {
    id: 'parent-voice-rec-3',
    title: '목소리 등록 · 세 번째 문장',
    render: () => <VoiceRecord line={2} rec="idle" />,
  },
  {
    id: 'parent-voice-rec-last',
    title: '목소리 등록 · 마지막 문장 녹음 끝',
    render: () => <VoiceRecord line={4} rec="ok" />,
  },
  {
    id: 'parent-voice-verify',
    title: '목소리 등록 · 본인 확인',
    render: () => <VoiceFlow step="verify" />,
  },
  {
    id: 'parent-voice-making',
    title: '목소리 등록 · 만드는 중',
    render: () => <VoiceResult state="making" />,
  },
  {
    id: 'parent-voice-failed',
    title: '목소리 등록 · 만들기 실패',
    render: () => <VoiceResult state="failed" />,
  },
  {
    id: 'parent-voice-done',
    title: '목소리 등록 · 준비 완료',
    render: () => <VoiceResult state="done" />,
  },
];
