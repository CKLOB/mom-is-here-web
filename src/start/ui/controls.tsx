import type { ReactNode } from 'react';

import { cn, Text, View, type TextTone } from '../rn';
import { tokenColor } from '../rn';
import { BrandMark, Icon, type IconName, type SocialProvider } from './icon';

type CtaTone = 'accent' | 'fill' | 'danger';

const CTA_BG: Record<CtaTone, string> = {
  accent: 'bg-accent',
  fill: 'bg-muted',
  danger: 'bg-muted',
};
const CTA_LABEL: Record<CtaTone, TextTone> = {
  accent: 'onAccent',
  fill: 'text1',
  danger: 'danger',
};
const CTA_ICON: Record<CtaTone, string> = {
  accent: 'text-on-accent',
  fill: 'text-text-1',
  danger: 'text-danger',
};

export function Cta({
  children,
  icon,
  disabled,
  tone = 'accent',
  className,
}: {
  children: string;
  icon?: IconName;
  disabled?: boolean;
  tone?: CtaTone;
  className?: string;
}) {
  const grow = /(^|\s)flex-1(?=\s|$)/.test(className ?? '');
  return (
    <View
      className={cn(
        'h-[52px] flex-row items-center justify-center gap-1.5 rounded-cta',
        grow ? 'min-w-0' : 'w-full self-stretch',
        CTA_BG[tone],
        disabled && 'opacity-35',
        className,
      )}>
      {icon && <Icon name={icon} size={20} className={CTA_ICON[tone]} />}
      <Text weight="semibold" tone={CTA_LABEL[tone]} numberOfLines={1}>
        {children}
      </Text>
    </View>
  );
}

export function MiniBtn({
  children,
  icon,
  active,
}: {
  children: string;
  icon?: IconName;
  active?: boolean;
}) {
  return (
    <View
      className={cn(
        'h-9 flex-row items-center justify-center gap-1 rounded-inset px-3',
        active ? 'bg-accent-soft' : 'bg-fill',
      )}>
      {icon && (
        <Icon name={icon} size={16} className={active ? 'text-accent-ink' : 'text-text-2'} />
      )}
      <Text variant="sub" weight="medium" tone={active ? 'accentInk' : 'text2'}>
        {children}
      </Text>
    </View>
  );
}

export function Pill({
  on,
  children,
  size = 'sm',
  fill,
}: {
  on: boolean;
  children: string;
  size?: 'sm' | 'md';
  fill?: boolean;
}) {
  return (
    <View
      className={cn(
        'shrink-0 items-center justify-center rounded-chip',
        fill && 'w-full flex-1 px-1',
        !fill && (size === 'md' ? 'h-10 px-4' : 'h-8 px-3.5'),
        fill && (size === 'md' ? 'h-10' : 'h-8'),
        on ? 'bg-chip-on' : 'border border-hairline',
      )}>
      <Text
        variant={size === 'md' ? 'body' : 'sub'}
        weight="medium"
        tone={on ? 'onAccent' : 'text2'}>
        {children}
      </Text>
    </View>
  );
}

export function Chips<T extends string>({
  items,
  value,
}: {
  items: readonly (readonly [T, string])[];
  value: T;
}) {
  return (
    <View className="grow-0 flex-row gap-2 overflow-hidden px-5 py-4">
      {items.map(([k, l]) => (
        <Pill key={k} on={value === k}>
          {l}
        </Pill>
      ))}
    </View>
  );
}

export function Check({ on, disabled }: { on: boolean; disabled?: boolean }) {
  return (
    <View
      className={cn(
        'size-6 items-center justify-center rounded-chip',
        on ? 'bg-accent' : 'border-2 border-control',
        disabled && 'opacity-35',
      )}>
      {on && <Icon name="checkThick" size={16} className="text-on-accent" />}
    </View>
  );
}

export function Toggle({ on }: { on: boolean }) {
  return (
    <View className={cn('h-[30px] w-[50px] rounded-chip p-[3px]', on ? 'bg-accent' : 'bg-control')}>
      <View
        className="size-6 rounded-chip bg-on-accent"
        style={{
          transform: `translateX(${on ? 20 : 0}px)`,
          boxShadow: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
        }}
      />
    </View>
  );
}

export function Progress({ value, className }: { value: number; className?: string }) {
  const pct = Math.min(100, Math.max(0, value * 100));
  return (
    <View className={cn('h-1.5 overflow-hidden rounded-chip bg-fill', className)}>
      <View style={{ height: '100%', width: `${pct}%` }}>
        <View className="h-full rounded-chip bg-accent" />
      </View>
    </View>
  );
}

export function StepBar({ on }: { on: boolean }) {
  return (
    <View className="h-1 flex-1 overflow-hidden rounded-chip bg-hairline">
      <View style={{ height: '100%', transform: `scaleX(${on ? 1 : 0})`, transformOrigin: 'left' }}>
        <View className="h-full rounded-chip bg-text-1" />
      </View>
    </View>
  );
}

const SOCIAL_BG: Record<SocialProvider, string> = {
  kakao: 'bg-kakao',
  apple: 'bg-apple',
  google: 'bg-google',
};
const SOCIAL_INK = { kakao: 'onKakao', google: 'onGoogle', apple: 'onApple' } as const;
const SOCIAL_MARK: Record<SocialProvider, string | undefined> = {
  kakao: 'text-on-kakao',
  apple: 'text-on-apple',
  google: undefined,
};
export const SOCIAL_LABEL: Record<SocialProvider, string> = {
  kakao: '카카오',
  google: 'Google',
  apple: 'Apple',
};

export function SocialButton({ provider, children }: { provider: SocialProvider; children?: string }) {
  return (
    <View
      className={cn(
        'h-[52px] w-full flex-row items-center justify-center gap-2 rounded-cta',
        SOCIAL_BG[provider],
      )}>
      <BrandMark provider={provider} size={20} className={SOCIAL_MARK[provider]} />
      <Text
        weight="semibold"
        numberOfLines={1}
        style={{ color: tokenColor(SOCIAL_INK[provider]) }}>
        {children ?? `${SOCIAL_LABEL[provider]}로 시작하기`}
      </Text>
    </View>
  );
}

export function Pressable({ className, children }: { className?: string; children: ReactNode }) {
  return <View className={className}>{children}</View>;
}
