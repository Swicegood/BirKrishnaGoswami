import React, { ReactNode } from 'react';
import { View } from 'react-native';

// Retain the existing container while screen layout comes from the live app viewport.
// Keeping this view stable also preserves playback and navigation during a fold.
export default function GuageView({ children, flex }: { children: ReactNode; flex?: number }) {
  return <View style={flex === undefined ? undefined : { flex }}>{children}</View>;
}
