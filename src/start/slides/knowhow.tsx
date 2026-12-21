import { makeGuide } from '../screens/knowhow/data';
import { GuideAskScreen, GuideDetailScreen, MyGuideScreen } from '../screens/knowhow/guide';
import {
  RecipeDetailScreen,
  RecipeRecommendScreen,
  RecipeWriteScreen,
} from '../screens/knowhow/recipe';
import { KnowhowTab } from '../screens/knowhow/tab';
import { TipWriteScreen } from '../screens/knowhow/tip-write';

import type { Slide } from './types';

const ASK = {
  question: '흰 옷이 누렇게 변했어',
  environment: '원룸, 드럼 세탁기',
  experience: '처음 해 봐요',
};
const ITEMS = ['계란', '두부', '대파'];

export const KNOWHOW_SLIDES: Slide[] = [
  { id: 'knowhow-guide', title: '노하우 · 생활 가이드 전체', render: () => <KnowhowTab /> },
  {
    id: 'knowhow-guide-mine',
    title: '노하우 · 생활 가이드 · 내 맞춤 가이드 있음',
    render: () => <KnowhowTab myGuides />,
  },
  {
    id: 'knowhow-guide-cat',
    title: '노하우 · 생활 가이드 · 주거 분류',
    render: () => <KnowhowTab cat="HOUSING" myGuides />,
  },
  {
    id: 'knowhow-guide-loading',
    title: '노하우 · 생활 가이드 · 불러오는 중',
    render: () => <KnowhowTab state="loading" />,
  },
  {
    id: 'knowhow-guide-error',
    title: '노하우 · 생활 가이드 · 연결 오류',
    render: () => <KnowhowTab state="error" />,
  },
  {
    id: 'knowhow-guide-empty',
    title: '노하우 · 생활 가이드 · 결과 없음',
    render: () => <KnowhowTab cat="GROCERY" state="empty" />,
  },
  {
    id: 'knowhow-search',
    title: '노하우 · 검색 열림',
    render: () => <KnowhowTab search="" />,
  },
  {
    id: 'knowhow-search-typed',
    title: '노하우 · 검색어 입력',
    render: () => <KnowhowTab search="곰팡이" />,
  },
  {
    id: 'knowhow-recipe',
    title: '노하우 · 레시피',
    render: () => <KnowhowTab tab="recipe" />,
  },
  {
    id: 'knowhow-recipe-pending',
    title: '노하우 · 레시피 · 승인 대기',
    render: () => <KnowhowTab tab="recipe" pending />,
  },
  {
    id: 'knowhow-recipe-approved',
    title: '노하우 · 레시피 · 승인 토스트',
    render: () => <KnowhowTab tab="recipe" pending toast="승인했어요" />,
  },
  {
    id: 'knowhow-recipe-empty',
    title: '노하우 · 레시피 없음',
    render: () => <KnowhowTab tab="recipe" state="empty" />,
  },
  {
    id: 'knowhow-tips',
    title: '노하우 공유 · 전체',
    render: () => <KnowhowTab tab="tips" />,
  },
  {
    id: 'knowhow-tips-loading',
    title: '노하우 공유 · 불러오는 중',
    render: () => <KnowhowTab tab="tips" state="loading" />,
  },
  {
    id: 'knowhow-tips-saved',
    title: '노하우 공유 · 저장한 팁',
    render: () => <KnowhowTab tab="tips" tcat="saved" />,
  },
  {
    id: 'knowhow-tips-mine',
    title: '노하우 공유 · 내가 쓴 팁',
    render: () => <KnowhowTab tab="tips" tcat="mine" />,
  },
  {
    id: 'knowhow-tips-empty',
    title: '노하우 공유 · 올라온 팁 없음',
    render: () => <KnowhowTab tab="tips" state="empty" />,
  },
  { id: 'knowhow-ask', title: '맞춤 가이드 받기 · 빈칸', render: () => <GuideAskScreen /> },
  {
    id: 'knowhow-ask-filled',
    title: '맞춤 가이드 받기 · 입력',
    render: () => <GuideAskScreen draft={ASK} />,
  },
  {
    id: 'knowhow-ask-pending',
    title: '맞춤 가이드 받기 · 만드는 중',
    render: () => <GuideAskScreen draft={ASK} pending />,
  },
  {
    id: 'knowhow-ask-notfound',
    title: '맞춤 가이드 받기 · 관련 지식 없음',
    render: () => <GuideAskScreen draft={{ question: '패딩 세탁은 어떻게 해요?' }} notFound />,
  },
  {
    id: 'knowhow-guide-detail',
    title: '생활 가이드 상세 · 세탁',
    render: () => <GuideDetailScreen id={1} />,
  },
  {
    id: 'knowhow-guide-detail-clean',
    title: '생활 가이드 상세 · 청소',
    render: () => <GuideDetailScreen id={2} />,
  },
  {
    id: 'knowhow-guide-detail-loading',
    title: '생활 가이드 상세 · 불러오는 중',
    render: () => <GuideDetailScreen state="loading" />,
  },
  {
    id: 'knowhow-guide-detail-error',
    title: '생활 가이드 상세 · 연결 오류',
    render: () => <GuideDetailScreen state="error" />,
  },
  {
    id: 'knowhow-myguide',
    title: '맞춤 가이드 · 처음',
    render: () => <MyGuideScreen guide={makeGuide()} />,
  },
  {
    id: 'knowhow-myguide-progress',
    title: '맞춤 가이드 · 일부 체크',
    render: () => <MyGuideScreen guide={makeGuide(2, 1)} />,
  },
  {
    id: 'knowhow-myguide-supplies',
    title: '맞춤 가이드 · 준비물 담기 토스트',
    render: () => (
      <MyGuideScreen guide={makeGuide(2, 1)} toast="준비물 2개를 장보기에 담았어요" />
    ),
  },
  {
    id: 'knowhow-myguide-sheet',
    title: '맞춤 가이드 · 반복 할 일 추가 시트',
    render: () => <MyGuideScreen guide={makeGuide(2, 1)} sheet />,
  },
  {
    id: 'knowhow-myguide-done',
    title: '맞춤 가이드 · 할 일에 추가됨',
    render: () => <MyGuideScreen guide={makeGuide(4, 4, 2, true)} />,
  },
  {
    id: 'knowhow-recipe-detail',
    title: '레시피 상세',
    render: () => <RecipeDetailScreen />,
  },
  {
    id: 'knowhow-recipe-detail-loading',
    title: '레시피 상세 · 불러오는 중',
    render: () => <RecipeDetailScreen loading />,
  },
  {
    id: 'knowhow-recommend',
    title: '재료로 요리 추천 · 빈칸',
    render: () => <RecipeRecommendScreen />,
  },
  {
    id: 'knowhow-recommend-items',
    title: '재료로 요리 추천 · 재료 추가',
    render: () => <RecipeRecommendScreen input="김치" items={ITEMS} />,
  },
  {
    id: 'knowhow-recommend-pending',
    title: '재료로 요리 추천 · 찾는 중',
    render: () => <RecipeRecommendScreen items={ITEMS} pending />,
  },
  {
    id: 'knowhow-recommend-result',
    title: '재료로 요리 추천 · 추천 결과',
    render: () => <RecipeRecommendScreen items={ITEMS} result="list" />,
  },
  {
    id: 'knowhow-recommend-none',
    title: '재료로 요리 추천 · 결과 없음',
    render: () => <RecipeRecommendScreen items={['대파']} result="none" />,
  },
  {
    id: 'knowhow-recommend-error',
    title: '재료로 요리 추천 · AI 사용 불가',
    render: () => <RecipeRecommendScreen items={ITEMS} error="503" />,
  },
  { id: 'knowhow-recipe-write', title: '레시피 적기 · 빈칸', render: () => <RecipeWriteScreen /> },
  {
    id: 'knowhow-recipe-write-filled',
    title: '레시피 적기 · 입력',
    render: () => (
      <RecipeWriteScreen
        draft={{
          title: '아빠 된장찌개',
          minutes: '25',
          ings: [
            { name: '된장', qty: '2큰술' },
            { name: '두부', qty: '반 모' },
            { name: '감자', qty: '1개' },
          ],
          steps: '멸치 육수를 먼저 내\n된장 풀고 감자 넣어 10분\n두부 넣고 5분 더',
          memo: '불은 약하게. 급하면 다 탄다',
        }}
      />
    ),
  },
  { id: 'knowhow-tip-write', title: '생활 팁 공유 · 빈칸', render: () => <TipWriteScreen /> },
  {
    id: 'knowhow-tip-write-filled',
    title: '생활 팁 공유 · 입력',
    render: () => (
      <TipWriteScreen
        draft={{
          cat: '세탁',
          title: '수건 쉰내는 식초 한 컵',
          body: '헹굼 단계에 식초 한 컵 넣으면 냄새가 빠져요.',
          src: 'family',
        }}
      />
    ),
  },
];
