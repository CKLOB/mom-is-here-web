import { font, tokenColor, Text, useType, View } from '../../rn';
import { AppBar, BottomCTA, Chips, Cta, Screen, TextArea } from '../../ui';

const CATEGORIES = ['요리', '세탁', '청소', '주거', '장보기'].map((c) => [c, c] as const);
const SOURCES = [
  ['direct', '직접 해봄'],
  ['family', '가족에게 배움'],
  ['article', '책 · 기사'],
] as const;

export type TipDraft = {
  cat?: string;
  title?: string;
  body?: string;
  src?: (typeof SOURCES)[number][0];
};

export function TipWriteScreen({ draft = {} }: { draft?: TipDraft }) {
  const type = useType();
  const body = type('body');
  const title = draft.title ?? '';
  const text = draft.body ?? '';
  return (
    <Screen
      header={<AppBar title="생활 팁 공유" />}
      footer={
        <BottomCTA>
          <Cta disabled={!title.trim() || !text.trim()}>검토 요청하기</Cta>
        </BottomCTA>
      }>
      <View className="gap-3">
        <View className="rounded-card bg-card pb-1">
          <Text variant="meta" tone="text3" className="px-5 pt-5">
            분류
          </Text>
          <Chips items={CATEGORIES} value={draft.cat ?? '요리'} />
        </View>
        <View className="rounded-card bg-card p-2">
          <View className="h-12 w-full justify-center px-3 py-0">
            <span
              className="t clamp-1"
              style={{
                fontSize: body.fontSize,
                letterSpacing: body.letterSpacing,
                ...font('medium'),
                color: tokenColor(title ? 'text1' : 'textOff'),
              }}>
              {title || '제목'}
            </span>
          </View>
          <TextArea
            value={text}
            placeholder="어떻게 하는지, 왜 효과가 있는지 적어주세요"
            className="min-h-[160px]"
          />
        </View>
        <View className="rounded-card bg-card pb-1">
          <Text variant="meta" tone="text3" className="px-5 pt-5">
            출처
          </Text>
          <Chips items={SOURCES} value={draft.src ?? 'direct'} />
        </View>
        <Text variant="meta" tone="text3" className="px-1">
          운영자가 확인하기 전까지 ‘확인 전 팁’으로 보여요. 위험한 방법(세제 섞기 등)은 올라가지
          않아요.
        </Text>
      </View>
    </Screen>
  );
}
