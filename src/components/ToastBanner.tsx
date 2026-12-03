import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import { COLORS, FONTS, RADIUS, SHADOWS } from '../theme/tokens';

export const ToastBanner: React.FC = () => {
  const { toastMessage } = useApp();
  const insets = useSafeAreaInsets();

  if (!toastMessage) return null;

  return (
    <View
      pointerEvents="none"
      style={[styles.container, { top: insets.top + 12 }]}
    >
      <View style={[styles.pill, SHADOWS.floating]}>
        <Ionicons name="checkmark-circle" size={18} color={COLORS.accentCyan} />
        <Text style={styles.text}>{toastMessage}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 20,
    right: 20,
    alignItems: 'center',
    zIndex: 9999,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.textPrimary,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: RADIUS.pill,
  },
  text: {
    marginLeft: 8,
    color: COLORS.white,
    fontSize: 13,
    fontFamily: FONTS.medium,
  },
});
