import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AuthInput } from '../components/AuthInput';
import { PrimaryButton } from '../components/PrimaryButton';
import { useApp } from '../context/AppContext';
import { RootStackParamList } from '../types';
import { COLORS, FONTS } from '../theme/tokens';

type Props = NativeStackScreenProps<RootStackParamList, 'ResetPassword'>;

export const ResetPasswordScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { showToast } = useApp();

  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSend = () => {
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes('@')) {
      setError('Please enter a valid email address');
      return;
    }
    setError('');
    showToast(`Reset instructions sent to ${trimmed}`);
    navigation.goBack();
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={[styles.container, { paddingTop: insets.top + 14 }]}
    >
      <StatusBar style="dark" />
      <TouchableOpacity
        onPress={() => navigation.goBack()}
        style={styles.backBtn}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        <Ionicons name="arrow-back" size={24} color={COLORS.textPrimary} />
      </TouchableOpacity>

      <Text style={styles.heading}>Reset Password</Text>
      <Text style={styles.subtitle}>
        Please enter your email address to request a password reset
      </Text>

      <AuthInput
        iconName="mail-outline"
        placeholder="abc@email.com"
        keyboardType="email-address"
        autoFocus
        value={email}
        onChangeText={(t) => {
          setEmail(t);
          setError('');
        }}
        error={error}
      />

      <PrimaryButton title="SEND" onPress={handleSend} style={styles.cta} />
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingHorizontal: 28,
  },
  backBtn: {
    alignSelf: 'flex-start',
    marginBottom: 20,
    paddingVertical: 4,
  },
  heading: {
    fontSize: 24,
    fontFamily: FONTS.medium,
    color: COLORS.textPrimary,
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 24,
    fontFamily: FONTS.regular,
    color: COLORS.textPrimary,
    maxWidth: 270,
    marginBottom: 26,
  },
  cta: {
    marginTop: 22,
    marginHorizontal: 10,
  },
});
