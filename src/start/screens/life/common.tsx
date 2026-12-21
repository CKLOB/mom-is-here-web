import type { ReactNode } from 'react';

import { cn, View } from '../../rn';
import { Tag } from '../../ui';

export type Basis = 'observed' | 'estimated';

export function BasisTag({ basis }: { basis: Basis }) {
  return basis === 'observed' ? <Tag>기록</Tag> : <Tag tone="line">추정 · 확인해줘</Tag>;
}

export function Scroll({
  y = 0,
  className,
  children,
}: {
  y?: number | 'end';
  className?: string;
  children: ReactNode;
}) {
  return (
    <View className={cn('flex-1 overflow-hidden', y === 'end' && 'justify-end')}>
      <View className={className} style={typeof y === 'number' ? { marginTop: -y } : undefined}>
        {children}
      </View>
    </View>
  );
}

export function PageScreen({
  header,
  footer,
  overlay,
  y,
  children,
}: {
  header: ReactNode;
  footer?: ReactNode;
  overlay?: ReactNode;
  y?: number | 'end';
  children: ReactNode;
}) {
  return (
    <View className="h-full flex-1 overflow-hidden bg-page">
      {header}
      <Scroll y={y} className="px-4 pb-10">
        {children}
      </Scroll>
      {footer}
      {overlay}
    </View>
  );
}

export const BASE_DATE = new Date(2026, 11, 4);

export const WEEK = ['일', '월', '화', '수', '목', '금', '토'];

export const todayLabel = (d = BASE_DATE) =>
  `${d.getMonth() + 1}월 ${d.getDate()}일 ${WEEK[d.getDay()]}요일`;
