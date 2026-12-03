import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Path, Rect, Stop } from 'react-native-svg';
import { COLORS, FONTS } from '../theme/tokens';

export const EventHubMark: React.FC<{ size?: number }> = ({ size = 56 }) => (
  <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    {/* Outer blue rounded C/e arc */}
    <Path
      d="M48.5 22.8C45.2 15.8 38.1 11 30 11C18.4 11 9 20.4 9 32C9 43.6 18.4 53 30 53C38.4 53 45.6 48 48.9 40.8"
      stroke={COLORS.primary}
      strokeWidth={9.5}
      strokeLinecap="round"
    />
    {/* Bright cyan diagonal bar inside e */}
    <Path
      d="M27.5 34.5L47.5 22.8"
      stroke={COLORS.accentCyan}
      strokeWidth={9.5}
      strokeLinecap="round"
    />
  </Svg>
);

export const SplashBrandLogo: React.FC = () => (
  <View style={styles.splashRow}>
    <EventHubMark size={54} />
    <Text style={styles.splashText}>
      <Text style={{ color: COLORS.primary }}>vent</Text>
      <Text style={{ color: COLORS.accentCyan }}>Hub</Text>
    </Text>
  </View>
);

export const AuthBrandLogo: React.FC = () => (
  <View style={styles.authCol}>
    <EventHubMark size={64} />
    <Text style={styles.authText}>EventHub</Text>
  </View>
);

export const GoogleLogo: React.FC<{ size?: number }> = ({ size = 24 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24">
    <Path
      fill="#EA4335"
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
    />
    <Path
      fill="#4285F4"
      d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.58-1.15 2.91-2.44 3.81l3.87 3c2.26-2.09 3.59-5.17 3.59-9.05z"
    />
    <Path
      fill="#FBBC05"
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
    />
    <Path
      fill="#34A853"
      d="M12 23c3.24 0 5.95-1.08 7.93-2.91l-3.87-3c-1.07.72-2.45 1.15-4.06 1.15-3.13 0-5.78-2.11-6.73-4.96H1.5v3.1C3.31 20.06 7.36 23 12 23z"
    />
  </Svg>
);

export const FacebookLogo: React.FC<{ size?: number }> = ({ size = 26 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24">
    <Circle cx="12" cy="12" r="11" fill="#1877F2" />
    <Path
      fill="#FFFFFF"
      d="M15.12 13.3l.44-2.88h-2.76V8.55c0-.79.39-1.56 1.62-1.56h1.26V4.54s-1.14-.2-2.23-.2c-2.28 0-3.77 1.38-3.77 3.88v2.2H7.14v2.88h2.54v6.95c.51.08 1.03.12 1.56.12s1.05-.04 1.56-.12V13.3h2.32z"
    />
  </Svg>
);

export const MessengerLogo: React.FC<{ size?: number }> = ({ size = 40 }) => (
  <Svg width={size} height={size} viewBox="0 0 40 40">
    <Defs>
      <LinearGradient id="msgGrad" x1="0" y1="0" x2="1" y2="1">
        <Stop offset="0%" stopColor="#00B2FF" />
        <Stop offset="50%" stopColor="#A033FF" />
        <Stop offset="100%" stopColor="#FF5280" />
      </LinearGradient>
    </Defs>
    <Rect x="0" y="0" width="40" height="40" rx="11" fill="url(#msgGrad)" />
    <Path
      fill="#FFFFFF"
      d="M20 9.5c-6.1 0-11 4.6-11 10.3 0 3.2 1.6 6.1 4.1 8v3.7l3.7-2c1 .3 2.1.4 3.2.4 6.1 0 11-4.6 11-10.3S26.1 9.5 20 9.5zm1.1 13.8l-2.8-3-5.4 3 6-6.3 2.8 3 5.4-3-6 6.3z"
    />
  </Svg>
);

export const InstagramLogo: React.FC<{ size?: number }> = ({ size = 40 }) => (
  <Svg width={size} height={size} viewBox="0 0 40 40">
    <Defs>
      <LinearGradient id="igGrad" x1="0" y1="1" x2="1" y2="0">
        <Stop offset="0%" stopColor="#FEDA75" />
        <Stop offset="35%" stopColor="#FA7E1E" />
        <Stop offset="68%" stopColor="#D62976" />
        <Stop offset="100%" stopColor="#4F5BD5" />
      </LinearGradient>
    </Defs>
    <Rect x="0" y="0" width="40" height="40" rx="11" fill="url(#igGrad)" />
    <Rect x="10" y="10" width="20" height="20" rx="6" stroke="#FFFFFF" strokeWidth="2.2" fill="none" />
    <Circle cx="20" cy="20" r="4.5" stroke="#FFFFFF" strokeWidth="2.2" fill="none" />
    <Circle cx="26" cy="14" r="1.4" fill="#FFFFFF" />
  </Svg>
);

const styles = StyleSheet.create({
  splashRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  splashText: {
    fontSize: 41,
    fontFamily: FONTS.bold,
    letterSpacing: -0.5,
    marginLeft: -4,
  },
  authCol: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  authText: {
    fontSize: 33,
    fontFamily: FONTS.semiBold,
    color: '#37364A',
    marginTop: 4,
    letterSpacing: -0.3,
  },
});
