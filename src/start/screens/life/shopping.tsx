import { cn, font, Text, tokenColor, useType, View } from '../../rn';
import {
  AppBar,
  Check,
  EmptyState,
  ErrorState,
  Icon,
  Illust,
  ListCard,
  SectionTitle,
  Skeleton,
  Toast,
} from '../../ui';
import { PageScreen } from './common';
import { PANTRY, SHOPPING, type ShopItem } from './data';

const DIVIDER = 'border-t border-divider';

function DetailHead({ label, title }: { label: string; title: string }) {
  return (
    <View className="rounded-card bg-card px-5 pb-6 pt-4">
      <View className="items-center">
        <Illust name="basket" size={104} glow />
      </View>
      <Text variant="meta" tone="text3" className="mt-2">
        {label}
      </Text>
      <Text variant="title" className="mt-1">
        {title}
      </Text>
    </View>
  );
}

function AddRow({ value }: { value?: string }) {
  const type = useType();
  const body = type('body');
  return (
    <View className="mt-3 flex-row items-center gap-2 rounded-card bg-card p-1.5 pl-4">
      <View className="h-11 min-w-0 flex-1 justify-center">
        <span
          className="t clamp-1"
          style={{
            fontSize: body.fontSize,
            letterSpacing: body.letterSpacing,
            ...font('medium'),
            color: tokenColor(value ? 'text1' : 'textOff'),
          }}>
          {value || '살 것 직접 추가하기'}
        </span>
      </View>
      <View className="size-11 items-center justify-center rounded-cta bg-fill">
        <Icon name="plus" size={20} className="text-text-1" />
      </View>
    </View>
  );
}

function ItemRow({ i, divider }: { i: ShopItem; divider: boolean }) {
  return (
    <View className={cn('flex-row items-center gap-3.5 py-3 pl-5 pr-3', divider && DIVIDER)}>
      <Check on={!!i.checked} disabled={i.saving} />
      <View className={cn('min-w-0 flex-1', (i.checked || i.saving) && 'opacity-40')}>
        <Text weight="medium" className={cn(i.checked && 'line-through')}>
          {i.name}{' '}
          <Text weight="normal" tone="text3">
            {i.quantity}
          </Text>
        </Text>
        {i.saving ? (
          <Text variant="meta" tone="text3">
            담는 중
          </Text>
        ) : (
          !!i.sourceName && (
            <Text variant="meta" tone="text3">
              {i.sourceName}에서 담김
            </Text>
          )
        )}
      </View>
      {!i.checked && !i.saving && (
        <View className="size-10 items-center justify-center">
          <Icon name="externalLink" size={18} className="text-text-3" />
        </View>
      )}
      <View className={cn('size-10 items-center justify-center', i.saving && 'opacity-35')}>
        <Icon name="trash" size={18} className="text-text-3" />
      </View>
    </View>
  );
}

export function ShoppingScreen({
  state,
  items = SHOPPING,
  pantry = PANTRY,
  input,
  y,
  toast,
}: {
  state?: 'loading' | 'error';
  items?: ShopItem[];
  pantry?: typeof PANTRY;
  input?: string;
  y?: number | 'end';
  toast?: string;
}) {
  const left = items.filter((i) => !i.checked).length;
  return (
    <PageScreen
      y={y}
      header={<AppBar title="장보기" />}
      overlay={toast ? <Toast message={toast} /> : undefined}>
        {state === 'loading' ? (
          <View className="pt-4">
            <Skeleton variant="list" />
          </View>
        ) : state === 'error' ? (
          <View className="pt-4">
            <ErrorState />
          </View>
        ) : (
          <>
            {items.length === 0 && (
              <EmptyState
                art="basket"
                title="살 게 없어요"
                sub={'레시피에서 재료를 담거나\n직접 추가하면 여기에 모여요'}
              />
            )}
            {items.length > 0 && (
              <DetailHead
                label="결제는 앱 밖에서 해요"
                title={left ? `${left}개 남았어요` : '다 샀어요'}
              />
            )}
            <AddRow value={input} />
            {pantry.length > 0 && (
              <>
                <SectionTitle>집에 있는지 알려줘</SectionTitle>
                <ListCard>
                  {pantry.map((p, i) => (
                    <View
                      key={p.name}
                      className={cn('flex-row items-center gap-2 px-5 py-3.5', i > 0 && DIVIDER)}>
                      <View className="min-w-0 flex-1">
                        <Text weight="medium">{p.name}</Text>
                        <Text variant="meta" tone="text3">
                          {p.reason}
                        </Text>
                      </View>
                      {['있어', '사야 해'].map((l) => (
                        <View
                          key={l}
                          className="h-8 items-center justify-center rounded-chip border border-hairline px-3">
                          <Text variant="sub" weight="medium" tone="text2">
                            {l}
                          </Text>
                        </View>
                      ))}
                    </View>
                  ))}
                </ListCard>
              </>
            )}
            {(
              [
                ['RECIPE', '레시피에서 담은 것'],
                ['MANUAL', '직접 추가한 것'],
              ] as const
            ).map(([g, title]) => {
              const group = items.filter((i) => i.source === g);
              if (!group.length) return null;
              return (
                <View key={g}>
                  <SectionTitle
                    action={
                      <Text variant="sub" tone="text3">
                        {group.filter((i) => !i.checked).length}개
                      </Text>
                    }>
                    {title}
                  </SectionTitle>
                  <ListCard>
                    {group.map((i, idx) => (
                      <ItemRow key={i.id} i={i} divider={idx > 0} />
                    ))}
                  </ListCard>
                </View>
              );
            })}
          </>
        )}
    </PageScreen>
  );
}
