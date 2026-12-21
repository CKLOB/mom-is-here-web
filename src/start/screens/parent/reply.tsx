import { Text, View } from '../../rn';
import {
  AppBar,
  BottomCTA,
  Cta,
  EmptyState,
  MiniBtn,
  Screen,
  Skeleton,
  StepCard,
  TextArea,
  Toggle,
} from '../../ui';
import { WAITING, withGa } from './data';
import { WaveBars } from './wave-bars';

const Q = WAITING[0];

export function ReplyGate({ gate }: { gate: 'loading' | 'missing' }) {
  return (
    <Screen header={<AppBar />} contentClassName="pt-4">
      {gate === 'loading' ? (
        <Skeleton variant="list" />
      ) : (
        <EmptyState
          art="envelope"
          title="질문을 찾을 수 없어요"
          sub="이미 답장했거나 자녀가 질문을 지웠어요">
          <Cta tone="fill">홈으로</Cta>
        </EmptyState>
      )}
    </Screen>
  );
}

export function ReplySent({ toFamily }: { toFamily: boolean }) {
  return (
    <Screen
      contentClassName="pt-14"
      footer={
        <BottomCTA>
          <Cta>홈으로</Cta>
        </BottomCTA>
      }>
      <StepCard
        art="letter"
        title="답장을 보냈어요"
        sub={`${withGa(Q.from ?? '자녀')} 읽으면 알려드릴게요${toFamily ? '\n가족 노하우에도 저장했어요' : ''}`}
      />
    </Screen>
  );
}

export function ParentReply({
  text = '',
  listening,
  toFamily = true,
  sending,
}: {
  text?: string;
  listening?: boolean;
  toFamily?: boolean;
  sending?: boolean;
}) {
  return (
    <Screen
      header={<AppBar title="답장하기" />}
      footer={
        <BottomCTA>
          <Cta disabled={!text.trim() || listening || sending}>
            {sending ? '보내는 중…' : `${Q.from ?? '자녀'}에게 답장 보내기`}
          </Cta>
        </BottomCTA>
      }>
      <View className="rounded-card bg-card p-5">
        <Text variant="meta" tone="text3">
          {Q.asked} · {withGa(Q.from ?? '자녀')} 물어봤어요
        </Text>
        <Text variant="title" className="mt-2">
          {Q.text}
        </Text>
      </View>
      <View className="mt-3 rounded-card bg-card px-5 pb-4 pt-4">
        {listening ? (
          <View className="h-[168px] items-center justify-center gap-3">
            <View className="h-8 flex-row items-end gap-1">
              <WaveBars heights={[14, 26, 18, 30, 12]} />
            </View>
            <Text weight="medium" className="text-center">
              듣고 있어요
            </Text>
            <Text variant="sub" tone="text3" className="text-center">
              다 말하면 아래 버튼을 눌러 주세요
            </Text>
          </View>
        ) : (
          <TextArea
            value={text}
            placeholder="편하게 써 주세요. 맞춤법은 신경 안 써도 돼요"
            className="h-[168px]"
          />
        )}
        <View className="mt-3 flex-row items-center justify-between">
          <Text variant="meta" tone="text3">
            {text.length}자
          </Text>
          <MiniBtn active={listening} icon={listening ? 'squareFill' : 'microphone'}>
            {listening ? '다 말했어요' : '말로 답하기'}
          </MiniBtn>
        </View>
      </View>
      <View className="mt-3 flex-row items-center gap-3 rounded-card bg-card px-5 py-4">
        <View className="flex-1">
          <Text weight="medium">가족 노하우로도 저장</Text>
          <Text variant="sub" tone="text3">
            저장하면 엄빠 AI가 이 답을 근거로 써요
          </Text>
        </View>
        <Toggle on={toFamily} />
      </View>
    </Screen>
  );
}
