import { cn, Text, View } from '../../rn';
import {
  AppBar,
  BottomCTA,
  Check,
  Cta,
  Field,
  Icon,
  IconDot,
  ListCard,
  Note,
  Progress,
  Row,
  Screen,
  SectionTitle,
  SOCIAL_LABEL,
  SocialButton,
  StepCard,
  type IconName,
} from '../../ui';
import { PermissionSheet } from '../sheets';
import { ME, withGa } from './data';
import { WaveBars } from './wave-bars';

const READ_LINES = [
  '오늘 오후에 비 온대. 나갈 때 우산 챙겨.',
  '분리수거는 화요일이랑 금요일이야. 전날 밤에 내놔.',
  '보일러는 끄지 말고 외출 모드로 해 두고 나가.',
  '밥은 거르지 말고, 모르는 거 있으면 전화해.',
  '자전거 체인은 체인 오일만 바르고 겉은 닦아내.',
];
const VOICE_TERMS = [
  `만 19세 이상이고, 내 목소리를 직접 녹음해요`,
  `자녀 앱의 생활 안내에만 써요`,
  `들릴 때마다 '합성 음성'이라고 표시돼요`,
  `다른 사람 앱, 전화, 광고에는 쓰지 않아요`,
  `언제든 철회할 수 있고, 철회하면 바로 지워요`,
];
const STEPS: [IconName, string, string][] = [
  ['write', '따로 동의', '앱 이용 동의와 별개로 목소리 동의를 받아요'],
  ['microphone', '문장 5개 녹음', '1~2분쯤 걸려요. 녹음은 만든 뒤 지워요'],
  ['lock', '본인 확인', '가입한 계정으로 한 번 더 로그인해요'],
];

const BIRTH = /^(\d{4})-(\d{2})-(\d{2})$/;
const validBirth = (v: string) => {
  const m = BIRTH.exec(v);
  if (!m) return false;
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return (
    d.getFullYear() === Number(m[1]) &&
    d.getMonth() === Number(m[2]) - 1 &&
    d.getDate() === Number(m[3]) &&
    d.getTime() < Date.now()
  );
};

const PROVIDER = 'kakao' as const;

export function VoiceResult({ state }: { state: 'making' | 'failed' | 'done' }) {
  return (
    <Screen
      contentClassName="pt-14"
      footer={
        <BottomCTA>
          {state === 'done' ? (
            <Cta>홈으로</Cta>
          ) : state === 'failed' ? (
            <View className="flex-row gap-2">
              <View className="flex-1">
                <Cta tone="fill">다시 녹음</Cta>
              </View>
              <View className="flex-1">
                <Cta>다시 시도</Cta>
              </View>
            </View>
          ) : null}
        </BottomCTA>
      }>
      <View>
        <StepCard
          art="bubble"
          title={
            state === 'done'
              ? '목소리가 준비됐어요'
              : state === 'failed'
                ? '목소리를 만들지 못했어요'
                : '목소리를 만들고 있어요'
          }
          sub={
            state === 'done'
              ? `이제 자녀의 생활 안내를 ${ME} 목소리로 읽어줘요. 원본 녹음은 지웠어요.`
              : state === 'failed'
                ? '목소리를 만들지 못했어요'
                : '보통 1~2분 걸려요. 이 화면에서 잠시 기다려 주세요.'
          }>
          {state === 'making' && <Progress value={0.6} />}
        </StepCard>
        {state === 'done' && (
          <Text variant="meta" tone="text3" className="mt-2 px-1">
            마음이 바뀌면 홈 › 내 정보 · 동의에서 철회할 수 있어요.
          </Text>
        )}
      </View>
    </Screen>
  );
}

export function VoiceRecord({ line, rec }: { line: number; rec: 'idle' | 'on' | 'ok' }) {
  return (
    <Screen
      header={
        <View className="h-14 flex-row items-center gap-2 px-1">
          <View className="size-11 items-center justify-center">
            <Icon name="close" size={24} />
          </View>
          <View className="flex-1 flex-row items-center gap-3 pr-5">
            <Progress value={line / READ_LINES.length} className="flex-1" />
            <Text variant="sub" weight="semibold" tone="text2">
              {line + 1}/{READ_LINES.length}
            </Text>
          </View>
        </View>
      }
      footer={
        <BottomCTA>
          {rec === 'ok' ? (
            <View className="flex-row gap-2">
              <View className="w-28 shrink-0">
                <Cta tone="fill">다시</Cta>
              </View>
              <View className="flex-1">
                <Cta>{line + 1 < READ_LINES.length ? '다음 문장' : '녹음 끝내기'}</Cta>
              </View>
            </View>
          ) : (
            <Cta icon={rec === 'on' ? 'squareFill' : 'microphone'}>
              {rec === 'on' ? '다 읽었어요' : '녹음하기'}
            </Cta>
          )}
        </BottomCTA>
      }>
      <StepCard
        art="bubble"
        title="이 문장을 평소처럼 읽어 주세요"
        sub="조용한 곳에서, 휴대폰을 입에서 한 뼘 떨어뜨려 주세요">
        <Note>
          <Text weight="medium">{READ_LINES[line]}</Text>
        </Note>
        <View className="mt-4 h-8 flex-row items-center justify-center gap-1">
          {rec === 'on' ? (
            <WaveBars heights={[14, 26, 18, 30, 12, 22, 16]} />
          ) : (
            <Text variant="sub" tone="text3">
              {rec === 'ok' ? '잘 녹음됐어요' : '버튼을 누르고 읽어 주세요'}
            </Text>
          )}
        </View>
      </StepCard>
      <Text variant="meta" tone="text3" className="mt-2 px-1">
        녹음은 목소리를 만드는 데만 쓰고, 만든 뒤 바로 지워요.
      </Text>
    </Screen>
  );
}

export function VoiceFlow({
  step,
  agree = [],
  birth = '',
  mic,
  scroll = 0,
}: {
  step: 'intro' | 'consent' | 'verify';
  agree?: number[];
  birth?: string;
  mic?: 'ask' | 'denied';
  scroll?: number;
}) {
  const birthOk = validBirth(birth);
  return (
    <Screen
      header={<AppBar title="내 목소리로 읽어주기" />}
      overlay={mic ? <PermissionSheet perm="mic" denied={mic === 'denied'} /> : undefined}
      footer={
        <BottomCTA>
          {step === 'intro' && <Cta>시작하기</Cta>}
          {step === 'consent' && (
            <Cta disabled={agree.length < VOICE_TERMS.length || !birthOk}>동의하고 녹음하기</Cta>
          )}
          {step === 'verify' && (
            <SocialButton provider={PROVIDER}>{`${SOCIAL_LABEL[PROVIDER]}로 다시 로그인`}</SocialButton>
          )}
        </BottomCTA>
      }>
      <View style={{ marginTop: -scroll }}>
        {step === 'intro' && (
          <>
            <StepCard
              art="bubble"
              title={`${ME} 목소리로\n자녀에게 안내해요`}
              sub={`우산 챙기기, 분리수거 같은 생활 안내를 ${ME} 목소리로 들려줘요. 선택이에요.`}
            />
            <SectionTitle>이렇게 해요</SectionTitle>
            <ListCard>
              {STEPS.map(([ic, t, d], i) => (
                <Row
                  key={t}
                  divider={i > 0}
                  left={<IconDot name={ic} size={36} />}
                  title={t}
                  sub={d}
                />
              ))}
            </ListCard>
            <Note className="mt-3">
              {`자녀는 ${withGa(ME)} 직접 녹음하고 동의해야만 이 목소리를 쓸 수 있어요. 다른 사람이 대신 등록할 수 없어요.`}
            </Note>
          </>
        )}
        {step === 'verify' && (
          <StepCard
            art="list"
            title="본인 확인"
            sub={`${withGa(ME)} 가입한 ${SOCIAL_LABEL[PROVIDER]} 계정으로 한 번 더 로그인해 주세요`}>
            <Note>
              다른 사람이 대신 목소리를 등록하지 못하게, 등록할 때마다 확인해요. 다른 계정으로
              로그인하면 등록할 수 없어요.
            </Note>
          </StepCard>
        )}
        {step === 'consent' && (
          <>
            <StepCard
              art="heart"
              title="목소리 사용 동의"
              sub="앱 이용 동의와 따로 받는 동의예요. 모두 확인해야 녹음할 수 있어요."
            />
            <View className="mt-3 rounded-card bg-card p-5">
              <Field
                label="생년월일"
                value={birth}
                placeholder="예: 1970-05-15"
                error={birth.length === 10 && !birthOk ? '날짜를 확인해 주세요' : undefined}
                hint="만 19세 이상인지 확인하는 데만 쓰고, 저장하지 않아요"
              />
            </View>
            <ListCard className="mt-3">
              {VOICE_TERMS.map((t, i) => (
                <View
                  key={t}
                  className={cn(
                    'flex-row items-center gap-3.5 py-1 pl-5 pr-4',
                    i > 0 && 'border-t border-divider',
                  )}>
                  <Check on={agree.includes(i)} />
                  <View className="flex-1 py-3">
                    <Text>{t}</Text>
                  </View>
                </View>
              ))}
            </ListCard>
          </>
        )}
      </View>
    </Screen>
  );
}
