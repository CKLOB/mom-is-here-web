import type { Config } from 'tailwindcss';

import { classColorKeys, colorTokenName, colorVars, radius } from './src/start/tokens';

const colors: Record<string, string> = { transparent: 'transparent' };
for (const k of classColorKeys) {
  const name = colorTokenName(k);
  colors[name] = `rgb(var(--color-${name}) / <alpha-value>)`;
}

export default {
  content: ['./src/start/**/*.{ts,tsx}'],
  corePlugins: { preflight: false },
  theme: {
    colors,
    borderRadius: {
      none: '0px',
      ...Object.fromEntries(Object.entries(radius).map(([k, v]) => [k, `${v}px`])),
    },
  },
  plugins: [
    ({ addBase }: { addBase: (base: Record<string, Record<string, string>>) => void }) =>
      addBase({ '.ds-root': colorVars('light'), '.ds-root.ds-dark': colorVars('dark') }),
  ],
} satisfies Config;
