import { Text, View } from '../../rn';
import {
  BottomCTA,
  Cta,
  EmptyState,
  ErrorState,
  Icon,
  Progress,
  Screen,
  Skeleton,
  StepCard,
  TextArea,
} from '../../ui';
import { INTERVIEW } from './data';

type Gate = 'loading' | 'none' | 'invited' | 'error';

export function InterviewGate({ gate }: { gate: Gate }) {
  if (gate === 'loading')
    return (
      <Screen header={<View className="h-14" />}>
        <Skeleton variant="list" />
      </Screen>
    );
  if (gate === 'error')
    return (
      <Screen header={<View className="h-14" />}>
        <ErrorState />
      </Screen>
    );
  return (
    <Screen header={<View className="h-14" />} contentClassName="pt-14">
      {gate === 'none' ? (
        <EmptyState
          art="bubble"
          title="진행 중인 AI 클론이 없어요"
          sub="자녀가 클론을 요청하면 여기서 인터뷰를 시작해요">
          <Cta tone="fill">돌아가기</Cta>
        </EmptyState>
      ) : (
        <EmptyState
          art="bubble"
          title="먼저 동의해 주세요"
          sub="홈의 안내에서 AI 클론에 동의하면 인터뷰를 시작할 수 있어요">
          <Cta tone="fill">돌아가기</Cta>
        </EmptyState>
      )}
    </Screen>
  );
}

export function InterviewQuestion({ answered, text = '' }: { answered: number; text?: string }) {
  const total = INTERVIEW.length;
  const q = INTERVIEW[answered];
  return (
    <Screen
      header={
        <View className="h-14 flex-row items-center gap-2 px-1">
          <View className="size-11 items-center justify-center">
            <Icon name="close" size={24} />
          </View>
          <View className="flex-1 flex-row items-center gap-3 pr-5">
            <Progress value={answered / total} className="flex-1" />
            <Text variant="sub" weight="semibold" tone="text2">
              {Math.min(answered + 1, total)}/{total}
            </Text>
          </View>
        </View>
      }
      footer={
        <BottomCTA>
          <View className="flex-row gap-2">
            <View className="w-28 shrink-0">
              <Cta tone="fill">건너뛰기</Cta>
            </View>
            <View className="flex-1">
              <Cta disabled={!text.trim()}>다음</Cta>
            </View>
          </View>
        </BottomCTA>
      }>
      <StepCard art="bubble" title={q.question} sub="평소 자녀에게 말하듯 써 주세요">
        <TextArea value={text} placeholder="짧아도 괜찮아요" />
      </StepCard>
      <Text variant="meta" tone="text3" className="mt-2 px-1">
        답하기 어려운 건 건너뛰어도 돼요. 언제든 그만하고 나중에 이어서 할 수 있어요.
      </Text>
    </Screen>
  );
}

export function InterviewFinish({
  answered,
  skipped,
  needsProfile = true,
}: {
  answered: number;
  skipped: boolean;
  needsProfile?: boolean;
}) {
  const total = INTERVIEW.length;
  return (
    <Screen
      contentClassName="pt-14"
      footer={
        <BottomCTA>
          <View className="gap-2">
            <Cta disabled={needsProfile && answered === 0}>
              {needsProfile ? '정리된 내용 만들기' : '정리된 내용 확인하기'}
            </Cta>
            {skipped && <Cta tone="fill">건너뛴 질문 다시 보기</Cta>}
          </View>
        </BottomCTA>
      }>
      <StepCard
        art="bubble"
        title={answered >= total ? '인터뷰를 다 했어요' : '답한 만큼 정리해 볼까요'}
        sub={
          answered === 0
            ? '한 가지라도 답해야 정리할 수 있어요.\n건너뛴 질문을 다시 볼 수 있어요.'
            : `정리된 내용을 먼저 확인해요.\n승인한 것만 AI에 쓰여요.`
        }
      />
    </Screen>
  );
}
