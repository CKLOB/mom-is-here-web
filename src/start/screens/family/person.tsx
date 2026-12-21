import { cn, Text, View } from '../../rn';
import {
  AppBar,
  Avatar,
  Cta,
  Icon,
  IconDot,
  ListCard,
  Note,
  Screen,
  SectionTitle,
  Sheet,
  Skeleton,
  Toast,
  Toggle,
} from '../../ui';
import { InviteSheet } from '../sheets';
import { INVITE_FRIEND_LINK, INVITE_PARENT_LINK, type Person } from './data';

export function PersonLoadingScreen() {
  return (
    <Screen header={<AppBar title="연결" />}>
      <Skeleton variant="list" />
    </Screen>
  );
}

export function PersonDetailScreen({
  p,
  confirm,
  invite,
  toast,
}: {
  p: Person;
  confirm?: 'cut' | 'cancel';
  invite?: boolean;
  toast?: string;
}) {
  const parent = p.relation === '부모';
  const invited = p.status === 'invited';
  return (
    <Screen
      header={<AppBar title={p.name} />}
      overlay={
        <>
          {invite && (
            <InviteSheet
              who={parent ? '부모님' : p.relation}
              link={parent ? INVITE_PARENT_LINK : INVITE_FRIEND_LINK}
            />
          )}
          {confirm && <ConfirmSheet p={p} kind={confirm} />}
          {toast && <Toast message={toast} />}
        </>
      }>
      <View className="items-center rounded-card bg-card px-5 pb-6 pt-7">
        <View className={cn(invited && 'opacity-40')}>
          <Avatar name={p.name} size={72} />
        </View>
        <Text variant="title" className="mt-3 text-center">
          {p.name}
        </Text>
        <Text variant="sub" tone="text3" className="mt-0.5 text-center">
          {invited ? `${p.since} 초대 · 수락 기다리는 중` : `${p.relation} · 연결됨`}
        </Text>
      </View>

      {invited ? (
        <>
          <Note className="mt-3">
            상대가 링크를 열고 수락해야 연결돼요. 수락하기 전에는 아무것도 보이지 않아요. 링크는 7일
            뒤 만료돼요.
          </Note>
          <View className="mt-4 gap-2">
            <Cta>초대 링크 다시 보내기</Cta>
            <Cta tone="danger">초대 취소</Cta>
          </View>
        </>
      ) : (
        <>
          <SectionTitle>{p.name}에게 보이는 것</SectionTitle>
          <ListCard>
            <View className="flex-row items-center gap-3 px-5 py-4">
              <View className="flex-1">
                <Text weight="medium">내 소식</Text>
                <Text variant="sub" tone="text2" className="mt-0.5">
                  내가 고른 글만 보여요. 새 글마다 다시 고를 수 있어요
                </Text>
              </View>
              <Toggle on={p.perms.feed} />
            </View>
          </ListCard>
          <Text variant="meta" tone="text3" className="mt-2 px-1">
            할 일, 일정, 생활 패턴, AI와 나눈 대화는 누구에게도 자동으로 공유되지 않아요.
          </Text>
          {parent && (
            <ListCard className="mt-3">
              <View className="flex-row items-center gap-3 px-5 py-4">
                <IconDot name="sparkle" size={36} />
                <View className="flex-1">
                  <Text weight="medium">{p.name} AI 클론</Text>
                  <Text variant="sub" tone="text3">
                    {p.clone === 'active' ? '활성 · 승인된 내용만 써요' : '인터뷰 중'}
                  </Text>
                </View>
                <Icon name="chevronRight" size={20} className="text-text-off" />
              </View>
            </ListCard>
          )}
          <View className="mt-6 h-12 w-full items-center justify-center">
            <Text variant="sub" weight="medium" tone="danger">
              {p.name}와 연결 끊기
            </Text>
          </View>
        </>
      )}
    </Screen>
  );
}

function ConfirmSheet({ p, kind }: { p: Person; kind: 'cut' | 'cancel' }) {
  const parent = p.relation === '부모';
  return (
    <Sheet>
      <Text variant="head">
        {kind === 'cut' ? `${p.name}와 연결을 끊을까요?` : '초대를 취소할까요?'}
      </Text>
      <View className="mt-3 gap-1.5">
        {kind === 'cut' ? (
          <>
            <Text variant="sub" tone="text2">
              · 공유하던 소식이 바로 안 보이게 돼요
            </Text>
            <Text variant="sub" tone="text2">
              · {p.name}에게는 연결이 끊겼다고만 알려요
            </Text>
            {parent && (
              <Text variant="sub" tone="text2">
                · {p.name} AI 클론도 꺼지고, 기본 엄빠 AI로 답해요
              </Text>
            )}
            <Text variant="sub" tone="text2">
              · 이미 받은 답장과 가족 노하우는 남겨둘 수 있어요
            </Text>
          </>
        ) : (
          <Text variant="sub" tone="text2">
            · 보낸 초대 링크가 바로 만료돼요
          </Text>
        )}
      </View>
      <View className="mt-6 flex-row gap-2">
        <Cta tone="fill" className="flex-1">
          취소
        </Cta>
        <Cta tone="danger" className="flex-1">
          {kind === 'cut' ? '연결 끊기' : '초대 취소'}
        </Cta>
      </View>
    </Sheet>
  );
}
