import { cn, Text, View } from '../../rn';
import {
  AppBar,
  BottomCTA,
  Check,
  Chips,
  Cta,
  ErrorState,
  Field,
  Icon,
  Illust,
  ListCard,
  Note,
  Screen,
  SectionTitle,
  Sheet,
  Skeleton,
  TextArea,
  Toast,
} from '../../ui';
import {
  CAT_ART,
  CYCLE_DAYS,
  cycleLabel,
  DOCS,
  KNOWLEDGE_LABEL,
  ROUTINE_CATEGORIES,
  type Guide,
  type GuideItem,
} from './data';

const DIVIDER = 'border-t border-divider';

export type AskDraft = { question?: string; environment?: string; experience?: string };

export function GuideAskScreen({
  draft = {},
  pending,
  notFound,
}: {
  draft?: AskDraft;
  pending?: boolean;
  notFound?: boolean;
}) {
  const question = draft.question ?? '';
  return (
    <Screen
      header={<AppBar title="맞춤 가이드 받기" />}
      footer={
        <BottomCTA>
          <Cta disabled={!question.trim() || pending}>{pending ? '만드는 중…' : '가이드 만들기'}</Cta>
        </BottomCTA>
      }>
      <View className="gap-3">
        <View className="rounded-card bg-card p-2">
          <TextArea
            value={question}
            placeholder="예: 패딩 세탁은 어떻게 해요?"
            className="min-h-[120px]"
          />
        </View>
        <View className="gap-2 rounded-card bg-card px-5 py-4">
          <Field label="내 환경 (선택)" value={draft.environment} placeholder="예: 원룸, 드럼 세탁기" />
          <Field
            label="해 본 경험 (선택)"
            value={draft.experience}
            placeholder="예: 처음 해 봐요, 지난번에 얼룩이 남았어요"
          />
        </View>
        {notFound && (
          <Text variant="sub" tone="text2" className="px-1">
            관련 생활 지식이 아직 없어요. 질문을 조금 다르게 적어 보거나, 엄빠에게 물어보세요.
          </Text>
        )}
        <Text variant="meta" tone="text3" className="px-1">
          내 환경과 경험을 적으면 더 맞는 안내를 만들어요. 안내는 생활 지식 문서를 바탕으로 해요.
        </Text>
      </View>
    </Screen>
  );
}

const dateLabel = (d: string) => {
  const [, m, day] = d.split('-').map(Number);
  return m && day ? `${m}월 ${day}일` : d;
};

export function GuideDetailScreen({
  id = 1,
  state = 'ok',
}: {
  id?: number;
  state?: 'ok' | 'loading' | 'error';
}) {
  if (state === 'loading')
    return (
      <Screen header={<AppBar />}>
        <Skeleton variant="list" />
      </Screen>
    );
  if (state === 'error')
    return (
      <Screen header={<AppBar />}>
        <ErrorState />
      </Screen>
    );
  const g = DOCS.find((d) => d.id === id) ?? DOCS[0];
  const paragraphs = g.body.split(/\n{2,}/).filter((p) => p.trim());
  return (
    <Screen header={<AppBar title={KNOWLEDGE_LABEL[g.category]} />} contentClassName="pb-6">
      <View className="rounded-card bg-card px-5 pb-6 pt-4">
        <View className="items-center">
          <Illust name={CAT_ART[g.category]} size={104} glow />
        </View>
        <Text variant="meta" tone="text3" className="mt-2">
          {KNOWLEDGE_LABEL[g.category]}
        </Text>
        <Text variant="title" className="mt-1">
          {g.title}
        </Text>
        <View className="mt-4 flex-row items-center gap-3 rounded-inset bg-inset py-2 pl-4 pr-2">
          <View className="min-w-0 flex-1">
            <Text variant="meta" tone="text3">
              출처 · {dateLabel(g.lastVerifiedAt)} 내용 확인
            </Text>
            <Text variant="sub" weight="medium" numberOfLines={1}>
              {g.sourceName}
            </Text>
          </View>
          <View className="h-9 shrink-0 flex-row items-center gap-1 rounded-inset bg-card px-3">
            <Icon name="externalLink" size={14} className="text-text-2" />
            <Text variant="sub" weight="medium" tone="text2">
              원문
            </Text>
          </View>
        </View>
      </View>
      <View className="mt-3 gap-3 rounded-card bg-card px-5 py-5">
        {paragraphs.map((p, i) => (
          <Text key={i}>{p}</Text>
        ))}
      </View>
      <View className="mt-3 w-full items-center py-3">
        <Text variant="sub" tone="text3">
          막히면 엄빠에게 물어보기
        </Text>
      </View>
    </Screen>
  );
}

function Items({ title, items, numbered }: { title: string; items: GuideItem[]; numbered?: boolean }) {
  if (items.length === 0) return null;
  const done = items.filter((i) => i.checked).length;
  return (
    <>
      <SectionTitle
        action={
          <Text variant="sub" tone="text3">
            {done}/{items.length}
          </Text>
        }>
        {title}
      </SectionTitle>
      <ListCard>
        {items.map((it, i) => (
          <View key={it.id} className={cn('flex-row gap-3.5 px-5 py-4', i > 0 && DIVIDER)}>
            <Check on={it.checked} />
            <Text className={cn('min-w-0 flex-1', it.checked && 'opacity-40')}>
              {numbered ? `${i + 1}. ` : ''}
              {it.content}
            </Text>
          </View>
        ))}
      </ListCard>
    </>
  );
}

export function MyGuideScreen({
  guide: g,
  sheet,
  toast,
}: {
  guide: Guide;
  sheet?: boolean;
  toast?: string;
}) {
  const need = g.supplies.filter((s) => !s.checked);
  return (
    <View className="h-full">
      <Screen
        header={<AppBar title="맞춤 가이드" />}
        contentClassName="pb-6"
        footer={
          <BottomCTA>
            <View className="flex-row gap-2">
              <View className="flex-1">
                <Cta tone="fill" disabled={need.length === 0}>
                  준비물 담기
                </Cta>
              </View>
              <View className="flex-1">
                <Cta disabled={!!g.routineTaskId}>
                  {g.routineTaskId ? '할 일에 추가됨' : '할 일로 추가'}
                </Cta>
              </View>
            </View>
          </BottomCTA>
        }
        overlay={
          sheet ? (
            <Sheet>
              <Text variant="head">반복 할 일로 추가할까요?</Text>
              <Text variant="sub" tone="text2" className="mt-1">
                “{g.title}”을(를) 정해 둔 주기마다 알려드려요.
              </Text>
              <Text variant="meta" tone="text3" className="mt-4">
                분야
              </Text>
              <View className="-mx-4">
                <Chips items={ROUTINE_CATEGORIES} value="OTHER" />
              </View>
              <Text variant="meta" tone="text3" className="mt-2">
                처음 주기
              </Text>
              <View className="-mx-4">
                <Chips
                  items={CYCLE_DAYS.map((d) => [String(d), cycleLabel(d)] as const)}
                  value="7"
                />
              </View>
              <Note className="mt-3">주기는 실제로 한 기록을 보고 서버가 조금씩 맞춰 가요.</Note>
              <View className="mt-6 flex-row gap-2">
                <View className="flex-1">
                  <Cta tone="fill">취소</Cta>
                </View>
                <View className="flex-1">
                  <Cta>추가하기</Cta>
                </View>
              </View>
            </Sheet>
          ) : undefined
        }>
        <View className="rounded-card bg-card px-5 pb-5 pt-5">
          <Text variant="meta" tone="text3">
            내 상황에 맞춘 안내
          </Text>
          <Text variant="title" className="mt-1">
            {g.title}
          </Text>
        </View>
        <Items title="준비물" items={g.supplies} />
        <Items title="단계별 안내" items={g.steps} numbered />
        <Items title="마친 뒤 확인" items={g.checklist} />
        {g.sources.length > 0 && (
          <>
            <SectionTitle>근거 출처</SectionTitle>
            <ListCard>
              {g.sources.map((s, i) => (
                <View
                  key={s.title + i}
                  className={cn('flex-row items-center gap-3 px-5 py-4', i > 0 && DIVIDER)}>
                  <View className="min-w-0 flex-1">
                    <Text variant="meta" tone="text3">
                      {s.category}
                    </Text>
                    <Text weight="medium" numberOfLines={1}>
                      {s.title}
                    </Text>
                    <Text variant="sub" tone="text2" numberOfLines={1}>
                      {s.sourceName}
                    </Text>
                  </View>
                  <Icon name="externalLink" size={16} className="text-text-3" />
                </View>
              ))}
            </ListCard>
          </>
        )}
        <View className="mt-3 w-full items-center py-3">
          <Text variant="sub" tone="text3">
            막히면 엄빠에게 물어보기
          </Text>
        </View>
      </Screen>
      {!!toast && <Toast message={toast} />}
    </View>
  );
}
