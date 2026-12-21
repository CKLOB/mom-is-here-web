import { Children, type ReactNode } from 'react';

import { cn, Text, TextOrNode, useType, View } from '../rn';
import { Cta } from './controls';
import { Icon, type IconName } from './icon';
import { Illust, type IllustName } from './illust';

export function Banner({ icon, title, sub }: { icon: IconName; title: string; sub: string }) {
  return (
    <View className="flex-row items-center gap-4 rounded-card bg-card px-5 py-4">
      <Icon name={icon} size={24} />
      <View className="min-w-0 flex-1">
        <Text weight="medium" numberOfLines={1}>
          {title}
        </Text>
        <Text variant="meta" weight="medium" tone="accent" numberOfLines={1} className="mt-0.5">
          {sub}
        </Text>
      </View>
      <Icon name="chevronRight" size={20} className="text-text-off" />
    </View>
  );
}

export function Hero({
  date,
  title,
  art,
  cta,
  children,
}: {
  date: string;
  title: string;
  art: ReactNode;
  cta: string;
  children?: ReactNode;
}) {
  return (
    <View className="rounded-card bg-card px-5 pb-5 pt-6">
      <Text variant="meta" tone="text3">
        {date}
      </Text>
      <Text variant="title" className="mt-2">
        {title}
      </Text>
      <View className="items-center pb-2 pt-6">{art}</View>
      {children}
      <Cta className="mt-4">{cta}</Cta>
    </View>
  );
}

export function Tile({
  art,
  label,
  title,
  date,
  more,
  moreIcon = 'moreHorizontal',
  badge,
  dim,
}: {
  art: ReactNode;
  label?: string;
  title: string;
  date?: string;
  more?: boolean;
  moreIcon?: IconName;
  badge?: ReactNode;
  dim?: boolean;
}) {
  const type = useType();
  return (
    <View className={cn('rounded-tile bg-card', dim && 'opacity-50')}>
      <View className="px-4 pb-4 pt-5">
        <View className="h-24 items-center justify-center">{art}</View>
        {!!label && (
          <Text variant="meta" tone="text3" className="mt-3">
            {label}
          </Text>
        )}
        <Text
          variant="sub"
          weight="medium"
          numberOfLines={2}
          className="mt-0.5"
          style={{ minHeight: parseFloat(type('sub').lineHeight) * 2 }}>
          {title}
        </Text>
        {!!date && (
          <Text variant="meta" tone="text3" className="mt-3">
            {date}
          </Text>
        )}
      </View>
      {more && (
        <View className="absolute right-1 top-1 size-11 items-center justify-center rounded-chip">
          <Icon name={moreIcon} size={20} className="text-text-3" />
        </View>
      )}
      {!!badge && <View className="absolute left-3 top-3">{badge}</View>}
    </View>
  );
}

export function TileGrid({ children }: { children: ReactNode }) {
  return (
    <View className="flex-row flex-wrap justify-between gap-y-2.5">
      {Children.toArray(children).map((child, i) => (
        <View key={i} className="w-[48.5%]">
          {child}
        </View>
      ))}
    </View>
  );
}

export function ListCard({ children, className }: { children: ReactNode; className?: string }) {
  return <View className={cn('overflow-hidden rounded-card bg-card', className)}>{children}</View>;
}

export function Row({
  left,
  title,
  sub,
  right,
  divider,
}: {
  left?: ReactNode;
  title: ReactNode;
  sub?: ReactNode;
  right?: ReactNode;
  divider?: boolean;
}) {
  return (
    <View
      className={cn(
        'flex-row items-center gap-3.5 px-5 py-4',
        divider && 'border-t border-divider',
      )}>
      {left}
      <View className="min-w-0 flex-1">
        <TextOrNode weight="medium">{title}</TextOrNode>
        {!!sub && (
          <TextOrNode variant="sub" tone="text2" className="mt-0.5">
            {sub}
          </TextOrNode>
        )}
      </View>
      {right}
    </View>
  );
}

export function SectionTitle({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <View className="flex-row items-end justify-between px-1 pb-3 pt-8">
      <Text variant="head">{children}</Text>
      {action}
    </View>
  );
}

export function StepCard({
  art,
  title,
  sub,
  children,
  className,
}: {
  art: IllustName;
  title: ReactNode;
  sub?: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <View className={cn('rounded-card bg-card px-5 pb-6 pt-4', className)}>
      <View className="items-center">
        <Illust name={art} size={96} glow />
      </View>
      <Text variant="title" className="mt-2">
        {title}
      </Text>
      {!!sub && (
        <Text variant="sub" tone="text2" className="mt-1">
          {sub}
        </Text>
      )}
      {!!children && <View className="mt-5">{children}</View>}
    </View>
  );
}

export function Note({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <View className={cn('rounded-inset bg-inset px-4 py-3', className)}>
      <TextOrNode variant="sub" tone="text2">
        {children}
      </TextOrNode>
    </View>
  );
}

export function LinkRow({
  title,
  sub,
  divider,
  danger,
}: {
  title: string;
  sub?: string;
  divider?: boolean;
  danger?: boolean;
}) {
  return (
    <View
      className={cn('flex-row items-center gap-3 px-5 py-4', divider && 'border-t border-divider')}>
      <Text weight="medium" tone={danger ? 'danger' : 'text1'} className="flex-1">
        {title}
      </Text>
      {!!sub && (
        <Text variant="sub" tone="text3">
          {sub}
        </Text>
      )}
      <Icon name="chevronRight" size={20} className="text-text-off" />
    </View>
  );
}
