import { permInfo, type PermKey } from '../data';
import { Text, View } from '../rn';
import { Cta, IconDot, Note, Sheet } from '../ui';

const PARENT = ['부모님', '엄마', '아빠'];

export function InviteSheet({
  who,
  link,
  error,
}: {
  who: string;
  link?: string;
  error?: boolean;
}) {
  const parent = PARENT.includes(who);
  return (
    <Sheet>
      <Text variant="head" weight="bold">
        {who} 초대하기
      </Text>
      <Text variant="sub" tone="text2" className="mt-1">
        링크를 받은 사람이 수락해야 연결돼요. 7일 뒤 만료돼요.
      </Text>
      <View className="mt-5 flex-row items-center gap-2 rounded-inset bg-inset py-1.5 pl-4 pr-1.5">
        <Text weight="medium" numberOfLines={1} className="min-w-0 flex-1">
          {link || (error ? '초대 코드를 만들지 못했어요' : '초대 코드를 만드는 중…')}
        </Text>
        <View className="h-10 shrink-0 justify-center rounded-inset bg-card px-3.5">
          <Text variant="sub" weight="medium">
            복사
          </Text>
        </View>
      </View>
      <Note className="mt-3">
        <View>
          <Text variant="meta" tone="text3">
            상대에게 보이는 것
          </Text>
          <Text variant="sub" tone="text2" className="mt-1">
            {parent
              ? '이름 · 내가 보낸 질문 · 내가 공유한 소식만 보여요. 할 일과 위치는 보이지 않아요.'
              : '내가 공유한 소식만 보여요.'}
          </Text>
        </View>
      </Note>
      <View className="mt-5 gap-2">
        <Cta icon="send" disabled={!link}>
          초대 보내기
        </Cta>
        <Cta tone="fill">받는 사람 화면 미리보기</Cta>
      </View>
    </Sheet>
  );
}

const ALT: Record<PermKey, string> = {
  mic: '키보드로 할게요',
  calendar: '직접 넣을게요',
  push: '나중에 할게요',
};

export function PermissionSheet({ perm, denied }: { perm: PermKey; denied?: boolean }) {
  const info = permInfo[perm];
  return (
    <Sheet>
      <IconDot name={info.icon} size={56} />
      {denied ? (
        <>
          <Text variant="head" weight="bold" className="mt-4">
            {info.title} 권한이 꺼져 있어요
          </Text>
          <Text variant="sub" tone="text2" className="mt-1.5">
            휴대폰 설정 › 엄마왔다 › {info.title}에서 켤 수 있어요. {info.without}.
          </Text>
          <View className="mt-6 gap-2">
            <Cta>휴대폰 설정 열기</Cta>
            <Cta tone="fill">{ALT[perm]}</Cta>
          </View>
        </>
      ) : (
        <>
          <Text variant="head" weight="bold" className="mt-4">
            {info.title} 권한이 필요해요
          </Text>
          <Text variant="sub" tone="text2" className="mt-1.5">
            {`${info.why}.\n다음 화면에서 휴대폰이 한 번 더 물어봐요.`}
          </Text>
          <Note className="mt-4">{`허용하지 않아도 괜찮아요.\n${info.without}.`}</Note>
          <View className="mt-6 gap-2">
            <Cta>계속하기</Cta>
            <Cta tone="fill">{ALT[perm]}</Cta>
          </View>
        </>
      )}
    </Sheet>
  );
}
