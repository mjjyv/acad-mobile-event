import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AuthInput } from '../components/AuthInput';
import { FacebookLogo, GoogleLogo } from '../components/BrandLogo';
import { PrimaryButton } from '../components/PrimaryButton';
import { useApp } from '../context/AppContext';
import { RootStackParamList } from '../types';
import { COLORS, FONTS, RADIUS, SHADOWS } from '../theme/tokens';

type Props = NativeStackScreenProps<RootStackParamList, 'SignUp'>;

export const SignUpScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { signIn, showToast } = useApp();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSignUp = () => {
    const next: Record<string, string> = {};
    if (!fullName.trim()) next.fullName = 'Please enter your full name';
    if (!email.trim() || !email.includes('@')) next.email = 'Enter a valid email address';
    if (password.length < 4) next.password = 'Minimum 4 characters';
    if (confirmPassword !== password) next.confirm = 'Passwords do not match';

    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }

    setErrors({});
    navigation.navigate('Verification', { contact: email.trim() });
  };

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <LinearGradient
        colors={['#FFFFFF', '#F7F8FF', '#FFFFFF']}
        style={StyleSheet.absoluteFillObject}
      />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.flex}
      >
        <ScrollView
          contentContainerStyle={[
            styles.scroll,
            {
              paddingTop: insets.top + 14,
              paddingBottom: Math.max(insets.bottom, 24),
            },
          ]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backBtn}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Ionicons name="arrow-back" size={24} color={COLORS.textPrimary} />
          </TouchableOpacity>

          <Text style={styles.heading}>Sign up</Text>

          <AuthInput
            iconName="person-outline"
            placeholder="Full name"
            autoCapitalize="words"
            value={fullName}
            onChangeText={(t) => {
              setFullName(t);
              setErrors((p) => ({ ...p, fullName: '' }));
            }}
            error={errors.fullName}
          />

          <AuthInput
            iconName="mail-outline"
            placeholder="abc@email.com"
            keyboardType="email-address"
            value={email}
            onChangeText={(t) => {
              setEmail(t);
              setErrors((p) => ({ ...p, email: '' }));
            }}
            error={errors.email}
          />

          <AuthInput
            iconName="lock-closed-outline"
            placeholder="Your password"
            isPassword
            value={password}
            onChangeText={(t) => {
              setPassword(t);
              setErrors((p) => ({ ...p, password: '' }));
            }}
            error={errors.password}
          />

          <AuthInput
            iconName="lock-closed-outline"
            placeholder="Confirm password"
            isPassword
            value={confirmPassword}
            onChangeText={(t) => {
              setConfirmPassword(t);
              setErrors((p) => ({ ...p, confirm: '' }));
            }}
            error={errors.confirm}
          />

          <PrimaryButton title="SIGN UP" onPress={handleSignUp} style={styles.cta} />

          <Text style={styles.orText}>OR</Text>

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => {
              showToast('Signed up with Google');
              signIn(email || undefined, fullName || undefined);
            }}
            style={[styles.socialBtn, SHADOWS.soft]}
          >
            <GoogleLogo size={24} />
            <Text style={styles.socialText}>Login with Google</Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => {
              showToast('Signed up with Facebook');
              signIn(email || undefined, fullName || undefined);
            }}
            style={[styles.socialBtn, SHADOWS.soft]}
          >
            <FacebookLogo size={26} />
            <Text style={styles.socialText}>Login with Facebook</Text>
          </TouchableOpacity>

          <View style={styles.footerRow}>
            <Text style={styles.footerMuted}>Already have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('SignIn')}>
              <Text style={styles.footerLink}>Sign in</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  flex: {
    flex: 1,
  },
  scroll: {
    flexGrow: 1,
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
    marginBottom: 22,
  },
  cta: {
    marginTop: 12,
    marginHorizontal: 10,
  },
  orText: {
    textAlign: 'center',
    marginVertical: 20,
    fontSize: 16,
    fontFamily: FONTS.medium,
    color: COLORS.textMuted,
  },
  socialBtn: {
    height: 56,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.white,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 10,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#F3F3F8',
  },
  socialText: {
    marginLeft: 14,
    fontSize: 16,
    fontFamily: FONTS.regular,
    color: COLORS.textPrimary,
  },
  footerRow: {
    marginTop: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerMuted: {
    fontSize: 15,
    fontFamily: FONTS.regular,
    color: COLORS.textPrimary,
  },
  footerLink: {
    fontSize: 15,
    fontFamily: FONTS.medium,
    color: COLORS.primary,
  },
});
