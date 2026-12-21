import { AccountScreen, VoiceDataScreen } from '../screens/my/account';
import { CheckInScreen } from '../screens/my/check-in';
import { MY_NAME, MyTab } from '../screens/my/my-tab';
import { NagScreen, PushPreviewScreen } from '../screens/my/nag';
import { PatternsScreen } from '../screens/my/patterns';
import {
  PERSONAS,
  PERSONAS_FULL,
  PersonaEditScreen,
  PersonaListScreen,
} from '../screens/my/personas';
import { SettingsScreen } from '../screens/my/settings';

import type { Slide } from './types';

const TRAIT = '다정하지만 밥 챙겨 먹으라고 자주 잔소리해요';

export const MY_SLIDES: Slide[] = [
  { id: 'my-tab', title: '마이 탭 · 기본', render: () => <MyTab /> },
  { id: 'my-tab-loading', title: '마이 탭 · 프로필 불러오는 중', render: () => <MyTab loading /> },
  {
    id: 'my-tab-style',
    title: '마이 탭 · 실용형 말투 선택',
    render: () => <MyTab style="practical" />,
  },
  {
    id: 'my-tab-notif-off',
    title: '마이 탭 · 알림 꺼짐 · 안부 전화 켜짐',
    render: () => <MyTab notifOff checkIn />,
  },
  {
    id: 'my-tab-calendar-off',
    title: '마이 탭 · 캘린더 연동 끔',
    render: () => (
      <MyTab calendar={false} toast="연동을 껐어요. 앱에 넣어둔 일정도 함께 지워졌어요" />
    ),
  },
  { id: 'my-name-sheet', title: '이름 바꾸기 시트', render: () => <MyTab sheet="name" /> },
  {
    id: 'my-name-sheet-edited',
    title: '이름 바꾸기 시트 · 새 이름 입력',
    render: () => <MyTab sheet="name" nameValue="민지" />,
  },
  { id: 'my-region-sheet', title: '날씨 지역 시트', render: () => <MyTab sheet="region" /> },

  { id: 'my-settings', title: '설정 · 동의 관리', render: () => <SettingsScreen /> },
  {
    id: 'my-settings-display',
    title: '설정 · 화면 · 도움말 · 계정',
    render: () => <SettingsScreen from="display" />,
  },
  {
    id: 'my-settings-dark',
    title: '설정 · 어두운 테마',
    render: () => <SettingsScreen from="display" theme="dark" />,
  },
  {
    id: 'my-settings-font-lg',
    title: '설정 · 글자 크게',
    render: () => <SettingsScreen from="display" fontScale="lg" />,
  },
  {
    id: 'my-settings-terms',
    title: '설정 · 약관 시트',
    render: () => <SettingsScreen from="display" sheet="terms" />,
  },
  {
    id: 'my-settings-logout',
    title: '설정 · 로그아웃 확인',
    render: () => <SettingsScreen from="display" sheet="logout" />,
  },
  {
    id: 'my-settings-leave',
    title: '설정 · 회원 탈퇴 확인',
    render: () => <SettingsScreen from="display" sheet="leave" leaveText="탈퇴" />,
  },

  {
    id: 'my-account',
    title: '로그인 계정',
    render: () => <AccountScreen nickname={MY_NAME} />,
  },
  { id: 'my-voice', title: '음성 데이터 · 켜짐', render: () => <VoiceDataScreen /> },
  {
    id: 'my-voice-off',
    title: '음성 데이터 · 꺼짐',
    render: () => <VoiceDataScreen voice={false} />,
  },

  { id: 'my-nag', title: '잔소리 · 알림 · 기본', render: () => <NagScreen /> },
  {
    id: 'my-nag-perm',
    title: '잔소리 · 알림 권한 시트',
    render: () => <NagScreen sheet="perm" />,
  },
  {
    id: 'my-nag-denied',
    title: '잔소리 · 휴대폰 알림 거부됨',
    render: () => <NagScreen push="denied" />,
  },
  {
    id: 'my-nag-gentle',
    title: '잔소리 · 살살',
    render: () => <NagScreen push="granted" level={1} />,
  },
  {
    id: 'my-nag-strong',
    title: '잔소리 · 확실히',
    render: () => <NagScreen push="granted" level={3} />,
  },
  {
    id: 'my-nag-snoozed',
    title: '잔소리 · 오늘 그만으로 쉬는 중',
    render: () => <NagScreen push="granted" snoozedUntil="내일 08:00" />,
  },
  {
    id: 'my-nag-off',
    title: '잔소리 · 알림 받기 꺼짐',
    render: () => <NagScreen push="granted" enabled={false} />,
  },
  {
    id: 'my-nag-quiet-from',
    title: '잔소리 · 조용한 시간 시작 시트',
    render: () => <NagScreen push="granted" sheet="quietFrom" />,
  },
  {
    id: 'my-nag-quiet-to',
    title: '잔소리 · 조용한 시간 끝 시트',
    render: () => <NagScreen push="granted" sheet="quietTo" />,
  },
  {
    id: 'my-nag-save-error',
    title: '잔소리 · 저장 실패',
    render: () => <NagScreen push="granted" toast="저장하지 못했어요. 다시 시도해 주세요" />,
  },
  { id: 'my-push', title: '알림 미리보기 · 적당히', render: () => <PushPreviewScreen /> },
  {
    id: 'my-push-gentle',
    title: '알림 미리보기 · 살살',
    render: () => <PushPreviewScreen level={1} />,
  },
  {
    id: 'my-push-strong',
    title: '알림 미리보기 · 확실히',
    render: () => <PushPreviewScreen level={3} />,
  },
  {
    id: 'my-push-off',
    title: '알림 미리보기 · 알림 꺼짐',
    render: () => <PushPreviewScreen off />,
  },

  { id: 'my-check-in-off', title: '안부 전화 · 꺼짐', render: () => <CheckInScreen /> },
  {
    id: 'my-check-in-on',
    title: '안부 전화 · 켜짐',
    render: () => <CheckInScreen enabled cycle="daily" slot="morning" toast="안부 전화를 켰어요" />,
  },

  {
    id: 'my-personas-loading',
    title: '내 AI 엄마 · 불러오는 중',
    render: () => <PersonaListScreen state="loading" />,
  },
  {
    id: 'my-personas-error',
    title: '내 AI 엄마 · 오류',
    render: () => <PersonaListScreen state="error" />,
  },
  {
    id: 'my-personas-empty',
    title: '내 AI 엄마 · 아직 없음',
    render: () => <PersonaListScreen list={[]} />,
  },
  {
    id: 'my-personas',
    title: '내 AI 엄마 · 목록',
    render: () => <PersonaListScreen activeId={1} />,
  },
  {
    id: 'my-personas-full',
    title: '내 AI 엄마 · 5개 다 만듦',
    render: () => <PersonaListScreen list={PERSONAS_FULL} />,
  },
  {
    id: 'my-persona-new',
    title: 'AI 엄마 만들기 · 빈 양식',
    render: () => <PersonaEditScreen />,
  },
  {
    id: 'my-persona-new-filled',
    title: 'AI 엄마 만들기 · 입력함',
    render: () => <PersonaEditScreen name="우리 엄마" traits={TRAIT} tone="gentle" />,
  },
  {
    id: 'my-persona-new-photo',
    title: 'AI 엄마 만들기 · 사진 고름',
    render: () => <PersonaEditScreen name="우리 엄마" photo />,
  },
  {
    id: 'my-persona-new-full',
    title: 'AI 엄마 만들기 · 개수 초과',
    render: () => <PersonaEditScreen full />,
  },
  {
    id: 'my-persona-edit',
    title: 'AI 엄마 수정',
    render: () => <PersonaEditScreen persona={PERSONAS[0]} />,
  },
  {
    id: 'my-persona-edit-bottom',
    title: 'AI 엄마 수정 · 아래로 스크롤',
    render: () => <PersonaEditScreen persona={PERSONAS[0]} from="bottom" />,
  },

  {
    id: 'my-patterns-loading',
    title: '생활 패턴 · 불러오는 중',
    render: () => <PatternsScreen state="loading" />,
  },
  {
    id: 'my-patterns-error',
    title: '생활 패턴 · 오류',
    render: () => <PatternsScreen state="error" />,
  },
  {
    id: 'my-patterns-empty',
    title: '생활 패턴 · 기록 없음',
    render: () => <PatternsScreen state="empty" />,
  },
  { id: 'my-patterns', title: '생활 패턴 · 목록', render: () => <PatternsScreen /> },
];
