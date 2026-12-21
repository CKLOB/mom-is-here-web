import type { ReactNode } from 'react';

import avatarImg from '../../assets/images/mom-avatar.png';
import { styles } from '../../data';
import { Img, Text, View } from '../../rn';
import {
  AppBar,
  Avatar,
  BottomCTA,
  Chips,
  Cta,
  EmptyState,
  ErrorState,
  Field,
  Icon,
  ListCard,
  MiniBtn,
  Note,
  Pill,
  Screen,
  Skeleton,
  TextArea,
} from '../../ui';

function EndScreen({
  header,
  footer,
  contentClassName,
  children,
}: {
  header: ReactNode;
  footer: ReactNode;
  contentClassName?: string;
  children: ReactNode;
}) {
  return (
    <View className="h-full flex-1 overflow-hidden bg-page">
      {header}
      <View className="flex-1 justify-end overflow-hidden">
        <View className={`shrink-0 px-4 pb-10 ${contentClassName ?? ''}`}>{children}</View>
      </View>
      {footer}
    </View>
  );
}

const PERSONA_LIMIT = 5;
const NAME_MAX = 20;
const TRAITS_MAX = 500;

export type Persona = {
  id: number;
  name: string;
  relationLabel: string;
  traits: string | null;
  tone: string;
  photo: boolean;
};

const TRAIT = '다정하지만 밥 챙겨 먹으라고 자주 잔소리해요';

export const PERSONAS: Persona[] = [
  { id: 1, name: '우리 엄마', relationLabel: '엄마', traits: TRAIT, tone: 'gentle', photo: true },
  { id: 2, name: '할머니', relationLabel: '할머니', traits: null, tone: 'none', photo: false },
];

export const PERSONAS_FULL: Persona[] = [
  ...PERSONAS,
  { id: 3, name: '아빠', relationLabel: '아빠', traits: null, tone: 'practical', photo: false },
  { id: 4, name: '할아버지', relationLabel: '할아버지', traits: null, tone: 'none', photo: false },
  { id: 5, name: '언니', relationLabel: '언니', traits: null, tone: 'cheerful', photo: false },
];

function PersonaAvatar({ p, size }: { p: Pick<Persona, 'name' | 'photo'>; size: number }) {
  if (!p.photo) return <Avatar name={p.name} size={size} />;
  return (
    <View
      className="shrink-0 overflow-hidden rounded-chip bg-muted"
      style={{ width: size, height: size }}>
      <Img src={avatarImg} style={{ width: size, height: size }} />
    </View>
  );
}

function Row({ p, active }: { p: Persona; active: boolean }) {
  return (
    <View className="flex-row items-center gap-3 px-5 py-4">
      <PersonaAvatar p={p} size={48} />
      <View className="min-w-0 flex-1">
        <Text weight="medium" numberOfLines={1}>
          {p.name}
        </Text>
        <Text variant="sub" tone="text3" numberOfLines={1}>
          {p.relationLabel}
          {p.traits ? ` · ${p.traits}` : ''}
        </Text>
      </View>
      {active && (
        <Text variant="meta" weight="semibold" tone="accentInk">
          대화 중
        </Text>
      )}
      <Icon name="chevronRight" size={20} className="text-text-off" />
    </View>
  );
}

export function PersonaListScreen({
  state = 'list',
  list = PERSONAS,
  activeId,
}: {
  state?: 'loading' | 'error' | 'list';
  list?: Persona[];
  activeId?: number;
}) {
  const count = list.length;
  return (
    <Screen header={<AppBar title="내 AI 엄마" />} contentClassName="gap-3">
      {state === 'loading' && <Skeleton variant="list" />}
      {state === 'error' && <ErrorState />}
      {state === 'list' && count === 0 && (
        <EmptyState
          art="bubble"
          title="아직 만든 AI 엄마가 없어요"
          sub="이름과 사진, 특징을 정하면 엄빠 탭에서 그 엄마와 이야기할 수 있어요"
        />
      )}
      {state === 'list' && count > 0 && (
        <ListCard>
          {list.map((p) => (
            <Row key={p.id} p={p} active={activeId === p.id} />
          ))}
        </ListCard>
      )}
      {state === 'list' && (
        <>
          <Cta tone={count === 0 ? 'accent' : 'fill'} disabled={count >= PERSONA_LIMIT}>
            {count >= PERSONA_LIMIT ? `${PERSONA_LIMIT}개까지 만들 수 있어요` : '새 AI 엄마 만들기'}
          </Cta>
          <Note>내가 만든 가상의 인물이에요. 실제 그 사람이 한 말이 아니라 AI가 쓴 말이에요.</Note>
        </>
      )}
    </Screen>
  );
}

const TONE_ITEMS = [
  ['none', '정하지 않음'],
  ...styles.map((s) => [s.id, s.name] as const),
] as const;
const RELATIONS = ['엄마', '아빠', '할머니', '할아버지', '언니', '오빠'];

export type PersonaEditProps = {
  persona?: Persona;
  name?: string;
  relation?: string;
  traits?: string;
  tone?: string;
  photo?: boolean;
  full?: boolean;
  from?: 'top' | 'bottom';
};

export function PersonaEditScreen({
  persona,
  name = persona?.name ?? '',
  relation = persona?.relationLabel ?? '엄마',
  traits = persona?.traits ?? '',
  tone = persona?.tone ?? 'none',
  photo = persona?.photo ?? false,
  full,
  from = 'top',
}: PersonaEditProps) {
  const editing = !!persona;
  const valid = !!name.trim() && !!relation.trim() && !full;
  const Frame = from === 'bottom' ? EndScreen : Screen;
  return (
    <Frame
      header={<AppBar title={editing ? 'AI 엄마 수정' : 'AI 엄마 만들기'} />}
      footer={
        <BottomCTA>
          <Cta disabled={!valid}>{editing ? '저장' : '만들기'}</Cta>
        </BottomCTA>
      }
      contentClassName="gap-3">
      {full && (
        <Note>
          AI 엄마는 {PERSONA_LIMIT}개까지 만들 수 있어요. 하나를 지우고 다시 만들어 주세요.
        </Note>
      )}

      <View className="items-center rounded-card bg-card px-5 pb-5 pt-6">
        <View>
          {photo ? (
            <PersonaAvatar p={{ name, photo: true }} size={104} />
          ) : (
            <View className="size-[104px] items-center justify-center rounded-chip bg-inset">
              <Avatar name={name.trim() || '엄마'} size={104} />
            </View>
          )}
          <View className="absolute bottom-0 right-0 size-9 items-center justify-center rounded-chip bg-accent">
            <Icon name="plus" size={18} className="text-on-accent" />
          </View>
        </View>
        <View className="mt-4 flex-row gap-2">
          <MiniBtn>{photo ? '사진 바꾸기' : '사진 고르기'}</MiniBtn>
          {photo && <MiniBtn>사진 지우기</MiniBtn>}
        </View>
        <Text variant="meta" tone="text3" className="mt-3 text-center">
          사진은 선택이에요. 정사각형으로 잘라서 올려요 (2MB 이하)
        </Text>
      </View>

      <View className="gap-5 rounded-card bg-card p-5">
        <Field
          label="이름"
          value={name}
          placeholder="예: 우리 엄마"
          hint={`${name.length}/${NAME_MAX}`}
        />
        <View>
          <Field label="부르는 호칭" value={relation} placeholder="예: 엄마" />
          <View className="mt-3 flex-row flex-wrap gap-2">
            {RELATIONS.map((r) => (
              <Pill key={r} size="sm" on={relation === r}>
                {r}
              </Pill>
            ))}
          </View>
        </View>
        <View>
          <Text variant="meta" tone="text3" className="mb-2">
            특징 (선택)
          </Text>
          <TextArea
            value={traits}
            placeholder={
              '말버릇, 성격, 자주 하는 말을 적어 주세요\n예: 다정하지만 밥 챙겨 먹으라고 자주 잔소리해요'
            }
          />
          <Text variant="meta" tone="text3" className="mt-2">
            {traits.length}/{TRAITS_MAX}
          </Text>
        </View>
      </View>

      <View className="rounded-card bg-card pb-5">
        <Text variant="meta" tone="text3" className="px-5 pt-5">
          말투 (선택)
        </Text>
        <Chips items={TONE_ITEMS} value={tone} />
        <Text variant="meta" tone="text3" className="mx-5">
          정하면 내 기본 말투 대신 이 말투로 답해요.
        </Text>
      </View>

      <Note>
        내가 만든 가상의 인물이에요. AI가 쓴 말이고, 실제 그 사람이 한 말이 아니에요. 사진과 특징은
        내 계정에만 보여요.
      </Note>

      {editing && (
        <View className="mt-2 h-12 w-full items-center justify-center">
          <Text variant="sub" weight="medium" tone="danger">
            이 AI 엄마 지우기
          </Text>
        </View>
      )}
    </Frame>
  );
}
