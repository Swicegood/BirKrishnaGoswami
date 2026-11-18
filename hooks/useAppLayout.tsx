import React, { createContext, useContext, useState } from 'react';
import { LayoutChangeEvent, View, useWindowDimensions } from 'react-native';

export function layoutForSize(width: number, height: number) {
  return {
    width,
    height,
    // These names describe the available view, not the physical device pose.
    orientation: width > height ? 'LANDSCAPE' : 'PORTRAIT',
    isExpanded: width >= 600,
    columns: width >= 840 ? 4 : 2,
  };
}

const AppLayoutContext = createContext<ReturnType<typeof layoutForSize> | null>(null);

export function AppLayoutProvider({ children }: { children: React.ReactNode }) {
  const window = useWindowDimensions();
  const [size, setSize] = useState<{ width: number; height: number } | null>(null);
  const onLayout = ({ nativeEvent: { layout } }: LayoutChangeEvent) => {
    if (layout.width <= 0 || layout.height <= 0) return;
    setSize(previous => previous?.width === layout.width && previous?.height === layout.height
      ? previous : { width: layout.width, height: layout.height });
  };
  const bounds = size ?? window;
  return (
    <View style={{ flex: 1 }} onLayout={onLayout}>
      <AppLayoutContext.Provider value={layoutForSize(bounds.width, bounds.height)}>
        {children}
      </AppLayoutContext.Provider>
    </View>
  );
}

export default function useAppLayout() {
  const layout = useContext(AppLayoutContext);
  const window = useWindowDimensions();
  return layout ?? layoutForSize(window.width, window.height);
}

export function fitMedia(width: number, height: number, aspectRatio = 16 / 9) {
  const mediaWidth = Math.max(0, Math.min(width, Math.max(0, height) * aspectRatio));
  return { width: mediaWidth, height: mediaWidth / aspectRatio };
}

// Navigator screenLayout runs inside each screen's content area, after native
// bars, drawer headers and tab bars have taken their space.
export function appScreenLayout({ children }: { children: React.ReactNode }) {
  return <AppLayoutProvider>{children}</AppLayoutProvider>;
}
