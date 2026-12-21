import { Text, View } from '../../rn';
import { AppBar, Avatar, Chips, ListCard, Note, Screen, Toast, Toggle } from '../../ui';

const CYCLES = [
  ['daily', '매일'],
  ['every2', '이틀에 한 번'],
  ['weekly', '일주일에 한 번'],
] as const;
const SLOTS = [
  ['morning', '아침 (9~12시)'],
  ['afternoon', '오후 (14~17시)'],
  ['evening', '저녁 (18~21시)'],
] as const;

export function CheckInScreen({
  enabled = false,
  cycle = 'every2',
  slot = 'evening',
  toast,
}: {
  enabled?: boolean;
  cycle?: (typeof CYCLES)[number][0];
  slot?: (typeof SLOTS)[number][0];
  toast?: string;
}) {
  return (
    <View className="relative h-full">
      <Screen header={<AppBar title="엄마 안부 전화" />} contentClassName="gap-3">
        <ListCard>
          <View className="flex-row items-center gap-3 px-5 py-4">
            <Avatar name="엄마" ai size={36} />
            <View className="min-w-0 flex-1">
              <Text weight="medium">엄마가 먼저 전화해요</Text>
              <Text variant="sub" tone="text2">
                정한 시간대에 안부를 물어보러 전화가 와요
              </Text>
            </View>
            <Toggle on={enabled} />
          </View>
        </ListCard>

        <View
          className={
            enabled ? 'rounded-card bg-card pb-5' : 'rounded-card bg-card pb-5 opacity-50'
          }>
          <Text variant="meta" tone="text3" className="px-5 pt-5">
            얼마나 자주
          </Text>
          <Chips items={CYCLES} value={cycle} />
          <Text variant="meta" tone="text3" className="px-5 pt-2">
            언제쯤
          </Text>
          <Chips items={SLOTS} value={slot} />
          <Text variant="meta" tone="text3" className="mx-5 mt-1">
            조용한 시간과 ‘오늘 그만’으로 쉬는 동안에는 전화하지 않아요.
          </Text>
        </View>

        <Note>
          설정은 서버에 저장돼요. 전화 수신 화면은 준비 중이라 아직 실제 전화는 오지 않아요.
        </Note>
      </Screen>
      {!!toast && <Toast message={toast} bottom={40} />}
    </View>
  );
}
