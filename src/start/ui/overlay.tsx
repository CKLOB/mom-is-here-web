import type { ReactNode } from 'react';

import { Text, tokenColor, View } from '../rn';

export function Sheet({ children }: { children: ReactNode }) {
  return (
    <View className="absolute inset-0 z-40">
      <View className="absolute inset-0" style={{ backgroundColor: tokenColor('scrim') }} />
      <View className="absolute inset-x-0 bottom-0" style={{ maxHeight: 'calc(100% - 24px)' }}>
        <View className="rounded-t-sheet bg-card px-5" style={{ paddingBottom: 28 }}>
          <View className="items-center pb-5 pt-3">
            <View className="h-1 w-9 rounded-chip bg-control" />
          </View>
          {children}
        </View>
      </View>
    </View>
  );
}

export function Toast({ message, bottom = 112 }: { message: string; bottom?: number }) {
  return (
    <View className="absolute inset-x-0 z-50 items-center px-6" style={{ bottom }}>
      <View className="rounded-cta bg-toast px-4 py-3">
        <Text variant="sub" weight="medium" tone="onAccent">
          {message}
        </Text>
      </View>
    </View>
  );
}
