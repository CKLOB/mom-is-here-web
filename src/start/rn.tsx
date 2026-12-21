import { createContext, use, type CSSProperties, type ReactNode } from 'react';

import {
  colorTokenName,
  fonts,
  typeStyle,
  type FontScale,
  type FontWeightName,
  type ThemeColors,
  type TypeVariant,
} from './tokens';

export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}

type ThemeValue = { fontScale: FontScale };
const ThemeContext = createContext<ThemeValue>({ fontScale: 'md' });

export function ThemeScope({
  dark,
  fontScale = 'md',
  className,
  children,
}: {
  dark?: boolean;
  fontScale?: FontScale;
  className?: string;
  children: ReactNode;
}) {
  return (
    <ThemeContext value={{ fontScale }}>
      <div className={cn('ds-root v flex flex-col', dark && 'ds-dark', className)}>{children}</div>
    </ThemeContext>
  );
}

export function useType() {
  const { fontScale } = use(ThemeContext);
  return (variant: TypeVariant) => typeStyle(variant, fontScale);
}

export const font = (weight: FontWeightName): CSSProperties => ({ fontFamily: fonts[weight] });

export const tokenColor = (key: keyof ThemeColors) =>
  key === 'scrim' ? 'rgba(0, 0, 0, 0.4)' : `rgb(var(--color-${colorTokenName(key)}))`;

type ViewProps = {
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
};

export function View({ className, style, children }: ViewProps) {
  return (
    <div className={cn('v', className)} style={style}>
      {children}
    </div>
  );
}

export type TextTone = Extract<
  keyof ThemeColors,
  'text1' | 'text2' | 'text3' | 'textOff' | 'accent' | 'accentInk' | 'danger' | 'onAccent'
>;

type TextProps = {
  variant?: TypeVariant;
  weight?: FontWeightName;
  tone?: TextTone;
  className?: string;
  style?: CSSProperties;
  numberOfLines?: number;
  children?: ReactNode;
};

export function Text({
  variant = 'body',
  weight,
  tone = 'text1',
  className,
  style,
  numberOfLines,
  children,
}: TextProps) {
  const type = useType();
  const clamp =
    numberOfLines === 1 ? 'clamp-1' : numberOfLines && numberOfLines > 1 ? 'clamp-n' : undefined;
  return (
    <span
      className={cn('t', clamp, className)}
      style={{
        ...type(variant),
        color: tokenColor(tone),
        ...(weight ? font(weight) : null),
        ...(clamp === 'clamp-n' ? { WebkitLineClamp: numberOfLines } : null),
        ...style,
      }}>
      {children}
    </span>
  );
}

function isTextLike(node: ReactNode): boolean {
  if (typeof node === 'string' || typeof node === 'number') return true;
  return (
    Array.isArray(node) &&
    node.length > 0 &&
    node.every((n) => typeof n === 'string' || typeof n === 'number')
  );
}

export function TextOrNode({ children, ...textProps }: TextProps) {
  if (isTextLike(children)) return <Text {...textProps}>{children}</Text>;
  return <>{children}</>;
}

export function Img({
  src,
  className,
  style,
}: {
  src: string;
  className?: string;
  style?: CSSProperties;
}) {
  return <img src={src} alt="" className={className} style={{ objectFit: 'cover', ...style }} />;
}
