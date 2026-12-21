import { cn, Text, View } from '../../rn';
import {
  AppBar,
  BottomCTA,
  Cta,
  EmptyState,
  ErrorState,
  ListCard,
  Note,
  Screen,
  SectionTitle,
  Sheet,
  Skeleton,
  StepCard,
  Toggle,
} from '../../ui';
import { PROFILE, type CloneCategory, type ProfileItem } from './data';

const CATEGORY: Record<CloneCategory, string> = {
  LIFESTYLE: '생활 방식',
  ADVICE: '자주 하는 조언',
  EXPRESSION: '말투 · 표현',
};
const ORDER: CloneCategory[] = ['LIFESTYLE', 'ADVICE', 'EXPRESSION'];

function Items({
  items,
  isOn,
  toggles,
}: {
  items: ProfileItem[];
  isOn: (id: number) => boolean;
  toggles?: boolean;
}) {
  return (
    <>
      {ORDER.map((cat) => {
        const list = items.filter((i) => i.category === cat);
        if (list.length === 0) return null;
        return (
          <View key={cat}>
            <SectionTitle>{CATEGORY[cat]}</SectionTitle>
            <ListCard>
              {list.map((it, i) => (
                <View
                  key={it.id}
                  className={cn(
                    'flex-row items-center gap-3 py-3 pl-5 pr-3',
                    i > 0 && 'border-t border-divider',
                  )}>
                  <View className="min-w-0 flex-1">
                    <Text
                      tone={isOn(it.id) ? 'text1' : 'textOff'}
                      className={cn(!isOn(it.id) && 'line-through')}>
                      “{it.quote}”
                    </Text>
                    <Text variant="meta" tone="text3" className="mt-1">
                      AI 요약 · {it.aiSummary}
                    </Text>
                  </View>
                  {toggles && <Toggle on={isOn(it.id)} />}
                </View>
              ))}
            </ListCard>
          </View>
        );
      })}
    </>
  );
}

export type ReviewState =
  | 'loading'
  | 'none'
  | 'interview'
  | 'error'
  | 'reviewing'
  | 'empty'
  | 'active';

export function ParentReview({
  state,
  off = [],
  scroll = 0,
  sheet,
}: {
  state: ReviewState;
  off?: number[];
  scroll?: number;
  sheet?: boolean;
}) {
  const drafts = state === 'reviewing' ? PROFILE : [];
  const chosen = drafts.filter((d) => !off.includes(d.id)).length;

  const body = () => {
    if (state === 'loading') return <Skeleton variant="list" />;
    if (state === 'none')
      return (
        <EmptyState
          art="list"
          title="검토할 프로필이 없어요"
          sub="자녀가 클론을 요청하고 인터뷰를 마치면 여기서 확인해요">
          <Cta tone="fill">돌아가기</Cta>
        </EmptyState>
      );
    if (state === 'interview')
      return (
        <EmptyState
          art="bubble"
          title="인터뷰를 먼저 마쳐 주세요"
          sub="답한 내용을 AI가 정리하면 여기서 확인해요">
          <Cta>인터뷰 하러 가기</Cta>
        </EmptyState>
      );
    if (state === 'error') return <ErrorState />;
    if (state === 'active')
      return (
        <>
          <StepCard
            art="list"
            title="이 내용으로 AI가 답해요"
            sub="내가 승인한 것만 쓰이고 있어요. 바꾸고 싶으면 클론을 해제해요."
          />
          <Items items={PROFILE.filter((p) => p.id !== 3)} isOn={() => true} />
        </>
      );
    return (
      <>
        <StepCard
          art="list"
          title="인터뷰로 이렇게 정리했어요"
          sub="켜 둔 것만 AI가 써요. 승인하기 전에는 아무것도 쓰이지 않아요."
        />
        {drafts.length === 0 ? (
          <Note className="mt-3">
            정리할 내용이 없어요. 인터뷰에 몇 가지 더 답한 뒤 다시 정리해 보세요.
          </Note>
        ) : (
          <>
            <Items items={drafts} isOn={(id) => !off.includes(id)} toggles />
            <Text variant="meta" tone="text3" className="mt-2 px-1">
              따옴표 안은 내가 직접 쓴 말이고, AI 요약은 AI가 쓴 거예요.
            </Text>
          </>
        )}
      </>
    );
  };

  return (
    <Screen
      header={<AppBar title="AI 프로필 검토" />}
      footer={
        state === 'reviewing' ? (
          <BottomCTA>
            <Cta disabled={chosen === 0}>
              {chosen === 0 ? '하나 이상 켜 주세요' : `${chosen}개 승인하기`}
            </Cta>
          </BottomCTA>
        ) : state === 'active' ? (
          <BottomCTA>
            <Cta tone="danger">클론 해제하기</Cta>
          </BottomCTA>
        ) : undefined
      }
      overlay={
        sheet ? (
          <Sheet>
            <Text variant="head">AI 클론을 해제할까요?</Text>
            <View className="mt-3 gap-1.5">
              <Text variant="sub" tone="text2">
                · 인터뷰 답변과 승인한 프로필이 모두 지워져요
              </Text>
              <Text variant="sub" tone="text2">
                · 이후 AI 답변은 기본 엄빠 AI로 바뀌어요
              </Text>
            </View>
            <View className="mt-6 flex-row gap-2">
              <View className="flex-1">
                <Cta tone="fill">취소</Cta>
              </View>
              <View className="flex-1">
                <Cta tone="danger">해제하기</Cta>
              </View>
            </View>
          </Sheet>
        ) : undefined
      }>
      <View style={{ marginTop: -scroll }}>{body()}</View>
    </Screen>
  );
}
