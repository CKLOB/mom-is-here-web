import type { ReactNode } from 'react';

import { cn, Text, View } from '../../rn';
import {
  AppBar,
  BottomCTA,
  Cta,
  EmptyState,
  Field,
  Icon,
  Illust,
  ListCard,
  MiniBtn,
  Note,
  Screen,
  SectionTitle,
  Skeleton,
  TextArea,
  type IllustName,
} from '../../ui';
import { amountLabel, RECIPES, RECOMMENDATIONS, type Recipe, type Recommendation } from './data';

const DIVIDER = 'border-t border-divider';

function SourceTag({ source }: { source: Recipe['source'] }) {
  const fam = source.type === 'family';
  const tone = fam ? 'accentInk' : 'text2';
  return (
    <View
      className={cn(
        'h-6 flex-row items-center gap-1 self-start rounded-tag px-2',
        fam ? 'border border-accent-line' : 'bg-fill',
      )}>
      <Text variant="tiny" weight="medium" tone={tone} className="opacity-60">
        {fam ? '가족' : source.type === 'common' ? '공통' : '사용자'}
      </Text>
      <Text variant="tiny" weight="medium" tone={tone} numberOfLines={1} className="shrink">
        {source.label}
      </Text>
      {!!source.checked && (
        <Text variant="tiny" weight="medium" tone={tone} className="opacity-60">
          · {source.checked} 확인
        </Text>
      )}
    </View>
  );
}

function DetailHead({
  art,
  label,
  title,
  children,
}: {
  art: IllustName;
  label: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <View className="rounded-card bg-card px-5 pb-6 pt-4">
      <View className="items-center">
        <Illust name={art} size={104} glow />
      </View>
      <Text variant="meta" tone="text3" className="mt-2">
        {label}
      </Text>
      <Text variant="title" className="mt-1">
        {title}
      </Text>
      {children}
    </View>
  );
}

export function RecipeDetailScreen({ loading, recipe = RECIPES[0] }: { loading?: boolean; recipe?: Recipe }) {
  if (loading)
    return (
      <Screen header={<AppBar title="레시피" />}>
        <Skeleton variant="list" />
      </Screen>
    );
  const r = recipe;
  const need = r.ingredients.filter((i) => !i.have);
  return (
    <Screen
      header={<AppBar title="레시피" />}
      contentClassName="pb-6"
      footer={
        <BottomCTA>
          <View className="flex-row gap-2">
            <View className="flex-1">
              <Cta tone="fill">재료 담기</Cta>
            </View>
            <View className="flex-1">
              <Cta>다 만들었어요</Cta>
            </View>
          </View>
        </BottomCTA>
      }>
      <DetailHead
        art="pot"
        label={r.minutes ? `${r.minutes}분 · ${r.serves}` : r.source.label}
        title={r.title}>
        <View className="mt-3">
          <SourceTag source={r.source} />
        </View>
        {!!r.memo && (
          <View className="mt-4 rounded-inset bg-inset px-4 py-3.5">
            <Text variant="meta" tone="text3">
              From. {r.by}
            </Text>
            <Text className="mt-1">{r.memo}</Text>
          </View>
        )}
      </DetailHead>
      <SectionTitle
        action={
          <Text variant="sub" tone="text3">
            집에 있는 것 {r.ingredients.length - need.length}/{r.ingredients.length}
          </Text>
        }>
        재료
      </SectionTitle>
      <ListCard>
        {r.ingredients.map((i, idx) => (
          <View
            key={i.name}
            className={cn('flex-row items-center gap-3 px-5 py-3.5', idx > 0 && DIVIDER)}>
            <Text className="flex-1">{i.name}</Text>
            <Text variant="sub" tone="text3">
              {i.qty}
            </Text>
            <Text
              variant="meta"
              weight="medium"
              tone={i.have ? 'textOff' : 'accent'}
              className="w-12 text-right">
              {i.have ? '있음' : '사야 함'}
            </Text>
          </View>
        ))}
      </ListCard>
      <SectionTitle>만드는 법</SectionTitle>
      <ListCard>
        {r.steps.map((s, i) => (
          <View key={i} className={cn('flex-row gap-3.5 px-5 py-4', i > 0 && DIVIDER)}>
            <View className="size-6 shrink-0 items-center justify-center rounded-chip bg-fill">
              <Text variant="meta" weight="semibold">
                {i + 1}
              </Text>
            </View>
            <Text className="min-w-0 flex-1">{s}</Text>
          </View>
        ))}
      </ListCard>
    </Screen>
  );
}

function Result({ r }: { r: Recommendation }) {
  const family = r.source === 'FAMILY';
  return (
    <View className="gap-3 rounded-card bg-card px-5 py-5">
      <View>
        <Text variant="meta" tone={family ? 'accent' : 'text3'}>
          {family ? '가족 레시피' : 'AI가 제안한 일반 요리'}
        </Text>
        <Text variant="head" className="mt-0.5">
          {r.title}
        </Text>
      </View>
      <View>
        <Text variant="meta" tone="text3">
          재료
        </Text>
        <Text variant="sub" className="mt-0.5">
          {r.ingredients.map(amountLabel).join(', ')}
        </Text>
      </View>
      {r.missingIngredients.length > 0 && (
        <View>
          <Text variant="meta" tone="accent">
            부족한 재료
          </Text>
          <Text variant="sub" className="mt-0.5">
            {r.missingIngredients.map(amountLabel).join(', ')}
          </Text>
        </View>
      )}
      <View className="gap-1.5">
        <Text variant="meta" tone="text3">
          만드는 법
        </Text>
        {r.steps.map((s, i) => (
          <Text key={i} variant="sub">
            {i + 1}. {s}
          </Text>
        ))}
      </View>
      {r.missingIngredients.length > 0 && <Cta tone="fill">부족한 재료 장보기에 담기</Cta>}
    </View>
  );
}

export function RecipeRecommendScreen({
  input = '',
  items = [],
  pending,
  result,
  error,
}: {
  input?: string;
  items?: string[];
  pending?: boolean;
  result?: 'list' | 'none';
  error?: '503' | 'other';
}) {
  const message =
    error === '503'
      ? 'AI 서비스를 지금은 쓸 수 없어요. 잠시 뒤에 다시 해 주세요.'
      : error
        ? '추천을 받지 못했어요. 다시 시도해 주세요.'
        : null;
  return (
    <Screen
      header={<AppBar title="재료로 요리 추천" />}
      footer={
        <BottomCTA>
          <Cta disabled={items.length === 0 || pending}>{pending ? '찾는 중…' : '요리 추천받기'}</Cta>
        </BottomCTA>
      }>
      <View className="gap-3">
        <View className="flex-row items-end gap-2">
          <View className="flex-1">
            <Field label="집에 있는 재료" value={input} placeholder="예: 계란, 두부, 대파" />
          </View>
          <View className="w-20">
            <Cta tone="fill" disabled={!input.trim()}>
              추가
            </Cta>
          </View>
        </View>
        {items.length > 0 && (
          <View className="flex-row flex-wrap gap-2">
            {items.map((it) => (
              <View
                key={it}
                className="h-9 flex-row items-center gap-1 rounded-chip bg-fill px-3.5">
                <Text variant="sub" weight="medium">
                  {it}
                </Text>
                <Icon name="close" size={14} className="text-text-3" />
              </View>
            ))}
          </View>
        )}
        {message && <Note>{message}</Note>}
      </View>
      {pending && (
        <View className="mt-3">
          <Skeleton variant="list" />
        </View>
      )}
      {result === 'none' && (
        <EmptyState
          art="pot"
          title="만들 만한 요리를 못 찾았어요"
          sub="재료를 더 적어 보면 찾을 수 있어요"
        />
      )}
      {result === 'list' && (
        <>
          <SectionTitle>추천 요리</SectionTitle>
          <View className="gap-3">
            {RECOMMENDATIONS.map((r, i) => (
              <Result key={`${r.source}-${r.title}-${i}`} r={r} />
            ))}
          </View>
        </>
      )}
    </Screen>
  );
}

export type RecipeDraft = {
  title?: string;
  minutes?: string;
  ings?: { name: string; qty: string }[];
  steps?: string;
  memo?: string;
};

export function RecipeWriteScreen({ draft = {} }: { draft?: RecipeDraft }) {
  const title = draft.title ?? '';
  const ings = draft.ings ?? [{ name: '', qty: '' }];
  const steps = draft.steps ?? '';
  const valid = title.trim() && ings.some((i) => i.name.trim()) && steps.trim();
  return (
    <Screen
      header={<AppBar title="레시피 적기" />}
      footer={
        <BottomCTA>
          <Cta disabled={!valid}>레시피 올리기</Cta>
        </BottomCTA>
      }
      contentClassName="gap-3">
      <View className="rounded-card bg-card p-5">
        <View className="flex-row gap-2">
          <View className="min-w-0 flex-1">
            <Field label="요리 이름" value={title} placeholder="예: 아빠 된장찌개" />
          </View>
          <View className="w-24">
            <Field label="시간 (분)" value={draft.minutes ?? '20'} />
          </View>
        </View>
      </View>
      <View className="rounded-card bg-card p-5">
        <Text variant="meta" tone="text3">
          재료
        </Text>
        <View className="mt-2 gap-2">
          {ings.map((g, i) => (
            <View key={i} className="flex-row gap-2">
              <View className="min-w-0 flex-1">
                <Field value={g.name} placeholder="두부" />
              </View>
              <View className="w-28 shrink-0">
                <Field value={g.qty} placeholder="반 모" />
              </View>
            </View>
          ))}
        </View>
        <View className="mt-3 flex-row">
          <MiniBtn icon="plus">재료 추가</MiniBtn>
        </View>
      </View>
      <View className="rounded-card bg-card p-5">
        <Text variant="meta" tone="text3" className="mb-2">
          만드는 법 · 한 줄에 한 단계
        </Text>
        <TextArea value={steps} placeholder={'멸치 육수를 먼저 내\n된장 풀고 감자 넣어 10분'} />
        <Text variant="meta" tone="text3" className="mb-2 mt-4">
          한마디 (선택)
        </Text>
        <TextArea value={draft.memo} placeholder="불은 약하게. 급하면 다 탄다" />
      </View>
      <Text variant="meta" tone="text3" className="px-1">
        가족 한 명이 확인하면 가족 레시피에 올라와요. 다른 사람에게 공개되지 않아요.
      </Text>
    </Screen>
  );
}
