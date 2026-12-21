import type { ReactNode } from 'react';

import { cn, Text, View } from '../../rn';
import {
  Avatar,
  Banner,
  BrandHeader,
  Chips,
  Cta,
  EmptyState,
  ErrorState,
  Hero,
  Icon,
  Illust,
  Screen,
  Sheet,
  Skeleton,
  TabBar,
  Tile,
  TileGrid,
  Toast,
  TopTabs,
} from '../../ui';
import { InviteSheet } from '../sheets';
import {
  audienceOf,
  CONNECTED,
  DATE,
  PEOPLE,
  POSTS,
  QUESTIONS,
  type Post,
  type Question,
} from './data';

const TABS = [
  ['letters', '답장함'],
  ['feed', '소식'],
] as const;

export function Ring() {
  return <View className="absolute -inset-1 rounded-chip border-2 border-accent" />;
}

type Load = 'loading' | 'error';
type Gate = Load | 'empty';

export type FamilySheet =
  | { kind: 'answer'; q: Question }
  | { kind: 'invite'; who: string; link?: string; error?: boolean }
  | { kind: 'menu'; post: Post }
  | { kind: 'audience'; post: Post; to: number[] }
  | { kind: 'delete'; post: Post };

export function FamilyTab({
  tab = 'letters',
  gate,
  box = 'got',
  letters = QUESTIONS,
  clones = { active: 1, progress: 1 },
  lettersState,
  posts = POSTS,
  feedState,
  sheet,
  toast,
}: {
  tab?: 'letters' | 'feed';
  gate?: Gate;
  box?: 'got' | 'sent';
  letters?: Question[];
  clones?: { active: number; progress: number };
  lettersState?: Load;
  posts?: Post[];
  feedState?: Load;
  sheet?: FamilySheet;
  toast?: string;
}) {
  let body: ReactNode;
  if (gate === 'loading')
    body = (
      <View className="pt-4">
        <Skeleton variant={tab === 'letters' ? 'feed' : 'list'} />
      </View>
    );
  else if (gate === 'error')
    body = (
      <View className="pt-4">
        <ErrorState />
      </View>
    );
  else if (gate === 'empty')
    body = (
      <View className="pt-4">
        <NoFamily />
      </View>
    );
  else if (tab === 'letters')
    body = <Letters box={box} letters={letters} clones={clones} state={lettersState} />;
  else body = <Feed posts={posts} state={feedState} />;

  return (
    <View className="h-full">
      <Screen
        header={
          <>
            <BrandHeader unread={2} />
            <TopTabs items={TABS} value={tab} />
          </>
        }
        contentClassName="pt-4">
        {body}
      </Screen>
      <TabBar active="family" />
      {sheet && <FamilySheetView sheet={sheet} />}
      {toast && <Toast message={toast} />}
    </View>
  );
}

function Letters({
  box,
  letters,
  clones,
  state,
}: {
  box: 'got' | 'sent';
  letters: Question[];
  clones: { active: number; progress: number };
  state?: Load;
}) {
  const got = letters.filter((q) => q.status === 'answered');
  const sent = letters.filter((q) => q.status === 'waiting');
  const list = box === 'got' ? got : sent;
  return (
    <View>
      <View className="gap-3 pt-4">
        <Banner
          icon="sparkleFill"
          title="부모 AI 클론 관리"
          sub={
            clones.active + clones.progress === 0
              ? '부모님께 AI 클론을 요청해 보세요'
              : `${clones.active}명 활성 · ${clones.progress}명 진행 중`
          }
        />
        <Hero
          date="엄빠 AI가 모르는 건"
          title={'엄마 아빠한테 직접 물어봐요\n답장은 가족 노하우가 돼요'}
          art={<Illust name="letter" size={108} glow />}
          cta="질문 보내기"
        />
      </View>
      <View className="-mx-4">
        <Chips
          items={[
            ['got', `받은 답장 ${state ? 0 : got.length}`],
            ['sent', `보낸 질문 ${state ? 0 : sent.length}`],
          ]}
          value={box}
        />
      </View>
      {state === 'loading' ? (
        <Skeleton variant="list" />
      ) : state === 'error' ? (
        <ErrorState />
      ) : (
        <TileGrid>
          {list.map((q) => (
            <Tile
              key={q.id}
              art={<Illust name={q.status === 'answered' ? 'letter' : 'envelope'} size={80} />}
              label={q.status === 'answered' ? 'From.' : 'To.'}
              title={`${q.to} · ${q.text}`}
              date={q.status === 'answered' ? (DATE[q.asked] ?? q.asked) : '답장 기다리는 중'}
            />
          ))}
        </TileGrid>
      )}
    </View>
  );
}

function Feed({ posts, state }: { posts: Post[]; state?: Load }) {
  let list: ReactNode;
  if (state === 'loading') list = <Skeleton variant="list" />;
  else if (state === 'error') list = <ErrorState />;
  else if (!posts.length)
    list = (
      <Text variant="sub" tone="text3" className="py-6 text-center">
        아직 올라온 소식이 없어요
      </Text>
    );
  else
    list = posts.map((p) => (
      <View key={p.id} className="overflow-hidden rounded-card bg-card">
        <View className="flex-row items-center gap-3 px-5 pt-5">
          <Avatar name={p.author} size={36} />
          <View className="min-w-0 flex-1">
            <Text weight="semibold">{p.author}</Text>
            <View className="flex-row items-center gap-1">
              <Text variant="meta" tone="text3">
                {p.ago} ·
              </Text>
              <Icon name="lock" size={12} className="text-text-3" />
              <Text variant="meta" tone="text3" numberOfLines={1} className="shrink">
                {p.mine ? audienceOf(p) : '나에게 공유'}
              </Text>
            </View>
          </View>
          {p.mine && (
            <View className="-mr-2 size-10 items-center justify-center">
              <Icon name="moreHorizontal" size={20} className="text-text-off" />
            </View>
          )}
        </View>
        {!!p.caption && <Text className="px-5 pt-3">{p.caption}</Text>}
        {p.hasImage && <View className="mx-5 mt-4 h-44 overflow-hidden rounded-inset bg-inset" />}
        <View className="h-5" />
      </View>
    ));

  return (
    <View className="gap-3 pt-4">
      <View className="grow-0 flex-row gap-4 overflow-hidden rounded-card bg-card p-5">
        {PEOPLE.map((p) => (
          <View
            key={p.id}
            className={cn('w-12 shrink-0 items-center', p.status === 'invited' && 'opacity-40')}>
            <View>
              <Avatar name={p.name} size={48} />
              {p.clone === 'active' && <Ring />}
            </View>
            <Text variant="meta" weight="medium" numberOfLines={1} className="mt-2">
              {p.name}
            </Text>
            <Text variant="tiny" tone="text3" numberOfLines={1}>
              {p.status === 'invited' ? '대기' : p.relation}
            </Text>
          </View>
        ))}
        <View className="w-12 shrink-0 items-center">
          <View className="size-12 items-center justify-center rounded-chip bg-fill">
            <Icon name="plus" size={20} className="text-text-2" />
          </View>
          <Text variant="meta" weight="medium" tone="text2" className="mt-2">
            초대
          </Text>
        </View>
      </View>
      <Banner icon="image" title="오늘 있었던 일 공유하기" sub="고른 사람에게만 보여요" />
      {list}
    </View>
  );
}

function NoFamily() {
  return (
    <>
      <EmptyState
        art="heart"
        title="아직 연결된 가족이 없어요"
        sub={
          '가족 없이도 엄빠 AI는 공공기관 자료로 답해요.\n부모님을 초대하면 직접 물어보고 노하우를 남길 수 있어요.'
        }>
        <Cta>부모님 초대하기</Cta>
        <Cta tone="fill">형제자매 · 친구 초대하기</Cta>
      </EmptyState>
      <Text variant="meta" tone="text3" className="px-1 pt-3 text-center">
        초대받은 사람에게는 내가 고른 것만 보여요
      </Text>
    </>
  );
}

function FamilySheetView({ sheet }: { sheet: FamilySheet }) {
  if (sheet.kind === 'invite')
    return <InviteSheet who={sheet.who} link={sheet.link} error={sheet.error} />;
  if (sheet.kind === 'answer') {
    const cur = sheet.q;
    return (
      <Sheet>
        <Text variant="meta" tone="text3">
          From. {cur.to} · {DATE[cur.asked] ?? cur.asked}
        </Text>
        <Text variant="head" className="mt-2">
          {cur.text}
        </Text>
        <View className="mt-4 rounded-inset bg-inset p-4">
          <Text>{cur.answer}</Text>
          <Text variant="meta" tone="text3" className="mt-2">
            {cur.to}가 직접 쓴 답장 · AI 아님
          </Text>
        </View>
        <View className="mt-5">
          <Cta tone="fill">{cur.addedToFamily ? '가족 노하우에 저장돼 있어요' : '닫기'}</Cta>
        </View>
      </Sheet>
    );
  }
  const post = sheet.post;
  if (sheet.kind === 'delete')
    return (
      <Sheet>
        <Text variant="head">이 글을 지울까요?</Text>
        <Text variant="sub" tone="text2" className="mt-1.5">
          사진도 함께 지워지고, 보던 사람에게도 바로 안 보여요.
        </Text>
        <View className="mt-6 flex-row gap-2">
          <View className="flex-1">
            <Cta tone="fill">취소</Cta>
          </View>
          <View className="flex-1">
            <Cta tone="danger">지우기</Cta>
          </View>
        </View>
      </Sheet>
    );
  if (sheet.kind === 'audience') {
    const to = sheet.to;
    return (
      <Sheet>
        <Text variant="head">누구에게 보여줄까요?</Text>
        <Text variant="sub" tone="text2" className="mt-1">
          빼면 그 사람에게는 바로 안 보여요.
        </Text>
        <View className="mt-5 flex-row flex-wrap gap-4">
          {CONNECTED.map((p) => {
            const on = to.includes(p.memberId);
            return (
              <View key={p.id} className={cn('items-center gap-1.5', !on && 'opacity-35')}>
                <View>
                  <Avatar name={p.name} size={44} />
                  {on && <Ring />}
                </View>
                <Text variant="meta" weight="medium">
                  {p.name}
                </Text>
                <Text variant="tiny" tone="text3" className="-mt-1">
                  {p.relation}
                </Text>
              </View>
            );
          })}
        </View>
        <Cta className="mt-6" disabled={!to.length}>
          저장
        </Cta>
      </Sheet>
    );
  }
  return (
    <Sheet>
      <Text variant="meta" tone="text3">
        {post.ago} · {audienceOf(post)}
      </Text>
      <Text variant="head" numberOfLines={2} className="mt-1">
        {post.caption}
      </Text>
      <View className="mt-5 gap-2">
        <Cta tone="fill" icon="lock">
          보여줄 사람 바꾸기
        </Cta>
        <Cta tone="danger" icon="trash">
          글 지우기
        </Cta>
      </View>
    </Sheet>
  );
}
