import { cn, Text, View } from '../../rn';
import { AppBar, Avatar, BottomCTA, Cta, Icon, Screen, TextArea, Toast } from '../../ui';
import { CONNECTED } from './data';
import { Ring } from './tab';

export function PostWriteScreen({
  text = '',
  to = CONNECTED.map((p) => p.memberId),
  connected = CONNECTED,
  photo,
  toast,
}: {
  text?: string;
  to?: number[];
  connected?: typeof CONNECTED;
  photo?: boolean;
  toast?: string;
}) {
  return (
    <Screen
      header={<AppBar title="소식 공유" />}
      footer={
        <BottomCTA>
          <Cta disabled={!text.trim() || !to.length}>{`${to.length}명에게 공유`}</Cta>
        </BottomCTA>
      }
      overlay={toast && <Toast message={toast} />}
      contentClassName="gap-3">
      {photo ? (
        <View className="h-44 w-full overflow-hidden rounded-card bg-card">
          <View className="size-full bg-inset" />
          <View className="absolute right-2 top-2 size-7 items-center justify-center rounded-chip bg-toast">
            <Icon name="close" size={14} className="text-on-accent" />
          </View>
        </View>
      ) : (
        <View className="h-44 w-full items-center justify-center gap-2 rounded-card bg-card">
          <Icon name="camera" size={28} className="text-text-3" />
          <Text variant="sub" tone="text3">
            사진 추가
          </Text>
          <Text variant="meta" tone="text3">
            1장 · 5MB 이하
          </Text>
        </View>
      )}
      <View className="rounded-card bg-card p-3">
        <TextArea value={text} placeholder="오늘 뭐 했어?" />
      </View>
      <View className="rounded-card bg-card p-5">
        <Text variant="meta" tone="text3">
          누구에게 보여줄까요?
        </Text>
        {connected.length === 0 ? (
          <Text variant="sub" tone="text2" className="mt-3">
            소식을 볼 수 있는 연결된 사람이 아직 없어요
          </Text>
        ) : (
          <View className="mt-3 flex-row flex-wrap gap-4">
            {connected.map((p) => {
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
                </View>
              );
            })}
          </View>
        )}
        <View className="mt-4 flex-row items-center gap-1.5">
          <Icon name="lock" size={14} className="text-text-3" />
          <Text variant="meta" tone="text3" className="shrink">
            고른 사람만 봐요. 나중에 바꾸거나 지울 수 있어요.
          </Text>
        </View>
      </View>
    </Screen>
  );
}
