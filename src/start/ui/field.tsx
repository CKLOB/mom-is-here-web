import type { ReactNode } from 'react';

import { cn, font, Text, TextOrNode, tokenColor, useType, View } from '../rn';
import { Icon } from './icon';

function FieldText({ value, placeholder, multiline }: { value?: string; placeholder?: string; multiline?: boolean }) {
  const type = useType();
  const body = type('body');
  return (
    <span
      className={cn('t', !multiline && 'clamp-1')}
      style={{
        fontSize: body.fontSize,
        letterSpacing: body.letterSpacing,
        lineHeight: multiline ? body.lineHeight : 'normal',
        ...font('medium'),
        color: tokenColor(value ? 'text1' : 'textOff'),
      }}>
      {value || placeholder}
    </span>
  );
}

export function Field({
  label,
  value,
  placeholder,
  error,
  hint,
  className,
}: {
  label?: string;
  value?: string;
  placeholder?: string;
  error?: string;
  hint?: ReactNode;
  className?: string;
}) {
  return (
    <View>
      {!!label && (
        <Text variant="meta" tone="text3" className="mb-2">
          {label}
        </Text>
      )}
      <View
        className={cn(
          'h-[52px] w-full justify-center rounded-inset border-[1.5px] bg-inset px-4 py-0',
          error ? 'border-danger' : 'border-transparent',
          className,
        )}>
        <FieldText value={value} placeholder={placeholder} />
      </View>
      {error ? (
        <Text variant="sub" weight="medium" tone="danger" className="mt-2">
          {error}
        </Text>
      ) : (
        !!hint && (
          <TextOrNode variant="meta" tone="text3" className="mt-2">
            {hint}
          </TextOrNode>
        )
      )}
    </View>
  );
}

export function TextArea({
  value,
  placeholder,
  className,
}: {
  value?: string;
  placeholder?: string;
  className?: string;
}) {
  return (
    <View
      className={cn(
        'min-h-[120px] w-full rounded-inset border-[1.5px] border-transparent bg-inset px-4 py-3.5',
        className,
      )}>
      <FieldText value={value} placeholder={placeholder} multiline />
    </View>
  );
}

export function NumberStepper({
  value,
  min,
  max,
  unit,
  caption,
}: {
  value: number;
  min: number;
  max: number;
  unit: string;
  caption?: string;
}) {
  const type = useType();
  const title = type('title');
  return (
    <View className="flex-row items-center justify-between rounded-inset bg-fill px-2 py-2">
      <StepButton disabled={value <= min}>
        <Text variant="title" tone="text2">
          −
        </Text>
      </StepButton>
      <View className="items-center">
        <View className="flex-row items-center">
          <span
            className="t"
            style={{
              fontSize: title.fontSize,
              letterSpacing: title.letterSpacing,
              lineHeight: title.lineHeight,
              width: String(value).length * title.fontSize * 0.62 + 6,
              textAlign: 'center',
              color: tokenColor('text1'),
              ...font('bold'),
            }}>
            {value}
          </span>
          <Text variant="title">{unit}</Text>
        </View>
        {!!caption && (
          <Text variant="meta" tone="text3">
            {caption}
          </Text>
        )}
      </View>
      <StepButton disabled={value >= max}>
        <Icon name="plus" size={22} className="text-text-2" />
      </StepButton>
    </View>
  );
}

function StepButton({ disabled, children }: { disabled: boolean; children: ReactNode }) {
  return (
    <View
      className={cn(
        'size-12 items-center justify-center rounded-chip bg-card',
        disabled && 'opacity-35',
      )}>
      {children}
    </View>
  );
}
