import { terms } from '../data';
import { cn, Text, View } from '../rn';
import {
  BackHeader,
  BottomCTA,
  Check,
  Cta,
  EmptyState,
  Icon,
  Screen,
  Sheet,
  StepCard,
} from '../ui';

type TermId = (typeof terms)[number]['id'];

export const ALL_TERMS = terms.map((t) => t.id) as TermId[];
export const REQUIRED_TERMS = terms.filter((t) => t.required).map((t) => t.id) as TermId[];

export function AuthScreen({ agreed = [], open }: { agreed?: TermId[]; open?: TermId }) {
  const all = agreed.length === terms.length;
  const ok = terms.filter((t) => t.required).every((t) => agreed.includes(t.id));
  const sheetTerm = terms.find((t) => t.id === open);
  return (
    <Screen
      header={<BackHeader />}
      footer={
        <BottomCTA>
          <Cta disabled={!ok}>동의하고 시작하기</Cta>
        </BottomCTA>
      }
      overlay={
        sheetTerm && (
          <Sheet>
            <Text variant="meta" tone="text3">
              {sheetTerm.required ? '필수' : '선택'}
            </Text>
            <Text variant="head" className="mt-1">
              {sheetTerm.label}
            </Text>
            <Text tone="text2" className="mt-3">
              {sheetTerm.body}
            </Text>
            {'doc' in sheetTerm && (
              <Cta tone="fill" className="mt-4">
                전문 보기
              </Cta>
            )}
            <Cta className="mt-3">동의해요</Cta>
          </Sheet>
        )
      }>
      <StepCard
        art="list"
        title="약관에 동의해 주세요"
        sub="필수 항목에 동의하면 바로 시작할 수 있어요">
        <View className="w-full flex-row items-center gap-3.5 rounded-inset bg-inset px-4 py-3.5">
          <View
            className={cn(
              'size-6 shrink-0 items-center justify-center rounded-chip',
              all ? 'bg-accent' : 'border-2 border-control',
            )}>
            {all && <Icon name="checkThick" size={16} className="text-on-accent" />}
          </View>
          <Text weight="semibold">모두 동의하기</Text>
        </View>
        <View className="mt-2 px-1">
          {terms.map((t, i) => (
            <View
              key={t.id}
              className={cn('flex-row items-center gap-3 px-3', i > 0 && 'border-t border-divider')}>
              <Check on={agreed.includes(t.id)} />
              <View className="flex-1 flex-row items-center gap-2 py-4">
                <Text className="shrink">{t.label}</Text>
                <Text variant="sub" weight="medium" tone="text3">
                  {t.required ? '필수' : '선택'}
                </Text>
              </View>
              <View className="size-9 items-center justify-center">
                <Icon name="chevronRight" size={20} className="text-text-off" />
              </View>
            </View>
          ))}
        </View>
      </StepCard>
    </Screen>
  );
}

export function NotFoundScreen() {
  return (
    <Screen scroll={false} contentClassName="grow justify-center">
      <EmptyState
        art="list"
        title="찾는 화면이 없어요"
        sub="링크가 오래됐거나 잘못된 것 같아요. 처음 화면으로 돌아가 주세요.">
        <Cta>처음으로</Cta>
      </EmptyState>
    </Screen>
  );
}
