import { cn, font, Text, tokenColor, useType, View } from '../../rn';
import {
  Banner,
  BrandHeader,
  Chips,
  ErrorState,
  Icon,
  Illust,
  ListCard,
  MiniBtn,
  Row,
  Screen,
  SectionTitle,
  Skeleton,
  TabBar,
  Tile,
  TileGrid,
  Toast,
  TopTabs,
} from '../../ui';
import {
  CAT_ART,
  DOCS,
  KNOWLEDGE_LABEL,
  MY_GUIDES,
  MY_TIPS,
  PENDING,
  RECIPES,
  TIPS,
  type KnowledgeCategory,
  type MyTip,
  type Tip,
} from './data';

const CATS = [
  ['all', '전체'],
  ['COOKING', '요리'],
  ['LAUNDRY', '세탁'],
  ['CLEANING', '청소'],
  ['HOUSING', '주거'],
  ['GROCERY', '장보기'],
] as const;
const TABS = [
  ['guide', '생활 가이드'],
  ['recipe', '레시피'],
  ['tips', '노하우 공유'],
] as const;

type Tab = (typeof TABS)[number][0];
type Cat = (typeof CATS)[number][0];
type TCat = 'all' | 'saved' | 'mine';
export type ListState = 'list' | 'loading' | 'error' | 'empty';

export type KnowhowTabProps = {
  tab?: Tab;
  cat?: Cat;
  tcat?: TCat;
  search?: string;
  state?: ListState;
  myGuides?: boolean;
  pending?: boolean;
  toast?: string;
};

function SearchInput({ value }: { value: string }) {
  const type = useType();
  const body = type('body');
  return (
    <View className="px-4 pb-3">
      <View className="h-12 w-full justify-center rounded-cta bg-card px-4 py-0">
        <span
          className="t clamp-1"
          style={{
            fontSize: body.fontSize,
            letterSpacing: body.letterSpacing,
            ...font('medium'),
            color: tokenColor(value ? 'text1' : 'textOff'),
          }}>
          {value || '곰팡이, 분리수거, 김치찌개…'}
        </span>
      </View>
    </View>
  );
}

function MyGuideRow({ title, done, total }: { title: string; done: number; total: number }) {
  return (
    <View className="flex-row items-center gap-3 rounded-card bg-card px-5 py-4">
      <View className="min-w-0 flex-1">
        <Text weight="medium" numberOfLines={1}>
          {title}
        </Text>
        <Text variant="sub" tone="text3">
          {done}/{total} 완료
        </Text>
      </View>
      <Icon name="chevronRight" size={20} className="text-text-off" />
    </View>
  );
}

function EmptyNote({ children }: { children: string }) {
  return (
    <View className="rounded-card bg-card py-12">
      <Text variant="sub" tone="text3" className="text-center">
        {children}
      </Text>
    </View>
  );
}

function Empty() {
  return <EmptyNote>찾는 게 없어요. 엄빠에게 물어볼까요?</EmptyNote>;
}

function GuideTab({
  cat,
  search,
  state,
  myGuides,
}: {
  cat: Cat;
  search?: string;
  state: ListState;
  myGuides?: boolean;
}) {
  const q = search ?? '';
  const gl = DOCS.filter(
    (d) => (cat === 'all' || d.category === cat) && (d.title + d.body).includes(q),
  );
  return (
    <>
      <View className="mb-3 gap-2.5">
        <Banner
          icon="write"
          title="내 상황에 맞는 가이드 받기"
          sub="궁금한 걸 적으면 준비물과 단계를 만들어요"
        />
        {myGuides && MY_GUIDES.map((g) => <MyGuideRow key={g.title} {...g} />)}
      </View>
      {state === 'loading' ? (
        <Skeleton variant="tiles" />
      ) : state === 'error' ? (
        <ErrorState />
      ) : state === 'empty' || gl.length === 0 ? (
        <Empty />
      ) : (
        <TileGrid>
          {gl.map((g) => (
            <Tile
              key={g.id}
              art={<Illust name={CAT_ART[g.category as KnowledgeCategory]} size={80} />}
              label={KNOWLEDGE_LABEL[g.category]}
              title={g.title}
              date={g.sourceName}
            />
          ))}
        </TileGrid>
      )}
    </>
  );
}

function RecipeTab({ pending, state }: { pending?: boolean; state: ListState }) {
  return (
    <>
      <View className="mb-3 gap-2.5">
        <Banner
          icon="write"
          title="우리 집 레시피 적기"
          sub="가족이 확인하면 가족 레시피에 올라와요"
        />
        <Banner
          icon="sparkleFill"
          title="가진 재료로 요리 추천받기"
          sub="가족 레시피를 먼저, 없으면 AI가 제안해요"
        />
      </View>
      {pending && (
        <View className="mb-3">
          <SectionTitle>승인을 기다리는 레시피</SectionTitle>
          <ListCard>
            {PENDING.map((r, i) => (
              <Row
                key={r.id}
                divider={i > 0}
                title={r.title}
                sub={r.mine ? '가족이 확인하면 올라와요' : '승인하면 가족 레시피에 올라가요'}
                right={
                  r.mine ? (
                    <Text variant="sub" weight="medium" tone="text3">
                      대기 중
                    </Text>
                  ) : (
                    <View className="flex-row gap-2">
                      <MiniBtn>거절</MiniBtn>
                      <MiniBtn>승인</MiniBtn>
                    </View>
                  )
                }
              />
            ))}
          </ListCard>
        </View>
      )}
      {state === 'empty' ? (
        <Empty />
      ) : (
        <TileGrid>
          {RECIPES.map((r) => {
            const need = r.ingredients.filter((i) => !i.have).length;
            return (
              <Tile
                key={r.id}
                art={<Illust name="pot" size={80} />}
                label={`From. ${r.by}`}
                title={r.title}
                date={`${r.minutes ? `${r.minutes}분 · ` : ''}살 것 ${need}개`}
              />
            );
          })}
        </TileGrid>
      )}
    </>
  );
}

function MyTipCard({ t }: { t: MyTip }) {
  return (
    <View className="rounded-card bg-card px-5 pb-4 pt-5">
      <View className="flex-row items-center gap-1.5">
        <Text variant="meta" tone="text3">
          {t.category}
        </Text>
        <Text variant="meta" tone="text3">
          ·
        </Text>
        <Text variant="meta" tone="text3">
          {t.when}
        </Text>
        <View
          className={cn(
            'ml-auto rounded-tag px-1.5 py-0.5',
            t.status === 'posted'
              ? 'bg-fill'
              : t.status === 'review'
                ? 'border border-accent-line'
                : 'border border-hairline',
          )}>
          <Text
            variant="tiny"
            weight="medium"
            tone={t.status === 'posted' ? 'text2' : t.status === 'review' ? 'accentInk' : 'danger'}>
            {t.status === 'posted' ? '게시됨' : t.status === 'review' ? '검토 중' : '숨김'}
          </Text>
        </View>
      </View>
      <Text weight="semibold" tone={t.status === 'hidden' ? 'text3' : 'text1'} className="mt-2.5">
        {t.title}
      </Text>
      <Text variant="sub" tone="text2" className="mt-1">
        {t.body}
      </Text>
      {t.status === 'review' && (
        <>
          <Text variant="meta" tone="text3" className="mt-3">
            운영자가 확인하고 있어요. 보통 하루 안에 끝나요. 그동안은 나만 볼 수 있어요.
          </Text>
          <View className="mt-2.5 flex-row">
            <MiniBtn>삭제</MiniBtn>
          </View>
        </>
      )}
      {t.status === 'posted' && (
        <View className="mt-3 flex-row items-center gap-1.5">
          <Icon name="bookmark" size={14} className="text-text-3" />
          <Text variant="meta" tone="text3">
            {t.saves}명이 저장했어요
          </Text>
          <View className="ml-auto">
            <MiniBtn>삭제</MiniBtn>
          </View>
        </View>
      )}
      {t.status === 'hidden' && (
        <View className="mt-3 rounded-inset bg-inset px-4 py-3">
          <Text variant="sub" tone="text2">
            {t.reason}
          </Text>
          <View className="mt-2.5 flex-row gap-2">
            <MiniBtn icon="pencil">고쳐서 다시 요청</MiniBtn>
            <MiniBtn>삭제</MiniBtn>
          </View>
        </View>
      )}
    </View>
  );
}

function TipCard({ t }: { t: Tip }) {
  return (
    <View className="rounded-card bg-card px-5 pb-3 pt-5">
      <View className="flex-row items-center gap-1.5">
        <Text variant="meta" tone="text3">
          {t.author}
        </Text>
        <Text variant="meta" tone="text3">
          ·
        </Text>
        <Text variant="meta" tone="text3">
          {t.category}
        </Text>
        <View
          className={cn(
            'ml-auto rounded-tag px-1.5 py-0.5',
            t.verified ? 'bg-fill' : 'border border-accent-line',
          )}>
          <Text variant="tiny" weight="medium" tone={t.verified ? 'text2' : 'accentInk'}>
            {t.verified ? '운영자 확인' : '확인 전 팁'}
          </Text>
        </View>
      </View>
      <Text weight="semibold" className="mt-2.5">
        {t.title}
      </Text>
      <Text variant="sub" tone="text2" className="mt-1">
        {t.body}
      </Text>
      <View className="mt-3 flex-row items-center">
        <View className="-ml-2 h-9 flex-row items-center gap-1.5 px-2">
          <Icon
            name={t.saved ? 'bookmarkFill' : 'bookmark'}
            size={16}
            className={t.saved ? 'text-text-1' : 'text-text-3'}
          />
          <Text
            variant="sub"
            weight={t.saved ? 'semibold' : undefined}
            tone={t.saved ? 'text1' : 'text3'}>
            {t.saves > 0 ? t.saves.toLocaleString() : t.saved ? '저장함' : '저장'}
          </Text>
        </View>
        <View className="ml-auto h-9 flex-row items-center gap-1 px-2">
          <Icon name="flag" size={14} className="text-text-off" />
          <Text variant="sub" tone="textOff">
            신고
          </Text>
        </View>
      </View>
    </View>
  );
}

function TipsTab({ tcat, state }: { tcat: TCat; state: ListState }) {
  const tl = state === 'empty' ? [] : tcat === 'saved' ? TIPS.filter((t) => t.saved) : TIPS;
  const ml = state === 'empty' ? [] : MY_TIPS;
  return (
    <View className="gap-2.5">
      <Banner
        icon="write"
        title="내 생활 팁 공유하기"
        sub="운영자가 확인하면 모두에게 보여요"
      />
      {tcat === 'mine' && ml.map((t) => <MyTipCard key={t.id} t={t} />)}
      {tcat === 'mine' && ml.length === 0 && <EmptyNote>아직 쓴 팁이 없어요</EmptyNote>}
      {tcat !== 'mine' && state === 'loading' && <Skeleton variant="list" />}
      {tcat !== 'mine' && state !== 'loading' && tl.map((t) => <TipCard key={t.id} t={t} />)}
      {tcat !== 'mine' && state !== 'loading' && tl.length === 0 && (
        <EmptyNote>
          {tcat === 'saved' ? '아직 저장한 팁이 없어요' : '아직 올라온 팁이 없어요'}
        </EmptyNote>
      )}
    </View>
  );
}

export function KnowhowTab({
  tab = 'guide',
  cat = 'all',
  tcat = 'all',
  search,
  state = 'list',
  myGuides,
  pending,
  toast,
}: KnowhowTabProps) {
  const searching = search !== undefined;
  const header = (
    <>
      <BrandHeader
        unread={1}
        right={
          <View className="size-10 items-center justify-center">
            <Icon name={searching ? 'close' : 'search'} size={24} className="text-text-off" />
          </View>
        }
      />
      {searching && <SearchInput value={search} />}
      <TopTabs items={TABS} value={tab} />
      {tab === 'guide' && <Chips items={CATS} value={cat} />}
      {tab === 'tips' && (
        <Chips
          items={[
            ['all', '전체'],
            ['saved', '저장한 팁'],
            ['mine', `내가 쓴 팁 ${MY_TIPS.length}`],
          ]}
          value={tcat}
        />
      )}
    </>
  );
  return (
    <View className="h-full">
      <View className="min-h-0 flex-1">
        <Screen header={header} contentClassName={tab === 'recipe' ? 'pt-4' : undefined}>
          {tab === 'guide' && (
            <GuideTab cat={cat} search={search} state={state} myGuides={myGuides} />
          )}
          {tab === 'recipe' && <RecipeTab pending={pending} state={state} />}
          {tab === 'tips' && <TipsTab tcat={tcat} state={state} />}
        </Screen>
      </View>
      <TabBar active="knowhow" />
      {!!toast && <Toast message={toast} />}
    </View>
  );
}
