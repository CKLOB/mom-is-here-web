import type { ReactNode } from 'react';

export type Slide = { id: string; title: string; render: () => ReactNode };
