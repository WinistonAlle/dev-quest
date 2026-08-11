import type { ReactNode } from 'react';
import { View } from 'react-native';

// Fallback nativo (iOS/Android): sem three.js, só entrega os filhos.
// A moldura holográfica animada vive em HoloFrame.web.tsx.
export interface HoloFrameProps {
  children: ReactNode;
  pad?: number;
}

export function HoloFrame({ children }: HoloFrameProps) {
  return <View>{children}</View>;
}
