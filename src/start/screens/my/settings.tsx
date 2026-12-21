import { permInfo, terms, type PermKey } from '../../data';
import { cn, Text, ThemeScope, View } from '../../rn';
import type { FontScale } from '../../tokens';
import {
  AppBar,
  BrandMark,
  Chips,
  Cta,
  Field,
  Icon,
  LinkRow,
  ListCard,
  Screen,
  SectionTitle,
  SOCIAL_LABEL,
  Sheet,
  Toggle,
} from '../../ui';

const THEMES = [
  ['system', '기기 설정'],
  ['light', '밝게'],
  ['dark', '어둡게'],
] as const;
const FONT_SCALES = [
  ['md', '보통'],
  ['lg', '크게'],
  ['xl', '아주 크게'],
] as const;
const CONSENTS = [
  ['family', '가족 연결', '고른 것만 공유', true],
  ['calendar', '외부 일정 연동', '일정 제목 · 시간만 읽어요', true],
  ['voice', '음성 대화', '변환 후 음성은 바로 지워요', true],
  ['clone', '부모 AI 클론', '부모님 말투·노하우를 AI 답변에 써요', false],
  ['share', '노하우 공개 게시', '내 팁을 다른 사람에게 공개', true],
] as const;
const ACCOUNT = [
  ['terms', '약관 · 개인정보처리방침'],
  ['logout', '로그아웃'],
  ['leave', '회원 탈퇴'],
] as const;
const PERMS: Record<PermKey, 'ask' | 'granted' | 'denied'> = {
  mic: 'ask',
  calendar: 'granted',
  push: 'ask',
};

type Theme = 'system' | 'light' | 'dark';

export type SettingsProps = {
  from?: 'top' | 'display';
  theme?: Theme;
  fontScale?: FontScale;
  sheet?: 'logout' | 'leave' | 'terms';
  leaveText?: string;
};

function Consents() {
  return (
    <>
      <SectionTitle>동의 관리</SectionTitle>
      <ListCard>
        {CONSENTS.map(([k, t, d, on], i) => (
          <View
            key={k}
            className={cn(
              'flex-row items-center gap-3 px-5 py-4',
              i > 0 && 'border-t border-divider',
            )}>
            <View className="flex-1">
              <Text weight="medium">{t}</Text>
              <Text variant="sub" tone="text3">
                {d}
              </Text>
            </View>
            <Toggle on={on} />
          </View>
        ))}
        <LinkRow title="음성 데이터" sub="음성 대화 · 부모님 목소리" divider />
        <LinkRow title="부모 AI 클론 · 음성" divider />
      </ListCard>

      <SectionTitle>휴대폰 권한</SectionTitle>
      <ListCard>
        {(Object.keys(permInfo) as PermKey[]).map((k, i) => (
          <View
            key={k}
            className={cn(
              'flex-row items-center gap-3 px-5 py-4',
              i > 0 && 'border-t border-divider',
            )}>
            <View className="flex-1">
              <Text weight="medium">{permInfo[k].title}</Text>
              <Text variant="sub" tone="text3">
                {permInfo[k].why}
              </Text>
            </View>
            <Text
              variant="sub"
              weight="medium"
              tone={PERMS[k] === 'granted' ? 'text2' : 'textOff'}
              className="shrink-0">
              {PERMS[k] === 'granted' ? '허용' : PERMS[k] === 'denied' ? '꺼짐' : '아직 안 물어봄'}
            </Text>
          </View>
        ))}
      </ListCard>
      <Text variant="meta" tone="text3" className="mt-2 px-1">
        기능을 처음 쓸 때 하나씩 물어봐요. 휴대폰 설정에서 언제든 바꿀 수 있어요.
      </Text>
    </>
  );
}

function Display({ theme, fontScale }: { theme: Theme; fontScale: FontScale }) {
  return (
    <>
      <SectionTitle>화면</SectionTitle>
      <View className="rounded-card bg-card pb-1">
        <View className="flex-row items-center gap-1.5 px-5 pt-4">
          <Icon name={theme === 'dark' ? 'moon' : 'sun'} size={18} className="text-text-3" />
          <Text weight="medium">테마</Text>
        </View>
        <Chips items={THEMES} value={theme} />
        <View className="border-t border-divider">
          <Text weight="medium" className="px-5 pt-4">
            글자 크기
          </Text>
          <Chips items={FONT_SCALES} value={fontScale} />
          <Text variant="sub" tone="text2" className="-mt-2 px-5 pb-4">
            미리보기 · 오늘 15시부터 비가 와요
          </Text>
        </View>
      </View>

      <SectionTitle>도움말</SectionTitle>
      <ListCard>
        <LinkRow title="앱 사용법 다시 보기" />
        <LinkRow title="고객 지원 · 문의" divider />
        <LinkRow title="개인정보처리방침" divider />
        <LinkRow title="이용약관" divider />
      </ListCard>

      <SectionTitle>계정</SectionTitle>
      <ListCard>
        <View className="flex-row items-center gap-3 px-5 py-4">
          <Text weight="medium" className="flex-1">
            로그인 계정
          </Text>
          <BrandMark provider="kakao" size={16} className="text-text-3" />
          <Text variant="sub" tone="text3">
            {`${SOCIAL_LABEL.kakao}로 로그인`}
          </Text>
          <Icon name="chevronRight" size={20} className="text-text-off" />
        </View>
        {ACCOUNT.map(([k, t]) => (
          <LinkRow key={k} title={t} divider danger={k === 'leave'} />
        ))}
      </ListCard>
    </>
  );
}

function LogoutSheet() {
  return (
    <Sheet>
      <Text variant="head">로그아웃할까요?</Text>
      <Text variant="sub" tone="text2" className="mt-1.5">
        기록과 가족 연결은 그대로 있어요. 같은 계정으로 다시 로그인하면 이어서 쓸 수 있어요.
      </Text>
      <View className="mt-6 flex-row gap-2">
        <Cta tone="fill" className="flex-1">
          취소
        </Cta>
        <Cta className="flex-1">로그아웃</Cta>
      </View>
    </Sheet>
  );
}

function LeaveSheet({ text }: { text: string }) {
  return (
    <Sheet>
      <Text variant="head">정말 탈퇴할까요?</Text>
      <View className="mt-3 gap-1.5">
        <Text variant="sub" tone="text2">
          · 할 일 기록, 생활 패턴, 대화가 30일 안에 모두 지워져요
        </Text>
        <Text variant="sub" tone="text2">
          · 가족 연결이 끊기고, 부모 AI 클론 데이터도 함께 지워져요
        </Text>
        <Text variant="sub" tone="text2">
          · 가족 노하우는 작성한 부모님 계정에 남아요
        </Text>
      </View>
      <View className="mt-4">
        <Field label="계속하려면 '탈퇴'라고 직접 입력해 주세요" value={text} placeholder="탈퇴" />
      </View>
      <View className="mt-6 flex-row gap-2">
        <Cta tone="fill" className="flex-1">
          더 써볼래요
        </Cta>
        <Cta tone="danger" className="flex-1" disabled={text.trim() !== '탈퇴'}>
          탈퇴하기
        </Cta>
      </View>
    </Sheet>
  );
}

function TermsSheet() {
  return (
    <Sheet>
      <Text variant="head">약관 · 개인정보처리방침</Text>
      <View className="mt-4 gap-4 overflow-hidden" style={{ maxHeight: 422 }}>
        {terms.map((t) => (
          <View key={t.id}>
            <Text weight="medium">
              {t.label}{' '}
              <Text variant="meta" weight="medium" tone="text3">
                {t.required ? '필수' : '선택'}
              </Text>
            </Text>
            <Text variant="sub" tone="text2" className="mt-1">
              {t.body}
            </Text>
            {'doc' in t && (
              <View className="mt-1.5 self-start">
                <Text variant="sub" weight="medium" tone="accent">
                  전문 보기
                </Text>
              </View>
            )}
          </View>
        ))}
      </View>
      <Cta tone="fill" className="mt-6">
        닫기
      </Cta>
    </Sheet>
  );
}

export function SettingsScreen({
  from = 'top',
  theme = 'system',
  fontScale = 'md',
  sheet,
  leaveText = '',
}: SettingsProps) {
  return (
    <ThemeScope dark={theme === 'dark'} fontScale={fontScale} className="relative h-full">
      <Screen header={<AppBar title="설정" />} contentClassName="pt-1">
        {from === 'top' && <Consents />}
        <Display theme={theme} fontScale={fontScale} />
      </Screen>
      {sheet === 'logout' && <LogoutSheet />}
      {sheet === 'leave' && <LeaveSheet text={leaveText} />}
      {sheet === 'terms' && <TermsSheet />}
    </ThemeScope>
  );
}
