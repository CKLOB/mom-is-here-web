import { cn, Text, View } from '../../rn';
import {
  AppBar,
  Avatar,
  BottomCTA,
  Cta,
  Illust,
  Note,
  Screen,
  Skeleton,
  TextArea,
  Toast,
} from '../../ui';
import { PARENTS } from './data';

export function AskParentScreen({
  picked = 1,
  text = '',
  reason,
  pending,
  parents = PARENTS,
  sending,
  toast,
}: {
  picked?: number;
  text?: string;
  reason?: string;
  pending?: boolean;
  parents?: typeof PARENTS;
  sending?: boolean;
  toast?: string;
}) {
  const list = pending ? [] : parents;
  const target = list.find((x) => x.memberId === picked) ?? list[0];
  const to = target?.name ?? '부모님';
  return (
    <Screen
      header={<AppBar title="질문 보내기" />}
      footer={
        <BottomCTA>
          <Cta disabled={!text.trim() || !target || sending}>{`${to}에게 보내기`}</Cta>
        </BottomCTA>
      }
      overlay={toast && <Toast message={toast} />}>
      <View className="rounded-card bg-card px-5 pb-5 pt-4">
        <View className="items-center">
          <Illust name="envelope" size={92} glow />
        </View>
        <Text variant="meta" tone="text3" className="mt-2">
          To.
        </Text>
        {pending && <Skeleton variant="list" />}
        <View className="mt-2 flex-row gap-2">
          {list.map((pr) => {
            const on = target?.memberId === pr.memberId;
            return (
              <View
                key={pr.memberId}
                className={cn(
                  'h-12 flex-1 flex-row items-center justify-center gap-2 rounded-inset',
                  on ? 'bg-toast' : 'bg-fill',
                )}>
                <Avatar name={pr.name} size={24} />
                <Text weight="medium" tone={on ? 'onAccent' : 'text2'}>
                  {pr.name}
                </Text>
              </View>
            );
          })}
        </View>
        {!pending && list.length === 0 && (
          <Note className="mt-3">연결된 부모님이 없어요. 먼저 부모님을 초대해 주세요.</Note>
        )}
        {!!reason && <Note className="mt-3">{reason}</Note>}
        <TextArea
          value={text}
          placeholder="예: 무생채 할 때 무에서 물이 너무 많이 나오는데 어떻게 해?"
          className="mt-3"
        />
      </View>
    </Screen>
  );
}
