import { Text, View } from '../../rn';
import {
  AppBar,
  Avatar,
  BottomCTA,
  Cta,
  ErrorState,
  Field,
  ListCard,
  MiniBtn,
  Note,
  Pill,
  Row,
  Screen,
  SectionTitle,
  Sheet,
  StepCard,
} from '../../ui';

const ROUTINE_CATEGORIES = [
  ['LAUNDRY', '빨래'],
  ['CLEANING', '청소'],
  ['RECYCLING', '분리수거'],
  ['OTHER', '기타'],
] as const;
const CYCLE_DAYS = [1, 3, 7, 14, 30];
const cycleLabel = (d: number) => (d === 1 ? '매일' : `${d}일마다`);

export const MAX_DURATION_NOTICE =
  '최대 통화 시간에 가까워졌어요. 곧 통화를 마무리하고 요약해 드릴게요.';

export function CallIdle({ targets, picked = 0 }: { targets: string[]; picked?: number }) {
  const label = targets[picked];
  return (
    <Screen
      header={<AppBar title="AI 엄빠 통화" />}
      footer={
        <BottomCTA>
          <Cta icon="phoneFill">{`${label}에게 전화하기`}</Cta>
        </BottomCTA>
      }>
      <StepCard
        art="bubble"
        title="AI 엄빠와 통화해요"
        sub="물어보고 싶은 걸 말로 편하게 이야기해요. 통화는 녹음하지 않아요.">
        <View className="flex-row flex-wrap gap-2">
          {targets.map((t, i) => (
            <Pill key={t} on={i === picked} size="md">
              {t}
            </Pill>
          ))}
        </View>
      </StepCard>
      <Note className="mt-3">
        AI가 말하는 통화예요. 실제 부모님이 아니고, 건강·안전 판단은 대신해 주지 않아요.
      </Note>
    </Screen>
  );
}

export function CallFailed({ error }: { error: string }) {
  return (
    <Screen
      header={<AppBar title="AI 엄빠 통화" />}
      footer={
        <BottomCTA>
          <Cta tone="fill">나가기</Cta>
        </BottomCTA>
      }>
      <ErrorState title="통화를 이어가지 못했어요" sub={error} />
    </Screen>
  );
}

export type Candidate = { title: string; dueHint?: string };

export type Draft = { hint?: string; name: string; category: string; cycle: number };

export function CallSummary({
  summary,
  candidates = [],
  registered = [],
  endedByLimit,
  draft,
}: {
  summary?: string;
  candidates?: Candidate[];
  registered?: number[];
  endedByLimit?: boolean;
  draft?: Draft;
}) {
  return (
    <Screen
      header={<AppBar title="AI 엄빠 통화" />}
      footer={
        <BottomCTA>
          <Cta>끝내기</Cta>
        </BottomCTA>
      }
      overlay={draft && <RegisterSheet draft={draft} />}>
      {endedByLimit && (
        <Note className="mb-3">최대 통화 시간이 되어 AI가 통화를 마무리했어요.</Note>
      )}
      <StepCard art="list" title="통화가 끝났어요" sub={summary || '요약할 내용이 없어요.'} />
      {candidates.length > 0 && (
        <>
          <SectionTitle>생활 작업으로 등록할까요?</SectionTitle>
          <ListCard>
            {candidates.map((c, i) => (
              <Row
                key={c.title}
                divider={i > 0}
                title={c.title}
                sub={c.dueHint}
                right={
                  registered.includes(i) ? (
                    <Text variant="sub" tone="text3">
                      등록했어요
                    </Text>
                  ) : (
                    <MiniBtn>등록</MiniBtn>
                  )
                }
              />
            ))}
          </ListCard>
          <Text variant="meta" tone="text3" className="mt-2 px-1">
            확인한 작업만 등록해요. 분야와 주기는 등록할 때 골라요.
          </Text>
        </>
      )}
    </Screen>
  );
}

function RegisterSheet({ draft }: { draft: Draft }) {
  return (
    <Sheet>
      <Text variant="head">생활 작업으로 등록해요</Text>
      <Text variant="sub" tone="text2" className="mt-1.5">
        {draft.hint
          ? `AI가 통화에서 제안한 작업이에요 · ${draft.hint}`
          : 'AI가 통화에서 제안한 작업이에요. 확인하고 등록해 주세요.'}
      </Text>
      <View className="mt-5">
        <Field label="무엇을 할까요?" value={draft.name} />
      </View>
      <Text variant="meta" tone="text3" className="mt-5">
        분야
      </Text>
      <View className="mt-2 flex-row flex-wrap gap-2">
        {ROUTINE_CATEGORIES.map(([k, l]) => (
          <Pill key={k} size="md" on={draft.category === k}>
            {l}
          </Pill>
        ))}
      </View>
      <Text variant="meta" tone="text3" className="mt-5">
        얼마나 자주?
      </Text>
      <View className="mt-2 flex-row flex-wrap gap-2">
        {CYCLE_DAYS.map((d) => (
          <Pill key={d} size="md" on={draft.cycle === d}>
            {cycleLabel(d)}
          </Pill>
        ))}
      </View>
      <Cta className="mt-6" disabled={!draft.name.trim()}>
        등록하기
      </Cta>
    </Sheet>
  );
}

export type LivePhase = 'connecting' | 'live' | 'ending';

export function CallLive({
  label,
  phase,
  muted,
  notice,
  persona,
}: {
  label: string;
  phase: LivePhase;
  muted?: boolean;
  notice?: string;
  persona?: boolean;
}) {
  const status =
    phase === 'connecting'
      ? '연결하는 중이에요'
      : phase === 'ending'
        ? '통화를 정리하는 중이에요'
        : muted
          ? '음소거 중이에요'
          : '듣고 있어요';
  return (
    <Screen
      header={<AppBar title={label} />}
      footer={
        <BottomCTA>
          {phase === 'live' && (
            <View className="flex-row gap-2">
              <View className="flex-1">
                <Cta tone="fill" icon={muted ? 'microphone' : 'microphoneSlash'}>
                  {muted ? '음소거 해제' : '음소거'}
                </Cta>
              </View>
              <View className="flex-1">
                <Cta tone="fill" icon="squareFill">
                  말 멈추기
                </Cta>
              </View>
            </View>
          )}
          <Cta tone="danger" icon="close" disabled={phase !== 'live'}>
            통화 끝내기
          </Cta>
        </BottomCTA>
      }>
      <StepCard art="bubble" title={label} sub={status}>
        <View className="items-center">
          <Avatar name={label} size={64} ai={!persona} />
        </View>
        {!!notice && (
          <Note className="mt-4">
            <Text variant="sub">{notice}</Text>
          </Note>
        )}
      </StepCard>
    </Screen>
  );
}
