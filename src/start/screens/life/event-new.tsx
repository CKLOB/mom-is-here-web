import { cn, Text, View } from '../../rn';
import { AppBar, BottomCTA, Cta, Field, Note, Pill, Sheet } from '../../ui';
import { BASE_DATE, PageScreen, WEEK } from './common';

const HOURS = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, '0'));
const MINUTES = ['00', '10', '20', '30', '40', '50'];

const DAYS = Array.from({ length: 14 }, (_, i) => {
  const d = new Date(BASE_DATE);
  d.setDate(d.getDate() + i);
  return d;
});

function TimeSheet({ value }: { value: string }) {
  const [h, m] = value.split(':');
  return (
    <Sheet>
      <Text variant="head">시간</Text>
      <Text variant="meta" tone="text3" className="mt-4">
        시
      </Text>
      <View className="mt-2 flex-row flex-wrap gap-2">
        {HOURS.map((x) => (
          <Pill key={x} on={h === x}>
            {x}
          </Pill>
        ))}
      </View>
      <Text variant="meta" tone="text3" className="mt-5">
        분
      </Text>
      <View className="mt-2 flex-row flex-wrap gap-2">
        {MINUTES.map((x) => (
          <Pill key={x} on={m === x}>
            {x}
          </Pill>
        ))}
      </View>
      <Cta className="mt-6">저장</Cta>
    </Sheet>
  );
}

export function EventNewScreen({
  title = '',
  place = '',
  pick = 0,
  time = '19:00',
  linked = true,
  sheet,
}: {
  title?: string;
  place?: string;
  pick?: number;
  time?: string;
  linked?: boolean;
  sheet?: boolean;
}) {
  return (
    <PageScreen
      header={<AppBar title="일정 넣기" />}
      footer={
        <BottomCTA>
          <Cta disabled={!title.trim() || !linked}>일정 넣기</Cta>
        </BottomCTA>
      }
      overlay={sheet ? <TimeSheet value={time} /> : undefined}>
      <View className="gap-3">
        {!linked && <Note>캘린더 연동을 켜야 일정을 넣을 수 있어요. 마이에서 켜 주세요.</Note>}
        <View className="rounded-card bg-card p-5">
          <Field label="일정" value={title} placeholder="예: 친구 생일 저녁" />
          <Text variant="meta" tone="text3" className="mt-5">
            날짜
          </Text>
          <View className="-mx-1 mt-2 overflow-hidden">
            <View className="flex-row gap-1.5 px-1">
              {DAYS.map((dt, i) => {
                const on = pick === i;
                return (
                  <View
                    key={i}
                    className={cn(
                      'h-14 w-12 shrink-0 items-center justify-center rounded-inset',
                      on ? 'bg-toast' : 'bg-fill',
                    )}>
                    <Text variant="tiny" weight="medium" tone={on ? 'onAccent' : 'text3'}>
                      {WEEK[dt.getDay()]}
                    </Text>
                    <Text weight="semibold" tone={on ? 'onAccent' : 'text2'}>
                      {dt.getDate()}
                    </Text>
                  </View>
                );
              })}
            </View>
          </View>
          <View className="mt-5 flex-row gap-2">
            <View className="flex-1">
              <Text variant="meta" tone="text3" className="mb-2">
                시간
              </Text>
              <View className="h-[52px] justify-center rounded-inset bg-inset px-4">
                <Text weight="medium">{time}</Text>
              </View>
            </View>
            <View className="flex-1">
              <Field label="장소 (선택)" value={place} placeholder="홍대입구역" />
            </View>
          </View>
        </View>
      </View>
    </PageScreen>
  );
}
