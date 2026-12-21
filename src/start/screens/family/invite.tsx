import { cn, Text, View } from '../../rn';
import {
  BottomCTA,
  Check,
  Cta,
  EmptyState,
  Icon,
  ListCard,
  Logo,
  Screen,
  SectionTitle,
  StepCard,
  Toggle,
  Illust,
  type IconName,
} from '../../ui';

const INLINE = { display: 'inline' } as const;

function Perks({ items }: { items: [IconName, string, string][] }) {
  return (
    <ListCard>
      {items.map(([ic, t, d], i) => (
        <View
          key={t}
          className={cn(
            'flex-row items-start gap-3.5 px-5 py-4',
            i > 0 && 'border-t border-divider',
          )}>
          <View className="mt-0.5">
            <Icon name={ic} size={22} className="text-text-1" />
          </View>
          <View className="min-w-0 flex-1">
            <Text weight="medium">{t}</Text>
            <Text variant="sub" tone="text2" className="mt-0.5">
              {d}
            </Text>
          </View>
        </View>
      ))}
    </ListCard>
  );
}

function AgreeRow({ ok }: { ok: boolean }) {
  return (
    <View className="flex-row items-center gap-3.5 py-1 pl-5 pr-4">
      <Check on={ok} />
      <View className="flex-1 py-2.5">
        <Text>
          <Text variant="sub" weight="medium" tone="text3" style={INLINE}>
            필수{' '}
          </Text>
          초대 수락 · 이용 범위 동의
        </Text>
      </View>
    </View>
  );
}

function LogoHeader() {
  return (
    <View className="h-14 flex-row items-center px-5">
      <Logo />
    </View>
  );
}

function Declined({ sub, retry }: { sub: string; retry: boolean }) {
  return (
    <Screen scroll={false} contentClassName="pt-16">
      <View className="px-1">
        <EmptyState art="envelope" title="초대를 거절했어요" sub={sub}>
          {retry && <Cta tone="fill">다시 볼게요</Cta>}
        </EmptyState>
      </View>
    </Screen>
  );
}

export function InviteLandingScreen({
  who = 'mom',
  ok = false,
  interview = true,
  declined,
}: {
  who?: 'mom' | 'dad';
  ok?: boolean;
  interview?: boolean;
  declined?: 'code' | 'nocode';
}) {
  const name = who === 'mom' ? '엄마' : '아빠';
  if (declined)
    return (
      <Declined
        retry={declined === 'nocode'}
        sub={
          declined === 'code'
            ? '다시 연결하려면 초대한 사람에게 새 링크를 요청해 주세요.'
            : "자녀에게는 '아직 수락하지 않음'으로만 보여요. 링크는 7일 동안 다시 열 수 있어요."
        }
      />
    );
  const perks: [IconName, string, string][] = [
    ['send', '질문에 답장하기', '자녀가 보낸 생활 질문에 글이나 말로 답해요'],
    ['image', '소식 보기', `자녀가 ${name}에게 공유한 글만 보여요`],
    ['sparkle', 'AI 인터뷰 (선택)', `${name}의 노하우와 말투를 남겨요. 승인한 것만 쓰여요`],
  ];
  return (
    <Screen
      header={<LogoHeader />}
      footer={
        <BottomCTA>
          <View className="gap-2">
            <Cta disabled={!ok}>수락하고 시작하기</Cta>
            <Cta tone="fill">거절할게요</Cta>
          </View>
        </BottomCTA>
      }>
      <View className="rounded-card bg-card px-5 pb-6 pt-4">
        <View className="items-center">
          <Illust name="heart" size={104} glow />
        </View>
        <Text variant="meta" tone="text3" className="mt-2">
          자녀가 보낸 초대 · 7일 뒤 만료
        </Text>
        <Text variant="title" className="mt-2">
          {`자녀가 ${name}를\n초대했어요`}
        </Text>
        <Text tone="text2" className="mt-2">
          {`혼자 사는 자녀가 모르는 걸 ${name}에게 직접 물어보고, 답장은 가족 노하우로 남겨요.`}
        </Text>
      </View>
      <SectionTitle>수락하면 할 수 있어요</SectionTitle>
      <Perks items={perks} />
      <Text variant="meta" tone="text3" className="mt-2 px-1">
        보이지 않는 것 · 자녀의 할 일, 일정, 위치, AI와 나눈 대화
      </Text>
      <View className="mt-6 rounded-card bg-card py-1">
        <AgreeRow ok={ok} />
        <View className="flex-row items-center gap-3.5 border-t border-divider py-3 pl-5 pr-4">
          <Text className="flex-1">
            <Text variant="sub" weight="medium" tone="text3" style={INLINE}>
              선택{' '}
            </Text>
            AI 인터뷰 참여
          </Text>
          <Toggle on={interview} />
        </View>
      </View>
    </Screen>
  );
}

const FRIEND_PERKS: [IconName, string, string][] = [
  ['image', '소식 보기', '친구가 나를 골라 공유한 글만 보여요'],
  ['send', '내 소식 공유 (선택)', '내가 고른 사람에게만, 원할 때만 올려요'],
];

export function FriendInviteScreen({
  ok = false,
  state = 'open',
}: {
  ok?: boolean;
  state?: 'open' | 'done' | 'declined-code' | 'declined-nocode';
}) {
  if (state === 'declined-code' || state === 'declined-nocode')
    return (
      <Declined
        retry={state === 'declined-nocode'}
        sub={
          state === 'declined-code'
            ? '다시 연결하려면 초대한 사람에게 새 링크를 요청해 주세요.'
            : "친구에게는 '아직 수락하지 않음'으로만 보여요. 링크는 7일 동안 다시 열 수 있어요."
        }
      />
    );
  if (state === 'done')
    return (
      <Screen
        contentClassName="pt-14"
        footer={
          <BottomCTA>
            <View className="gap-2">
              <Cta>나도 엄마왔다 시작하기</Cta>
              <Cta tone="fill">데모: 원래 화면으로</Cta>
            </View>
          </BottomCTA>
        }>
        <StepCard
          art="heart"
          title="친구와 연결됐어요"
          sub="친구가 나에게 공유한 소식이 오면 알려드려요. 내 소식은 내가 고른 사람에게만 보여요."
        />
      </Screen>
    );
  return (
    <Screen
      header={<LogoHeader />}
      footer={
        <BottomCTA>
          <View className="gap-2">
            <Cta disabled={!ok}>수락하고 연결하기</Cta>
            <Cta tone="fill">거절할게요</Cta>
          </View>
        </BottomCTA>
      }>
      <View className="rounded-card bg-card px-5 pb-6 pt-4">
        <View className="items-center">
          <Illust name="heart" size={104} glow />
        </View>
        <Text variant="meta" tone="text3" className="mt-2">
          친구가 보낸 초대 · 7일 뒤 만료
        </Text>
        <Text variant="title" className="mt-2">
          {'친구가 나를\n초대했어요'}
        </Text>
        <Text tone="text2" className="mt-2">
          혼자 사는 친구의 일상 소식을 받아보고, 나도 원하면 소식을 나눠요.
        </Text>
      </View>
      <SectionTitle>연결하면</SectionTitle>
      <Perks items={FRIEND_PERKS} />
      <Text variant="meta" tone="text3" className="mt-2 px-1">
        보이지 않는 것 · 친구의 할 일, 일정, 위치, AI와 나눈 대화, 가족 노하우
      </Text>
      <View className="mt-6 rounded-card bg-card py-1">
        <AgreeRow ok={ok} />
      </View>
      <Text variant="meta" tone="text3" className="mt-2 px-1">
        엄마왔다 계정이 없으면 카카오·Google·Apple 계정으로 바로 만들어요. 연결은 언제든 끊을 수
        있어요.
      </Text>
    </Screen>
  );
}
