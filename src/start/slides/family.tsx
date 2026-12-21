import { AskParentScreen } from '../screens/family/ask';
import { CloneSetupScreen } from '../screens/family/clone';
import { CLONES, PEOPLE, POSTS, QUESTIONS } from '../screens/family/data';
import { FriendInviteScreen, InviteLandingScreen } from '../screens/family/invite';
import { PersonDetailScreen, PersonLoadingScreen } from '../screens/family/person';
import { PostWriteScreen } from '../screens/family/post';
import { FamilyTab } from '../screens/family/tab';

import type { Slide } from './types';

const LINK = 'https://mom-is-here-web.vercel.app/invite/K7Q2M9XA?type=parent';
const [MOM, DAD, SIBLING, INVITED] = PEOPLE;
const [Q1, Q2, Q3] = QUESTIONS;
const [F1] = POSTS;
const KIMCHI = '엄마 레시피로 김치찌개 처음 성공! 김치가 덜 시어서 식초 반 숟갈 넣었어.';

export const FAMILY_SLIDES: Slide[] = [
  { id: 'family-letters', title: '가족 · 답장함 받은 답장', render: () => <FamilyTab /> },
  {
    id: 'family-letters-answer',
    title: '가족 · 답장 열기',
    render: () => <FamilyTab sheet={{ kind: 'answer', q: Q1 }} />,
  },
  {
    id: 'family-letters-answer-saved',
    title: '가족 · 노하우에 저장된 답장',
    render: () => <FamilyTab sheet={{ kind: 'answer', q: Q3 }} />,
  },
  {
    id: 'family-letters-sent',
    title: '가족 · 답장함 보낸 질문',
    render: () => <FamilyTab box="sent" />,
  },
  {
    id: 'family-letters-sent-toast',
    title: '가족 · 질문 보낸 직후',
    render: () => <FamilyTab box="sent" toast={`${Q2.to}에게 질문을 보냈어요`} />,
  },
  {
    id: 'family-letters-noclone',
    title: '가족 · 클론·답장 없음',
    render: () => <FamilyTab letters={[]} clones={{ active: 0, progress: 0 }} />,
  },
  {
    id: 'family-letters-list-loading',
    title: '가족 · 답장 불러오는 중',
    render: () => <FamilyTab lettersState="loading" />,
  },
  {
    id: 'family-loading',
    title: '가족 · 화면 불러오는 중',
    render: () => <FamilyTab gate="loading" />,
  },
  { id: 'family-error', title: '가족 · 불러오기 실패', render: () => <FamilyTab gate="error" /> },
  {
    id: 'family-empty',
    title: '가족 · 연결된 가족 없음',
    render: () => <FamilyTab gate="empty" />,
  },
  {
    id: 'family-empty-invite-parent',
    title: '가족 · 부모님 초대 시트',
    render: () => <FamilyTab gate="empty" sheet={{ kind: 'invite', who: '부모님', link: LINK }} />,
  },
  {
    id: 'family-empty-invite-friend',
    title: '가족 · 형제자매·친구 초대 코드 만드는 중',
    render: () => <FamilyTab gate="empty" sheet={{ kind: 'invite', who: '형제자매 · 친구' }} />,
  },
  { id: 'family-feed', title: '가족 · 소식 피드', render: () => <FamilyTab tab="feed" /> },
  {
    id: 'family-feed-empty',
    title: '가족 · 올라온 소식 없음',
    render: () => <FamilyTab tab="feed" posts={[]} />,
  },
  {
    id: 'family-feed-error',
    title: '가족 · 소식 불러오기 실패',
    render: () => <FamilyTab tab="feed" feedState="error" />,
  },
  {
    id: 'family-feed-invite-error',
    title: '가족 · 초대 코드 만들기 실패',
    render: () => <FamilyTab tab="feed" sheet={{ kind: 'invite', who: '가족', error: true }} />,
  },
  {
    id: 'family-feed-menu',
    title: '가족 · 내 글 관리 시트',
    render: () => <FamilyTab tab="feed" sheet={{ kind: 'menu', post: F1 }} />,
  },
  {
    id: 'family-feed-audience',
    title: '가족 · 보여줄 사람 바꾸기',
    render: () => <FamilyTab tab="feed" sheet={{ kind: 'audience', post: F1, to: [1, 2] }} />,
  },
  {
    id: 'family-feed-delete',
    title: '가족 · 글 지우기 확인',
    render: () => <FamilyTab tab="feed" sheet={{ kind: 'delete', post: F1 }} />,
  },

  { id: 'family-ask', title: '질문 보내기 · 빈 질문', render: () => <AskParentScreen /> },
  {
    id: 'family-ask-filled',
    title: '질문 보내기 · 엄마에게 작성',
    render: () => <AskParentScreen text={Q3.text} />,
  },
  {
    id: 'family-ask-dad',
    title: '질문 보내기 · 아빠 선택',
    render: () => <AskParentScreen picked={2} text={Q2.text} />,
  },
  {
    id: 'family-ask-sending',
    title: '질문 보내기 · 보내는 중',
    render: () => <AskParentScreen picked={2} text={Q2.text} sending />,
  },
  {
    id: 'family-ask-loading',
    title: '질문 보내기 · 부모님 불러오는 중',
    render: () => <AskParentScreen pending />,
  },
  {
    id: 'family-ask-noparent',
    title: '질문 보내기 · 연결된 부모님 없음',
    render: () => <AskParentScreen parents={[]} />,
  },

  {
    id: 'family-person-loading',
    title: '연결 상세 · 불러오는 중',
    render: () => <PersonLoadingScreen />,
  },
  {
    id: 'family-person-mom',
    title: '연결 상세 · 엄마 (클론 활성)',
    render: () => <PersonDetailScreen p={MOM} />,
  },
  {
    id: 'family-person-dad',
    title: '연결 상세 · 아빠 (인터뷰 중)',
    render: () => <PersonDetailScreen p={DAD} />,
  },
  {
    id: 'family-person-sibling-off',
    title: '연결 상세 · 형제자매 소식 끔',
    render: () => (
      <PersonDetailScreen
        p={{ ...SIBLING, perms: { ...SIBLING.perms, feed: false } }}
        toast={`${SIBLING.name}에게 이제 보이지 않아요`}
      />
    ),
  },
  {
    id: 'family-person-cut',
    title: '연결 상세 · 연결 끊기 확인',
    render: () => <PersonDetailScreen p={MOM} confirm="cut" />,
  },
  {
    id: 'family-person-invited',
    title: '연결 상세 · 수락 기다리는 초대',
    render: () => <PersonDetailScreen p={INVITED} />,
  },
  {
    id: 'family-person-invited-cancel',
    title: '연결 상세 · 초대 취소 확인',
    render: () => <PersonDetailScreen p={INVITED} confirm="cancel" />,
  },

  { id: 'family-post', title: '소식 공유 · 빈 글', render: () => <PostWriteScreen /> },
  {
    id: 'family-post-filled',
    title: '소식 공유 · 글 작성',
    render: () => <PostWriteScreen text={KIMCHI} />,
  },
  {
    id: 'family-post-partial',
    title: '소식 공유 · 일부만 선택',
    render: () => <PostWriteScreen text={KIMCHI} to={[1]} />,
  },
  {
    id: 'family-post-bigphoto',
    title: '소식 공유 · 사진 용량 초과',
    render: () => (
      <PostWriteScreen text={POSTS[2].caption} toast="5MB 이하 사진만 올릴 수 있어요" />
    ),
  },
  {
    id: 'family-post-noone',
    title: '소식 공유 · 볼 수 있는 사람 없음',
    render: () => <PostWriteScreen connected={[]} to={[]} />,
  },

  {
    id: 'family-clone-loading',
    title: '부모 AI 클론 · 불러오는 중',
    render: () => <CloneSetupScreen pending />,
  },
  {
    id: 'family-clone-empty',
    title: '부모 AI 클론 · 요청한 클론 없음',
    render: () => <CloneSetupScreen clones={[]} />,
  },
  {
    id: 'family-clone-request',
    title: '부모 AI 클론 · 요청 시트',
    render: () => <CloneSetupScreen clones={[]} sheet={{ kind: 'request' }} />,
  },
  {
    id: 'family-clone-request-agreed',
    title: '부모 AI 클론 · 아빠 선택·동의',
    render: () => (
      <CloneSetupScreen
        clones={[]}
        sheet={{ kind: 'request', picked: 2, label: 'DAD', agree: true }}
      />
    ),
  },
  {
    id: 'family-clone-request-noparent',
    title: '부모 AI 클론 · 연결된 부모님 없음',
    render: () => <CloneSetupScreen clones={[]} sheet={{ kind: 'request', parents: [] }} />,
  },
  {
    id: 'family-clone-active',
    title: '부모 AI 클론 · 엄마 활성',
    render: () => <CloneSetupScreen />,
  },
  {
    id: 'family-clone-interviewing',
    title: '부모 AI 클론 · 아빠 인터뷰 중',
    render: () => <CloneSetupScreen pickedId={2} />,
  },
  {
    id: 'family-clone-invited',
    title: '부모 AI 클론 · 동의 기다리는 중',
    render: () => <CloneSetupScreen clones={[{ id: 3, parentLabel: 'DAD', status: 'INVITED' }]} />,
  },
  {
    id: 'family-clone-reviewing',
    title: '부모 AI 클론 · 프로필 검토 중',
    render: () => (
      <CloneSetupScreen clones={[{ id: 3, parentLabel: 'DAD', status: 'REVIEWING' }]} />
    ),
  },
  {
    id: 'family-clone-release',
    title: '부모 AI 클론 · 해제 확인',
    render: () => <CloneSetupScreen clones={CLONES} sheet={{ kind: 'release' }} />,
  },

  {
    id: 'family-invite-parent',
    title: '부모 초대 랜딩 · 첫 화면',
    render: () => <InviteLandingScreen />,
  },
  {
    id: 'family-invite-parent-ok',
    title: '부모 초대 랜딩 · 동의 체크',
    render: () => <InviteLandingScreen ok />,
  },
  {
    id: 'family-invite-parent-nointerview',
    title: '부모 초대 랜딩 · AI 인터뷰 끔',
    render: () => <InviteLandingScreen ok interview={false} />,
  },
  {
    id: 'family-invite-parent-dad',
    title: '부모 초대 랜딩 · 아빠로 받은 링크',
    render: () => <InviteLandingScreen who="dad" />,
  },
  {
    id: 'family-invite-parent-declined',
    title: '부모 초대 랜딩 · 거절함',
    render: () => <InviteLandingScreen declined="code" />,
  },
  {
    id: 'family-invite-parent-declined-demo',
    title: '부모 초대 랜딩 · 거절함 (다시 보기)',
    render: () => <InviteLandingScreen declined="nocode" />,
  },
  {
    id: 'family-invite-friend',
    title: '친구 초대 랜딩 · 첫 화면',
    render: () => <FriendInviteScreen />,
  },
  {
    id: 'family-invite-friend-ok',
    title: '친구 초대 랜딩 · 동의 체크',
    render: () => <FriendInviteScreen ok />,
  },
  {
    id: 'family-invite-friend-done',
    title: '친구 초대 랜딩 · 연결 완료',
    render: () => <FriendInviteScreen state="done" />,
  },
  {
    id: 'family-invite-friend-declined',
    title: '친구 초대 랜딩 · 거절함',
    render: () => <FriendInviteScreen state="declined-code" />,
  },
];
