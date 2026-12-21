import avatarImg from '../assets/images/mom-avatar.png';
import { cn, font, Img, Text, View } from '../rn';
import { Icon, type IconName } from './icon';

export function IconDot({ name, size = 40, dim }: { name: IconName; size?: number; dim?: boolean }) {
  return (
    <View
      className="shrink-0 items-center justify-center rounded-chip bg-fill"
      style={{ width: size, height: size }}>
      <Icon
        name={name}
        size={Math.round(size / 2)}
        className={dim ? 'text-text-off' : 'text-text-2'}
      />
    </View>
  );
}

export function Avatar({ name, size = 40, ai }: { name: string; size?: number; ai?: boolean }) {
  const box = { width: size, height: size };
  const base = 'shrink-0 items-center justify-center overflow-hidden rounded-chip';
  if (ai) {
    return (
      <View className={cn(base, 'bg-accent-soft')} style={box}>
        <Img src={avatarImg} style={box} />
      </View>
    );
  }
  const label = name.length > 2 ? name.slice(-2) : name;
  const fontSize = Math.max(10, size * 0.3);
  return (
    <View className={cn(base, 'bg-muted')} style={box}>
      <Text
        tone="text2"
        style={{
          ...font('semibold'),
          fontSize,
          lineHeight: `${fontSize * 1.3}px`,
          letterSpacing: `${fontSize * -0.04}px`,
        }}>
        {label}
      </Text>
    </View>
  );
}

export function Tag({
  children,
  tone = 'fill',
  size = 'sm',
}: {
  children: string;
  tone?: 'fill' | 'line';
  size?: 'sm' | 'md';
}) {
  return (
    <View
      className={cn(
        'flex-row items-center gap-1 self-start rounded-tag',
        size === 'md' ? 'h-6 px-2' : 'h-5 px-1.5',
        tone === 'fill' ? 'bg-fill' : 'border border-accent-line',
      )}>
      <Text variant="tiny" weight="medium" tone={tone === 'fill' ? 'text2' : 'accentInk'}>
        {children}
      </Text>
    </View>
  );
}
