import type { ReactNode } from 'react';

import { cn, Text, View } from '../../rn';
import {
  Avatar,
  Banner,
  Cta,
  EmptyState,
  ErrorState,
  Hero,
  Icon,
  Illust,
  ListCard,
  Logo,
  MiniBtn,
  Note,
  Row,
  Screen,
  SectionTitle,
  Sheet,
  Skeleton,
  Tile,
  TileGrid,
  Toggle,
} from '../../ui';
import {
  ANSWERED,
  ME,
  PENDING_RECIPES,
  POSTS,
  WAITING,
  withGa,
  type CloneStatus,
  type Letter,
} from './data';

function ParentTop({ me }: { me: string }) {
  return (
    <View className="h-14 flex-row items-center bg-page px-1">
      <View className="flex-1 flex-row items-center gap-2 pl-4">
        <Logo />
        <Text variant="sub" weight="medium" tone="text3">
          · {me}
        </Text>
      </View>
      <View className="mr-2 h-10 justify-center px-2">
        <Text variant="sub" weight="semibold" tone="text2">
          자녀 화면으로
        </Text>
      </View>
    </View>
  );
}

function CloneBanner({
  status,
  answered = 0,
  total = 6,
}: {
  status: CloneStatus;
  answered?: number;
  total?: number;
}) {
  if (status === 'INVITED')
    return (
      <Banner
        icon="sparkleFill"
        title="자녀가 내 AI 클론을 요청했어요"
        sub="내용을 확인하고 동의해 주세요"
      />
    );
  if (status === 'REVIEWING')
    return (
      <Banner
        icon="sparkleFill"
        title="AI가 정리한 내용을 확인해 주세요"
        sub="승인한 것만 AI 답변에 쓰여요"
      />
    );
  if (status === 'ACTIVE')
    return <Banner icon="sparkleFill" title="내 AI 클론이 켜져 있어요" sub="승인한 내용 확인하기" />;
  return (
    <Banner
      icon="sparkleFill"
      title={total ? `AI 인터뷰 ${answered}/${total}` : 'AI 인터뷰'}
      sub={total && answered >= total ? '정리된 내용 만들기' : '질문에 답하면 내 말투가 AI에 담겨요'}
    />
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <View className="mt-3 gap-1.5">
      {items.map((t) => (
        <Text key={t} variant="sub" tone="text2">
          · {t}
        </Text>
      ))}
    </View>
  );
}

function ManageRow({ title, sub, right }: { title: string; sub: string; right: ReactNode }) {
  return (
    <View className="flex-row items-center gap-3 border-t border-divider px-5 py-4">
      <View className="flex-1">
        <Text weight="medium">{title}</Text>
        <Text variant="sub" tone="text3">
          {sub}
        </Text>
      </View>
      {right}
    </View>
  );
}

function TwoCta({ left, right, danger }: { left: string; right: string; danger?: boolean }) {
  return (
    <View className="mt-6 flex-row gap-2">
      <View className="flex-1">
        <Cta tone="fill">{left}</Cta>
      </View>
      <View className="flex-1">
        <Cta tone={danger ? 'danger' : 'accent'}>{right}</Cta>
      </View>
    </View>
  );
}

function ConsentSheet() {
  return (
    <Sheet>
      <Text variant="head">AI 클론에 동의할까요?</Text>
      <Bullets
        items={[
          '인터뷰에 답한 내용으로 내 말투와 노하우를 AI가 정리해요',
          '정리된 내용을 내가 직접 보고 고른 것만 AI 답변에 쓰여요',
          '언제든 클론을 해제하면 답변과 프로필이 지워져요',
        ]}
      />
      <Note className="mt-4">동의해도 인터뷰는 원하는 만큼만 답하고 멈출 수 있어요.</Note>
      <TwoCta left="나중에" right="동의하기" />
    </Sheet>
  );
}

function WithdrawSheet() {
  return (
    <Sheet>
      <Text variant="head">목소리 사용 동의를 철회할까요?</Text>
      <Bullets
        items={[
          '녹음 파일과 만들어진 목소리를 바로 지워요',
          `자녀의 엄빠 AI는 기본 합성 음성으로 돌아가요`,
          `자녀에게 철회했다고 알려요. 다시 하려면 녹음부터 새로 해요`,
        ]}
      />
      <TwoCta left="취소" right="철회하고 지우기" danger />
    </Sheet>
  );
}

function LeaveSheet() {
  return (
    <Sheet>
      <Text variant="head">자녀와 연결을 끊을까요?</Text>
      <Bullets
        items={[
          '자녀에게 보내던 소식과 가족 레시피 공유가 멈춰요',
          '목소리 데이터는 연결을 끊어도 남아요. 지우려면 "목소리 사용 동의"를 철회하세요',
          '언제든 새 초대를 받아 다시 연결할 수 있어요',
        ]}
      />
      <TwoCta left="취소" right="연결 끊기" danger />
    </Sheet>
  );
}

function ParentManage({ voice }: { voice: boolean }) {
  return (
    <>
      <SectionTitle>내 정보 · 동의</SectionTitle>
      <ListCard>
        <View className="flex-row items-center gap-3 px-5 py-4">
          <View className="flex-1">
            <Text weight="medium">AI가 정리한 내 프로필</Text>
            <Text variant="sub" tone="text3">
              고치거나 지운 뒤 승인한 것만 쓰여요
            </Text>
          </View>
          <Icon name="chevronRight" size={20} className="text-text-off" />
        </View>
        <ManageRow
          title="엄빠 AI 답변에 쓰기"
          sub="끄면 바로 멈추고, 내 답장만 남아요"
          right={<Toggle on />}
        />
        <ManageRow
          title="내 목소리로 읽어주기"
          sub={
            voice
              ? `사용 중 · 자녀의 생활 안내에만 · 합성 음성 표시`
              : '선택 · 녹음 2분과 본인 확인이 필요해요'
          }
          right={<Toggle on={voice} />}
        />
        <View className="border-t border-divider px-5 py-4">
          <Text weight="medium" tone="text3">
            자녀와 연결 끊기
          </Text>
        </View>
      </ListCard>
    </>
  );
}

type News = 'loading' | 'error' | 'empty' | 'filled';
type HomeSheet = 'consent' | 'withdraw' | 'leave';

export function ParentHome({
  clone,
  answered: interviewAnswered,
  waiting = WAITING,
  news = 'filled',
  pending,
  voice = false,
  replied,
  scroll = 0,
  sheet,
}: {
  clone?: CloneStatus;
  answered?: number;
  waiting?: Letter[];
  news?: News;
  pending?: boolean;
  voice?: boolean;
  replied?: boolean;
  scroll?: number;
  sheet?: HomeSheet;
}) {
  const me = clone ? ME : '부모님';
  const answered = replied ? ANSWERED : [];
  return (
    <Screen
      header={<ParentTop me={me} />}
      contentClassName="pt-1"
      overlay={
        sheet === 'consent' ? (
          <ConsentSheet />
        ) : sheet === 'withdraw' ? (
          <WithdrawSheet />
        ) : sheet === 'leave' ? (
          <LeaveSheet />
        ) : undefined
      }>
      <View className="gap-3" style={{ marginTop: -scroll }}>
        {clone && <CloneBanner status={clone} answered={interviewAnswered} />}
        {waiting[0] ? (
          <Hero
            date={`${waiting[0].asked} · ${withGa(waiting[0].from ?? '자녀')} 물어봤어요`}
            title={waiting[0].text}
            art={<Illust name="envelope" size={120} glow />}
            cta="답장하기"
          />
        ) : (
          <EmptyState
            art="letter"
            title="답장할 질문이 없어요"
            sub={`자녀가 새로 물어보면 알림으로 알려드릴게요`}
          />
        )}
        {waiting.length > 1 && (
          <ListCard>
            {waiting.slice(1).map((q, i) => (
              <View
                key={q.id}
                className={cn(
                  'flex-row items-center gap-3 px-5 py-4',
                  i > 0 && 'border-t border-divider',
                )}>
                <View className="min-w-0 flex-1">
                  <Text variant="meta" tone="text3">
                    {q.asked}
                  </Text>
                  <Text weight="medium" numberOfLines={1}>
                    {q.text}
                  </Text>
                </View>
                <Icon name="chevronRight" size={20} className="shrink-0 text-text-off" />
              </View>
            ))}
          </ListCard>
        )}

        <Banner
          icon="bookFill"
          title="우리 집 레시피 남기기"
          sub={`자녀가 장보기 · 요리 가이드에 바로 써요`}
        />

        <SectionTitle>자녀 소식</SectionTitle>
        {news === 'loading' ? (
          <Skeleton variant="list" />
        ) : news === 'error' ? (
          <ErrorState />
        ) : news === 'filled' ? (
          POSTS.map((p) => (
            <View key={p.id} className="overflow-hidden rounded-card bg-card pb-5">
              <View className="flex-row items-center gap-3 px-5 pt-5">
                <Avatar name={p.author} size={36} />
                <View>
                  <Text weight="medium">{p.author}</Text>
                  <Text variant="meta" tone="text3">
                    {p.ago}
                  </Text>
                </View>
              </View>
              {!!p.caption && <Text className="px-5 pt-3">{p.caption}</Text>}
              {p.hasImage && <View className="mx-5 mt-4 h-44 overflow-hidden rounded-inset bg-inset" />}
            </View>
          ))
        ) : (
          <EmptyState art="heart" title="아직 공유된 소식이 없어요" />
        )}

        {pending && (
          <>
            <SectionTitle>승인을 기다리는 레시피</SectionTitle>
            <ListCard>
              {PENDING_RECIPES.map((r, i) => (
                <Row
                  key={r.id}
                  divider={i > 0}
                  title={r.title}
                  sub="승인하면 가족 레시피에 올라가요"
                  right={
                    <View className="flex-row gap-2">
                      <MiniBtn>거절</MiniBtn>
                      <MiniBtn>승인</MiniBtn>
                    </View>
                  }
                />
              ))}
            </ListCard>
          </>
        )}

        <ParentManage voice={voice} />

        {answered.length > 0 && (
          <>
            <SectionTitle>보낸 답장</SectionTitle>
            <TileGrid>
              {answered.map((q) => (
                <Tile
                  key={q.id}
                  art={<Illust name="letter" size={80} />}
                  label={`To. 자녀`}
                  title={q.text}
                  date={q.answer ? '답장 보냄' : undefined}
                />
              ))}
            </TileGrid>
          </>
        )}
      </View>
    </Screen>
  );
}
