import type { IconName } from './icons';
import { font, Text, useType, View } from '../rn';
import { Icon } from './icon';

function cleanMarkdown(text: string): string {
  return text
    .replace(/^\s{0,3}#{1,6}\s+/gm, '')
    .replace(/^\s*[-*•]\s+/gm, '· ')
    .replace(/`([^`]*)`/g, '$1');
}

function splitBold(text: string) {
  const parts: { text: string; bold: boolean }[] = [];
  text.split(/(\*\*[^*]+\*\*)/g).forEach((chunk) => {
    if (!chunk) return;
    if (/^\*\*[^*]+\*\*$/.test(chunk)) parts.push({ text: chunk.slice(2, -2), bold: true });
    else parts.push({ text: chunk.replace(/\*\*/g, ''), bold: false });
  });
  return parts;
}

export function RichText({ children }: { children: string }) {
  const parts = splitBold(cleanMarkdown(children));
  return (
    <Text>
      {parts.map((p, i) =>
        p.bold ? (
          <Text key={i} weight="bold">
            {p.text}
          </Text>
        ) : (
          p.text
        ),
      )}
    </Text>
  );
}

export type TabName = 'index' | 'parents' | 'knowhow' | 'family' | 'my';

const TABS: readonly (readonly [TabName, string, IconName, IconName])[] = [
  ['index', '생활', 'home', 'homeFill'],
  ['parents', '엄빠', 'bubble', 'bubbleFill'],
  ['knowhow', '노하우', 'book', 'bookFill'],
  ['family', '가족', 'persons', 'personsFill'],
  ['my', '마이', 'person', 'personFill'],
];

export function TabBar({ active }: { active: TabName }) {
  const type = useType();
  return (
    <View className="flex-row border-t border-hairline bg-card" style={{ height: 64, paddingBottom: 6 }}>
      {TABS.map(([name, label, line, fill]) => {
        const on = name === active;
        return (
          <View key={name} className="flex-1 items-center justify-center gap-0.5">
            <Icon name={on ? fill : line} size={26} className={on ? 'text-text-1' : 'text-text-off'} />
            <Text
              variant="tiny"
              tone={on ? 'text1' : 'textOff'}
              style={{ ...type('tiny'), ...font('medium') }}>
              {label}
            </Text>
          </View>
        );
      })}
    </View>
  );
}
