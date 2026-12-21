import { Text, View } from '../../rn';
import {
  AppBar,
  BrandMark,
  Icon,
  ListCard,
  Screen,
  SectionTitle,
  SOCIAL_LABEL,
  StepCard,
  Toggle,
  type SocialProvider,
} from '../../ui';

function Line({ label, value }: { label: string; value: string }) {
  return (
    <View className="flex-row items-center gap-3 px-5 py-4">
      <Text weight="medium" className="w-16">
        {label}
      </Text>
      <Text tone="text2" className="min-w-0 flex-1 text-right" numberOfLines={1}>
        {value}
      </Text>
    </View>
  );
}

export function AccountScreen({
  provider = 'kakao',
  nickname,
  email,
}: {
  provider?: SocialProvider;
  nickname?: string;
  email?: string;
}) {
  return (
    <Screen header={<AppBar title="로그인 계정" />} contentClassName="pt-2">
      <ListCard>
        <View className="flex-row items-center gap-3 px-5 py-4">
          <Text weight="medium" className="flex-1">
            로그인 방식
          </Text>
          <BrandMark provider={provider} size={16} className="text-text-3" />
          <Text tone="text2">{`${SOCIAL_LABEL[provider]}로 로그인`}</Text>
        </View>
        <Line label="이름" value={nickname || '제공되지 않았어요'} />
        <Line label="이메일" value={email || '제공되지 않았어요'} />
      </ListCard>
    </Screen>
  );
}

export function VoiceDataScreen({ voice = true }: { voice?: boolean }) {
  return (
    <Screen header={<AppBar title="음성 데이터" />}>
      <StepCard
        art="bubble"
        title="목소리는 글로 바꾼 뒤 바로 지워요"
        sub="목소리 파일과 변환한 글은 서버에 저장하지 않아요. 남는 음성 기록이 없어요."
      />

      <SectionTitle>음성 대화</SectionTitle>
      <View className="flex-row items-center gap-3 rounded-card bg-card px-5 py-4">
        <View className="flex-1">
          <Text weight="medium">음성 대화 쓰기</Text>
          <Text variant="sub" tone="text3">
            끄면 음성 질문을 쓰지 않아요
          </Text>
        </View>
        <Toggle on={voice} />
      </View>

      <SectionTitle>엄빠 AI 목소리</SectionTitle>
      <ListCard>
        <View className="px-5 py-4">
          <Text weight="medium">기본 합성 음성</Text>
          <Text variant="sub" tone="text3">
            답변을 읽어 줄 때 쓰는 목소리예요. 항상 합성 음성이라고 표시돼요.
          </Text>
        </View>
        <View className="flex-row items-center gap-3 border-t border-divider px-5 py-4">
          <View className="flex-1">
            <Text weight="medium">부모님 목소리</Text>
            <Text variant="sub" tone="text3">
              부모님이 본인 확인과 별도 동의로 등록하면 그 목소리를 본뜬 합성 음성으로 들려줘요
            </Text>
          </View>
          <Icon name="chevronRight" size={20} className="text-text-off" />
        </View>
      </ListCard>
    </Screen>
  );
}
