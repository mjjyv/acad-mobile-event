import React from 'react';
import { Platform, StyleSheet, useWindowDimensions, View } from 'react-native';
import { COLORS, LAYOUT } from '../theme/tokens';

export function useViewportWidth(): number {
  const { width } = useWindowDimensions();
  if (Platform.OS === 'web' && width > LAYOUT.webBreakpoint) {
    return LAYOUT.webMaxWidth;
  }
  return width;
}

export const WebFrame: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { width, height } = useWindowDimensions();

  if (Platform.OS !== 'web' || width <= LAYOUT.webBreakpoint) {
    return <View style={styles.nativeFull}>{children}</View>;
  }

  const frameHeight = Math.min(height - 32, 860);

  return (
    <View style={styles.webShell}>
      <View style={[styles.webPhoneFrame, { height: frameHeight }]}>
        {children}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  nativeFull: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  webShell: {
    flex: 1,
    backgroundColor: COLORS.webBackdrop,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
  },
  webPhoneFrame: {
    width: LAYOUT.webMaxWidth,
    maxWidth: '100%',
    backgroundColor: COLORS.white,
    borderRadius: 28,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E1E5F2',
    ...Platform.select({
      web: {
        boxShadow: '0px 24px 60px rgba(34, 42, 92, 0.14)',
      } as any,
      default: {},
    }),
  },
});
