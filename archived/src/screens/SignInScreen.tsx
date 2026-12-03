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
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AuthInput } from '../components/AuthInput';
import { AuthBrandLogo, FacebookLogo, GoogleLogo } from '../components/BrandLogo';
import { PrimaryButton } from '../components/PrimaryButton';
import { useApp } from '../context/AppContext';
import { RootStackParamList } from '../types';
import { COLORS, FONTS, RADIUS, SHADOWS } from '../theme/tokens';

type Props = NativeStackScreenProps<RootStackParamList, 'SignIn'>;

export const SignInScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { signIn, showToast } = useApp();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const handleSignIn = () => {
    const trimmedEmail = email.trim();
    const nextErrors: { email?: string; password?: string } = {};

    if (!trimmedEmail) {
      nextErrors.email = 'Please enter your email';
    } else if (!trimmedEmail.includes('@')) {
      nextErrors.email = 'Enter a valid email address';
    }

    if (!password) {
      nextErrors.password = 'Please enter your password';
    } else if (password.length < 4) {
      nextErrors.password = 'Password must be at least 4 characters';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    signIn(trimmedEmail);
  };

  const handleSocialLogin = (provider: string) => {
    showToast(`Signed in with ${provider}`);
    signIn();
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
              paddingTop: insets.top + 32,
              paddingBottom: Math.max(insets.bottom, 24),
            },
          ]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.logoWrap}>
            <AuthBrandLogo />
          </View>

          <Text style={styles.heading}>Sign in</Text>

          <AuthInput
            iconName="mail-outline"
            placeholder="abc@email.com"
            keyboardType="email-address"
            value={email}
            onChangeText={(t) => {
              setEmail(t);
              if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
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
              if (errors.password) setErrors((p) => ({ ...p, password: undefined }));
            }}
            error={errors.password}
          />

          <View style={styles.optionsRow}>
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => setRememberMe((prev) => !prev)}
              style={styles.rememberRow}
            >
              <View style={[styles.toggleTrack, !rememberMe && styles.toggleTrackOff]}>
                <View style={[styles.toggleThumb, !rememberMe && styles.toggleThumbOff]} />
              </View>
              <Text style={styles.rememberText}>Remember Me</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.navigate('ResetPassword')}>
              <Text style={styles.forgotText}>Forgot Password?</Text>
            </TouchableOpacity>
          </View>

          <PrimaryButton
            title="SIGN IN"
            onPress={handleSignIn}
            style={styles.cta}
          />

          <Text style={styles.orText}>OR</Text>

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => handleSocialLogin('Google')}
            style={[styles.socialBtn, SHADOWS.soft]}
          >
            <GoogleLogo size={24} />
            <Text style={styles.socialText}>Login with Google</Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => handleSocialLogin('Facebook')}
            style={[styles.socialBtn, SHADOWS.soft]}
          >
            <FacebookLogo size={26} />
            <Text style={styles.socialText}>Login with Facebook</Text>
          </TouchableOpacity>

          <View style={styles.footerRow}>
            <Text style={styles.footerMuted}>Don’t have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
              <Text style={styles.footerLink}>Sign up</Text>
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
  logoWrap: {
    marginBottom: 28,
    alignItems: 'center',
  },
  heading: {
    fontSize: 24,
    fontFamily: FONTS.medium,
    color: COLORS.textPrimary,
    marginBottom: 20,
  },
  optionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 2,
    marginBottom: 30,
  },
  rememberRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  toggleTrack: {
    width: 34,
    height: 20,
    borderRadius: 10,
    backgroundColor: COLORS.primary,
    padding: 2,
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  toggleTrackOff: {
    backgroundColor: '#D5D6E2',
    alignItems: 'flex-start',
  },
  toggleThumb: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: COLORS.white,
  },
  toggleThumbOff: {
    backgroundColor: COLORS.white,
  },
  rememberText: {
    marginLeft: 10,
    fontSize: 14,
    fontFamily: FONTS.regular,
    color: COLORS.textPrimary,
  },
  forgotText: {
    fontSize: 14,
    fontFamily: FONTS.regular,
    color: COLORS.textPrimary,
  },
  cta: {
    marginHorizontal: 10,
  },
  orText: {
    textAlign: 'center',
    marginVertical: 22,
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
    marginTop: 14,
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
