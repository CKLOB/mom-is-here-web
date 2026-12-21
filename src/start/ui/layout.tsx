import type { ReactNode } from 'react';

import mascotImg from '../assets/images/mom-mascot.png';
import { cn, font, Img, Text, useType, View } from '../rn';
import { Icon } from './icon';

export function Screen({
  header,
  footer,
  scroll = true,
  contentClassName,
  overlay,
  children,
}: {
  header?: ReactNode;
  footer?: ReactNode;
  scroll?: boolean;
  contentClassName?: string;
  overlay?: ReactNode;
  children: ReactNode;
}) {
  const body = cn('px-4 pb-10', contentClassName);
  return (
    <View className="h-full flex-1 overflow-hidden bg-page">
      {header}
      {scroll ? (
        <View className="flex-1 overflow-hidden">
          <View className={body}>{children}</View>
        </View>
      ) : (
        <View className={cn('flex-1', body)}>{children}</View>
      )}
      {footer}
      {overlay}
    </View>
  );
}

export function Logo({ size = 'md' }: { size?: 'md' | 'lg' }) {
  const type = useType();
  const v = type(size === 'lg' ? 'title' : 'head');
  return (
    <View className="flex-row items-center gap-1.5">
      <Img src={mascotImg} className={size === 'lg' ? 'size-10' : 'size-8'} />
      <Text
        variant={size === 'lg' ? 'title' : 'head'}
        style={{ ...font('extrabold'), letterSpacing: `${v.fontSize * -0.05}px` }}>
        엄마왔다
      </Text>
    </View>
  );
}

export function BrandHeader({ unread = 0, right }: { unread?: number; right?: ReactNode }) {
  return (
    <View className="h-14 flex-row items-center justify-between px-5">
      <Logo />
      <View className="-mr-2 flex-row items-center gap-1">
        {right}
        <View className="size-11 items-center justify-center">
          <Icon name="bellFill" size={24} className="text-text-off" />
          {unread > 0 && (
            <View className="absolute right-3 top-3 size-1.5 rounded-chip bg-accent" />
          )}
        </View>
      </View>
    </View>
  );
}

export function TopTabs<T extends string>({
  items,
  value,
}: {
  items: readonly (readonly [T, string])[];
  value: T;
}) {
  return (
    <View className="flex-row gap-5 px-5">
      {items.map(([k, l]) => {
        const on = value === k;
        return (
          <View key={k} className="h-11 justify-center">
            <Text variant="head" tone={on ? 'text1' : 'textOff'}>
              {l}
            </Text>
            {on && (
              <View className="absolute inset-x-0 bottom-1 h-[2.5px] rounded-chip bg-text-1" />
            )}
          </View>
        );
      })}
    </View>
  );
}

export function AppBar({ title, right }: { title?: string; right?: ReactNode }) {
  return (
    <View className="h-14 flex-row items-center px-1">
      <View className="size-11 items-center justify-center">
        <Icon name="chevronLeft" size={24} />
      </View>
      <Text variant="head" numberOfLines={1} className="min-w-0 flex-1">
        {title}
      </Text>
      <View className="flex-row items-center pr-2">{right}</View>
    </View>
  );
}

export function BackHeader({ children }: { children?: ReactNode }) {
  return (
    <View className="h-14 flex-row items-center gap-2 px-1">
      <View className="size-11 items-center justify-center">
        <Icon name="chevronLeft" size={24} />
      </View>
      {children}
    </View>
  );
}

export function BottomCTA({ children }: { children: ReactNode }) {
  return (
    <View style={{ paddingBottom: 24 }}>
      <View className="gap-2 bg-page px-5 pt-3">{children}</View>
    </View>
  );
}
