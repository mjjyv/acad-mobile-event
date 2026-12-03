import React, { useEffect, useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PrimaryButton } from '../components/PrimaryButton';
import { useApp } from '../context/AppContext';
import { RootStackParamList } from '../types';
import { COLORS, FONTS, RADIUS } from '../theme/tokens';

type Props = NativeStackScreenProps<RootStackParamList, 'Verification'>;

export const VerificationScreen: React.FC<Props> = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  const { signIn, showToast } = useApp();
  const inputRef = useRef<TextInput>(null);

  const [code, setCode] = useState('');
  const [secondsLeft, setSecondsLeft] = useState(20);
  const [error, setError] = useState('');

  const contactLabel = route.params?.contact || '+1 2620 0323 7631';

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setInterval(() => {
      setSecondsLeft((s) => Math.max(0, s - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [secondsLeft]);

  const handleContinue = () => {
    if (code.length < 4) {
      setError('Please enter the 4-digit verification code');
      inputRef.current?.focus();
      return;
    }
    showToast('Account verified!');
    signIn();
  };

  const handleResend = () => {
    if (secondsLeft > 0) return;
    setSecondsLeft(20);
    showToast('Verification code resent!');
  };

  const formattedTimer = `0:${secondsLeft < 10 ? `0${secondsLeft}` : secondsLeft}`;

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

      <Text style={styles.heading}>Verification</Text>
      <Text style={styles.subtitle}>
        We’ve sent you the verification code on {contactLabel}
      </Text>

      <View style={styles.otpContainer}>
        {/* Transparent overlay input ensures reliable focus on both iOS and Web */}
        <TextInput
          ref={inputRef}
          value={code}
          onChangeText={(txt) => {
            const digits = txt.replace(/[^0-9]/g, '').slice(0, 4);
            setCode(digits);
            setError('');
          }}
          keyboardType="number-pad"
          maxLength={4}
          autoFocus
          caretHidden
          style={styles.overlayInput}
        />

        <Pressable
          onPress={() => inputRef.current?.focus()}
          style={styles.otpRow}
        >
          {[0, 1, 2, 3].map((idx) => {
            const char = code[idx];
            const isActive = code.length === idx || (code.length === 4 && idx === 3);
            return (
              <View
                key={idx}
                style={[styles.otpBox, isActive && styles.otpBoxActive]}
              >
                <Text style={[styles.otpText, !char && styles.otpPlaceholder]}>
                  {char || '—'}
                </Text>
              </View>
            );
          })}
        </Pressable>
      </View>

      {!!error && <Text style={styles.errorText}>{error}</Text>}

      <PrimaryButton
        title="CONTINUE"
        onPress={handleContinue}
        style={styles.cta}
      />

      <View style={styles.resendRow}>
        {secondsLeft > 0 ? (
          <Text style={styles.resendLabel}>
            Re-send code in{' '}
            <Text style={styles.timerValue}>{formattedTimer}</Text>
          </Text>
        ) : (
          <TouchableOpacity onPress={handleResend}>
            <Text style={styles.timerValue}>Re-send code</Text>
          </TouchableOpacity>
        )}
      </View>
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
    maxWidth: 260,
    marginBottom: 28,
  },
  otpContainer: {
    position: 'relative',
    marginBottom: 18,
  },
  overlayInput: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.01,
    zIndex: 2,
    fontSize: 20,
  },
  otpRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  otpBox: {
    width: 58,
    height: 58,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  otpBoxActive: {
    borderColor: COLORS.primary,
    borderWidth: 1.5,
  },
  otpText: {
    fontSize: 24,
    fontFamily: FONTS.semiBold,
    color: COLORS.textPrimary,
  },
  otpPlaceholder: {
    color: '#D5D4DF',
    fontFamily: FONTS.regular,
  },
  errorText: {
    textAlign: 'center',
    color: COLORS.danger,
    fontSize: 13,
    fontFamily: FONTS.regular,
    marginBottom: 10,
  },
  cta: {
    marginTop: 22,
    marginHorizontal: 10,
  },
  resendRow: {
    marginTop: 24,
    alignItems: 'center',
  },
  resendLabel: {
    fontSize: 15,
    fontFamily: FONTS.regular,
    color: COLORS.textPrimary,
  },
  timerValue: {
    fontSize: 15,
    fontFamily: FONTS.medium,
    color: COLORS.primary,
  },
});
