import type { ReactNode } from 'react';

import { ALL_TERMS, AuthScreen, NotFoundScreen, REQUIRED_TERMS } from './screens/auth';
import { DRAFT, LoginScreen, OnboardingStep } from './screens/onboarding';
import { InviteSheet, PermissionSheet } from './screens/sheets';

export type Slide = { id: string; title: string; render: () => ReactNode };

const INVITE_LINK = 'https://mom-is-here-web.vercel.app/invite/K7Q2M9XA?type=parent';
const FRIEND_LINK = 'https://mom-is-here-web.vercel.app/invite/P4N8W2LE?type=friend';
const NAMED = { ...DRAFT, name: '지민' };

export const SLIDES: Slide[] = [
  { id: 'login', title: '로그인 첫 화면', render: () => <LoginScreen /> },
  {
    id: 'terms-none',
    title: '약관 동의 · 아무것도 체크 안 함',
    render: () => <AuthScreen />,
  },
  {
    id: 'terms-partial',
    title: '약관 동의 · 일부만 체크',
    render: () => <AuthScreen agreed={['service', 'privacy']} />,
  },
  {
    id: 'terms-required',
    title: '약관 동의 · 필수만 체크',
    render: () => <AuthScreen agreed={REQUIRED_TERMS} />,
  },
  {
    id: 'terms-all',
    title: '약관 동의 · 모두 동의',
    render: () => <AuthScreen agreed={ALL_TERMS} />,
  },
  {
    id: 'terms-sheet',
    title: '약관 상세 시트',
    render: () => <AuthScreen agreed={['service']} open="privacy" />,
  },
  {
    id: 'terms-sheet-nodoc',
    title: '약관 상세 시트 · 전문 없는 항목',
    render: () => <AuthScreen agreed={['service', 'privacy']} open="age" />,
  },
  { id: 'step1-empty', title: '온보딩 1 · 이름 빈칸', render: () => <OnboardingStep step={1} /> },
  {
    id: 'step1-filled',
    title: '온보딩 1 · 이름 입력',
    render: () => <OnboardingStep step={1} draft={NAMED} />,
  },
  {
    id: 'step2',
    title: '온보딩 2 · 필요한 도움',
    render: () => <OnboardingStep step={2} draft={NAMED} />,
  },
  {
    id: 'step2-none',
    title: '온보딩 2 · 모두 해제',
    render: () => <OnboardingStep step={2} draft={{ ...NAMED, areas: [] }} />,
  },
  {
    id: 'step3',
    title: '온보딩 3 · 말투',
    render: () => <OnboardingStep step={3} draft={NAMED} />,
  },
  {
    id: 'step3-other',
    title: '온보딩 3 · 다른 말투 선택',
    render: () => <OnboardingStep step={3} draft={{ ...NAMED, style: 'cheerful' }} />,
  },
  {
    id: 'step4',
    title: '온보딩 4 · 생활 루틴',
    render: () => <OnboardingStep step={4} draft={NAMED} />,
  },
  {
    id: 'step5',
    title: '온보딩 5 · 초대',
    render: () => <OnboardingStep step={5} draft={NAMED} />,
  },
  {
    id: 'invite-loading',
    title: '초대 시트 · 코드 만드는 중',
    render: () => <OnboardingStep step={5} draft={NAMED} overlay={<InviteSheet who="부모님" />} />,
  },
  {
    id: 'invite-ready',
    title: '초대 시트 · 링크 준비됨',
    render: () => (
      <OnboardingStep
        step={5}
        draft={NAMED}
        overlay={<InviteSheet who="부모님" link={INVITE_LINK} />}
      />
    ),
  },
  {
    id: 'invite-friend',
    title: '초대 시트 · 친구',
    render: () => (
      <OnboardingStep step={5} draft={NAMED} overlay={<InviteSheet who="친구" link={FRIEND_LINK} />} />
    ),
  },
  {
    id: 'invite-error',
    title: '초대 시트 · 오류',
    render: () => (
      <OnboardingStep step={5} draft={NAMED} overlay={<InviteSheet who="형제자매" error />} />
    ),
  },
  {
    id: 'push-ask',
    title: '알림 권한 시트',
    render: () => (
      <OnboardingStep step={5} draft={NAMED} overlay={<PermissionSheet perm="push" />} />
    ),
  },
  {
    id: 'push-denied',
    title: '알림 권한 시트 · 꺼져 있음',
    render: () => (
      <OnboardingStep step={5} draft={NAMED} overlay={<PermissionSheet perm="push" denied />} />
    ),
  },
  { id: 'not-found', title: '없는 화면', render: () => <NotFoundScreen /> },
];
