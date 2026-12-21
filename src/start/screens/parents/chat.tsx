import type { ReactNode } from 'react';

import { cn, font, Text, tokenColor, useType, View } from '../../rn';
import {
  Avatar,
  BrandHeader,
  Cta,
  ErrorState,
  Icon,
  IconDot,
  Illust,
  MiniBtn,
  Note,
  Pill,
  RichText,
  Sheet,
  Skeleton,
  TabBar,
  TextArea,
  TopTabs,
} from '../../ui';

export const QUICK_ASKS = [
  '흰 옷이 누렇게 변했어',
  '오늘 뭐 해야 돼?',
  '이불 빨래 주기',
  '무생채 물 안 생기게',
  '열 나고 어지러워',
];

export type Persona = 'basic' | 'mom' | 'custom';

export type Source = { type: 'common' | 'family'; label: string; checked?: string };
export type Task = { title: string; dueHint?: string };

export type Msg =
  | { kind: 'me'; text: string }
  | {
      kind: 'ai';
      text: string;
      sources?: Source[];
      tasks?: Task[];
      askParent?: boolean;
      safety?: boolean;
      speaking?: string;
      feedback?: 'up' | 'down';
    }
  | { kind: 'failed'; reason: string };

export type Voice = 'idle' | 'listening' | 'transcribing' | 'noconsent';

function SourceTag({ source }: { source: Source }) {
  const fam = source.type === 'family';
  const tone = fam ? 'accentInk' : 'text2';
  return (
    <View
      className={cn(
        'h-6 flex-row items-center gap-1 self-start rounded-tag px-2',
        fam ? 'border border-accent-line' : 'bg-fill',
      )}>
      <Text variant="tiny" weight="medium" tone={tone} className="opacity-60">
        {fam ? '가족' : '공통'}
      </Text>
      <Text variant="tiny" weight="medium" tone={tone} numberOfLines={1} className="shrink">
        {source.label}
      </Text>
      {!!source.checked && (
        <Text variant="tiny" weight="medium" tone={tone} className="opacity-60">
          · {source.checked} 확인
        </Text>
      )}
    </View>
  );
}

function AiAvatar({ custom }: { custom?: string }) {
  return custom ? <Avatar name={custom} size={32} /> : <Avatar name="엄빠" ai size={32} />;
}

function ChatMessage({ m, custom }: { m: Msg; custom?: string }) {
  if (m.kind === 'failed')
    return (
      <View className="flex-row items-start gap-2.5">
        <AiAvatar custom={custom} />
        <View className="max-w-[82%] shrink rounded-card rounded-tl-tag bg-card px-4 py-3.5">
          <View className="flex-row items-center gap-1.5">
            <Icon name="flag" size={16} className="text-text-3" />
            <Text weight="medium">답을 가져오지 못했어요</Text>
          </View>
          <Text variant="sub" tone="text2" className="mt-1">
            {m.reason}
          </Text>
          <View className="mt-3 flex-row gap-2">
            <View className="h-9 justify-center rounded-inset bg-fill px-3">
              <Text variant="sub" weight="medium" tone="text2">
                다시 시도
              </Text>
            </View>
            <View className="h-9 justify-center rounded-inset px-3">
              <Text variant="sub" weight="medium" tone="text3">
                질문 지우기
              </Text>
            </View>
          </View>
        </View>
      </View>
    );

  if (m.kind === 'me')
    return (
      <View className="flex-row justify-end">
        <View className="max-w-[78%] rounded-card rounded-br-tag bg-toast px-4 py-3">
          <Text tone="onAccent">{m.text}</Text>
        </View>
      </View>
    );

  const tasks = m.tasks ?? [];
  const sources = m.sources ?? [];
  return (
    <View className="flex-row items-start gap-2.5">
      <AiAvatar custom={custom} />
      <View className="min-w-0 max-w-[82%] shrink">
        <View className="rounded-card rounded-tl-tag bg-card px-4 py-3.5">
          <RichText>{m.text}</RichText>
          {sources.length > 0 && (
            <View className="mt-3 flex-row flex-wrap gap-1.5">
              {sources.map((s) => (
                <SourceTag key={s.label} source={s} />
              ))}
            </View>
          )}
          {!!m.speaking && (
            <View className="mt-3 flex-row items-center gap-2 rounded-inset bg-inset px-3 py-2">
              <Icon name="megaphone" size={14} className="text-text-2" />
              <Text variant="meta" tone="text2" className="min-w-0 shrink">
                {m.speaking}
              </Text>
              <View className="ml-auto shrink-0 flex-row items-center gap-1">
                <Icon name="squareFill" size={12} />
                <Text variant="meta" weight="medium">
                  정지
                </Text>
              </View>
            </View>
          )}
        </View>
        {m.safety && (
          <View className="mt-2 rounded-card bg-card px-4 pb-4 pt-3.5">
            <View className="flex-row items-center gap-1.5">
              <Icon name="triangleExclamationFill" size={18} />
              <Text weight="medium">건강 · 응급은 전문가에게</Text>
            </View>
            <Text variant="meta" tone="text3" className="mt-0.5">
              야간 · 휴일 의료 상담 120 다산콜 · 129 보건복지상담
            </Text>
            <View className="mt-3 flex-row gap-2">
              <View className="h-11 flex-1 flex-row items-center justify-center gap-1.5 rounded-inset bg-accent">
                <Icon name="phoneFill" size={16} className="text-on-accent" />
                <Text variant="sub" weight="semibold" tone="onAccent">
                  119 전화
                </Text>
              </View>
              <View className="flex-1">
                <MiniBtn>병원 · 약국 찾기</MiniBtn>
              </View>
            </View>
          </View>
        )}
        <View className="mt-1.5 flex-row items-center gap-0.5 pl-1">
          {(['up', 'down'] as const).map((v) => {
            const on = m.feedback === v;
            const icon = v === 'up' ? (on ? 'likeFill' : 'like') : on ? 'dislikeFill' : 'dislike';
            return (
              <View key={v} className="size-8 items-center justify-center rounded-chip">
                <Icon name={icon} size={16} className={on ? 'text-text-1' : 'text-text-off'} />
              </View>
            );
          })}
        </View>
        {(tasks.length > 0 || m.askParent) && (
          <View className="mt-2 flex-row flex-wrap gap-1.5">
            {tasks.map((t) => (
              <View
                key={t.title}
                className="h-8 max-w-full flex-row items-center gap-1 rounded-chip border border-hairline px-3.5">
                <Icon name="plus" size={14} className="text-text-2" />
                <Text variant="sub" weight="medium" numberOfLines={1} className="shrink">
                  {t.dueHint ? `${t.title} · ${t.dueHint}` : t.title}
                </Text>
              </View>
            ))}
            {m.askParent && (
              <View className="h-8 justify-center rounded-chip bg-accent-soft px-3.5">
                <Text variant="sub" weight="medium" tone="accentInk">
                  부모님께 직접 물어보기
                </Text>
              </View>
            )}
          </View>
        )}
      </View>
    </View>
  );
}

const WAVE = [1, 0.78, 0.55, 0.4, 0.62];

function VoicePanel({ voice }: { voice: Voice }) {
  const listening = voice === 'listening';
  const off = voice === 'noconsent' || voice === 'transcribing';
  return (
    <View className="items-center rounded-card bg-card py-4">
      <View className="h-8 flex-row items-center gap-1">
        {listening ? (
          Array.from({ length: 14 }).map((_, i) => (
            <View
              key={i}
              className="h-7 w-1 rounded-chip bg-accent"
              style={{ transform: `scaleY(${WAVE[i % 5]})` }}
            />
          ))
        ) : (
          <Text variant="sub" tone="text3">
            {voice === 'noconsent'
              ? '설정에서 음성 이용에 동의해야 해요'
              : voice === 'transcribing'
                ? '글로 바꾸는 중이에요'
                : '버튼을 누르고 말해보세요'}
          </Text>
        )}
      </View>
      {listening && (
        <Text variant="sub" tone="text2" className="mt-1">
          듣고 있어요. 다 말하면 한 번 더 눌러 주세요
        </Text>
      )}
      <View className="mt-3 w-full flex-row items-center justify-between px-6">
        <View className="size-11 items-center justify-center rounded-chip bg-fill">
          <Icon name="keyboard" size={22} className="text-text-2" />
        </View>
        <View
          className={cn(
            'size-16 items-center justify-center rounded-chip',
            listening ? 'bg-toast' : 'bg-accent',
            off && 'opacity-35',
          )}>
          <Icon
            name={listening ? 'arrowUp' : 'microphone'}
            size={26}
            className="text-on-accent"
          />
        </View>
        <View className="size-11" />
      </View>
    </View>
  );
}

function InputBar({ text, canSend }: { text: string; canSend: boolean }) {
  const type = useType();
  const body = type('body');
  return (
    <View className="flex-row items-center gap-2 rounded-card bg-card p-1.5">
      <View className="size-11 shrink-0 items-center justify-center rounded-chip">
        <Icon name="microphone" size={22} className="text-text-2" />
      </View>
      <View className="h-11 min-w-0 flex-1 justify-center py-0">
        <span
          className="t clamp-1"
          style={{
            fontSize: body.fontSize,
            letterSpacing: body.letterSpacing,
            ...font('medium'),
            color: tokenColor(text ? 'text1' : 'textOff'),
          }}>
          {text || '생활 질문을 입력하세요'}
        </span>
      </View>
      <View
        className={cn(
          'size-11 shrink-0 items-center justify-center rounded-cta',
          canSend ? 'bg-accent' : 'bg-muted',
        )}>
        <Icon name="arrowUp" size={20} className={canSend ? 'text-on-accent' : 'text-text-off'} />
      </View>
    </View>
  );
}

export type ParentsProps = {
  persona?: Persona;
  momOn?: boolean;
  personas?: string[];
  picked?: number;
  chat?: Msg[];
  loading?: boolean;
  loadError?: boolean;
  typing?: boolean;
  text?: string;
  voice?: Voice;
  stickBottom?: boolean;
  overlay?: ReactNode;
};

export function ParentsScreen({
  persona = 'basic',
  momOn,
  personas,
  picked = 0,
  chat = [],
  loading,
  loadError,
  typing,
  text = '',
  voice,
  stickBottom,
  overlay,
}: ParentsProps) {
  const mine = persona === 'custom' && personas?.length ? personas[picked] : undefined;
  const canSend = !!text.trim() && !typing && (persona !== 'custom' || !!mine);
  const items = [
    ['basic', '기본 엄빠 AI'],
    ['mom', momOn ? '엄마 클론' : '부모 클론'],
    ['custom', '내 엄마'],
  ] as const;

  return (
    <View className="h-full">
      <View className="relative min-h-0 flex-1 overflow-hidden bg-page">
        <BrandHeader
          unread={1}
          right={
            <>
              <View className="size-10 items-center justify-center">
                <Icon name="phoneFill" size={24} className="text-text-off" />
              </View>
              <View className="size-10 items-center justify-center">
                <Icon name="history" size={24} className="text-text-off" />
              </View>
            </>
          }
        />
        <TopTabs items={items} value={persona} />
        {persona === 'custom' && (
          <View className="max-h-14 grow-0 flex-row items-center gap-2 overflow-hidden px-4 py-2">
            {personas?.map((p, i) => (
              <Pill key={p} on={i === picked}>
                {p}
              </Pill>
            ))}
            <Pill on={false}>{personas?.length ? '관리' : '+ AI 엄마 만들기'}</Pill>
          </View>
        )}

        <View className={cn('min-h-0 flex-1 overflow-hidden', stickBottom && 'justify-end')}>
          <View className="shrink-0 gap-5 px-4 pb-5 pt-4">
            {persona === 'mom' && !momOn && (
              <View className="flex-row items-center gap-3 rounded-card bg-card px-5 py-4">
                <Text variant="sub" tone="text2" className="flex-1">
                  켜진 부모 클론이 아직 없어서{' '}
                  <Text variant="sub" weight="semibold">
                    기본 엄빠 AI
                  </Text>
                  로 답해요.
                </Text>
                <View className="h-9 shrink-0 justify-center rounded-chip bg-fill px-3.5">
                  <Text variant="sub" weight="semibold">
                    설정
                  </Text>
                </View>
              </View>
            )}
            {persona === 'mom' && momOn && (
              <View className="rounded-card bg-card px-5 py-4">
                <Text variant="sub" tone="text2">
                  엄마가 직접 검토하고 승인한 말투와 노하우로 답하는{' '}
                  <Text variant="sub" weight="semibold">
                    AI
                  </Text>
                  예요. 엄마가 실제로 한 말은 아니에요.
                </Text>
              </View>
            )}
            {loading && <Skeleton variant="list" />}
            {loadError && (
              <Note>
                <Text variant="sub" tone="text2">
                  지난 대화를 불러오지 못했어요.{' '}
                  <Text variant="sub" weight="semibold">
                    다시 불러오기
                  </Text>
                </Text>
              </Note>
            )}
            {chat.length === 0 && !loading && !loadError && (
              <View className="items-center rounded-card bg-card p-6">
                <Illust name="bubble" size={96} glow />
                <Text variant="head" className="mt-3 text-center">
                  뭐든 편하게 물어봐
                </Text>
                <Text variant="sub" tone="text2" className="mt-1.5 text-center">
                  {
                    '요리, 세탁, 청소, 오늘 할 일까지.\n공공기관 자료와 가족 노하우로 답하고 출처를 같이 보여줘요.'
                  }
                </Text>
              </View>
            )}
            {chat.map((m, i) => (
              <ChatMessage key={i} m={m} custom={mine} />
            ))}
            {typing && (
              <View className="flex-row items-center gap-2.5">
                <AiAvatar custom={mine} />
                <View className="flex-row gap-1 rounded-card bg-card p-4">
                  {[1, 0.7, 0.45].map((s, i) => (
                    <View
                      key={i}
                      className="size-1.5 rounded-chip bg-text-off"
                      style={{ transform: `scaleY(${s})` }}
                    />
                  ))}
                </View>
              </View>
            )}
          </View>
        </View>

        <View className="shrink-0 bg-page px-4 pb-3 pt-2">
          {!voice && (
            <View className="-mx-4 mb-2.5 grow-0 flex-row gap-2 overflow-hidden px-4">
              {QUICK_ASKS.map((q) => (
                <View
                  key={q}
                  className="h-8 shrink-0 justify-center rounded-chip border border-hairline px-3.5">
                  <Text variant="sub" tone="text2">
                    {q}
                  </Text>
                </View>
              ))}
            </View>
          )}
          {voice ? <VoicePanel voice={voice} /> : <InputBar text={text} canSend={canSend} />}
        </View>
        {overlay}
      </View>
      <TabBar active="parents" />
    </View>
  );
}

export type Conversation = { title: string; day: string; preview: string };

export function HistorySheet({
  state = 'list',
  items = [],
}: {
  state?: 'list' | 'loading' | 'error' | 'empty';
  items?: Conversation[];
}) {
  return (
    <Sheet>
      <View className="flex-row items-center justify-between">
        <Text variant="head">지난 대화</Text>
        <View className="h-9 flex-row items-center gap-1 rounded-inset bg-fill px-3">
          <Icon name="plus" size={16} className="text-text-2" />
          <Text variant="sub" weight="medium" tone="text2">
            새 대화
          </Text>
        </View>
      </View>
      <View className="-mx-1 mt-4">
        {state === 'loading' ? (
          <Skeleton variant="list" />
        ) : state === 'error' ? (
          <ErrorState />
        ) : state === 'empty' ? (
          <Text variant="sub" tone="text3" className="px-1 py-6 text-center">
            아직 지난 대화가 없어요
          </Text>
        ) : (
          items.map((c) => (
            <View key={c.title} className="flex-row items-start">
              <View className="min-w-0 flex-1 flex-row items-start gap-3 rounded-inset px-1 py-3">
                <IconDot name="bubble" size={36} />
                <View className="min-w-0 flex-1">
                  <View className="flex-row justify-between gap-2">
                    <Text weight="medium" numberOfLines={1} className="shrink">
                      {c.title}
                    </Text>
                    <Text variant="meta" tone="text3" className="shrink-0">
                      {c.day}
                    </Text>
                  </View>
                  <Text variant="sub" tone="text3" numberOfLines={1}>
                    {c.preview}
                  </Text>
                </View>
              </View>
              <View className="size-11 items-center justify-center">
                <Icon name="trash" size={18} className="text-text-off" />
              </View>
            </View>
          ))
        )}
        {state === 'list' && items.length >= 5 && (
          <View className="mt-2 h-11 items-center justify-center rounded-cta bg-fill">
            <Text variant="sub" weight="semibold" tone="text2">
              더 보기
            </Text>
          </View>
        )}
        <Text variant="meta" tone="text3" className="mt-3 px-1">
          대화는 90일 동안 보관돼요. 음성은 글로 바꾼 뒤 바로 지워요.
        </Text>
      </View>
    </Sheet>
  );
}

const REASONS = [
  '사실과 달라요',
  '위험할 수 있어요',
  '말투가 불편해요',
  '출처가 이상해요',
  '질문과 상관없어요',
];

export function ReportSheet({ picked = [], note }: { picked?: string[]; note?: string }) {
  return (
    <Sheet>
      <Text variant="head">어떤 점이 아쉬웠어요?</Text>
      <Text variant="sub" tone="text2" className="mt-1">
        알려주면 같은 실수를 줄일게요. 여러 개 골라도 돼요.
      </Text>
      <View className="mt-4 flex-row flex-wrap gap-2">
        {REASONS.map((r) => (
          <Pill key={r} on={picked.includes(r)}>
            {r}
          </Pill>
        ))}
      </View>
      <TextArea value={note} placeholder="자세히 알려주기 (선택)" className="mt-4" />
      {picked.includes('위험할 수 있어요') && (
        <Text variant="sub" tone="text2" className="mt-2">
          위험한 답변은 바로 확인하고, 필요하면 비슷한 답을 막을게요.
        </Text>
      )}
      <Cta className="mt-5" disabled={!picked.length}>
        보내기
      </Cta>
    </Sheet>
  );
}

export function VoiceConsentSheet() {
  return (
    <Sheet>
      <IconDot name="microphone" size={56} />
      <Text variant="head" className="mt-4">
        음성으로 물어보려면 동의가 필요해요
      </Text>
      <Text variant="sub" tone="text2" className="mt-1.5">
        말한 내용은 글로 바꾼 뒤 음성은 바로 지워요. 동의한 뒤에 마이크 권한을 따로 물어봐요.
      </Text>
      <View className="mt-6 gap-2">
        <Cta>동의하고 켜기</Cta>
        <Cta tone="fill">키보드로 할게요</Cta>
      </View>
    </Sheet>
  );
}
