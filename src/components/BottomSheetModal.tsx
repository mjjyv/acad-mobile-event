import React from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  useWindowDimensions,
  View,
  ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, LAYOUT } from '../theme/tokens';

interface BottomSheetModalProps {
  visible: boolean;
  onClose: () => void;
  children: React.ReactNode;
  sheetStyle?: ViewStyle;
  keyboardAware?: boolean;
  maxHeightPct?: `${number}%`;
  showHandle?: boolean;
}

/**
 * Shared bottom-sheet modal that stretches naturally on mobile
 * and stays cleanly framed to mobile width on desktop Web.
 */
export const BottomSheetModal: React.FC<BottomSheetModalProps> = ({
  visible,
  onClose,
  children,
  sheetStyle,
  keyboardAware = false,
  maxHeightPct = '88%',
  showHandle = true,
}) => {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const isWideWeb = Platform.OS === 'web' && width > LAYOUT.webBreakpoint;

  const content = (
    <View style={styles.backdrop}>
      <Pressable style={styles.dismiss} onPress={onClose} />
      <View
        style={[
          styles.sheet,
          isWideWeb && styles.sheetWebConstrained,
          {
            maxHeight: maxHeightPct,
            paddingBottom: Math.max(insets.bottom, 22),
          },
          sheetStyle,
        ]}
      >
        {showHandle && <View style={styles.handle} />}
        {children}
      </View>
    </View>
  );

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      {keyboardAware ? (
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.flex}
        >
          {content}
        </KeyboardAvoidingView>
      ) : (
        content
      )}
    </Modal>
  );
};

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  backdrop: {
    flex: 1,
    backgroundColor: COLORS.backdrop,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  dismiss: {
    ...StyleSheet.absoluteFillObject,
  },
  sheet: {
    width: '100%',
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 36,
    borderTopRightRadius: 36,
    paddingHorizontal: 24,
    paddingTop: 12,
  },
  sheetWebConstrained: {
    maxWidth: LAYOUT.webMaxWidth,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    marginBottom: 12,
  },
  handle: {
    alignSelf: 'center',
    width: 32,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#D8D8E0',
    marginBottom: 14,
  },
});
