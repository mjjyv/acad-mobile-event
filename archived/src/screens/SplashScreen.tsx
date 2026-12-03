import React, { useEffect, useRef } from 'react';
import { Animated, Pressable, StyleSheet, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { SplashBrandLogo } from '../components/BrandLogo';
import { RootStackParamList } from '../types';
import { COLORS } from '../theme/tokens';

type Props = NativeStackScreenProps<RootStackParamList, 'Splash'>;

export const SplashScreen: React.FC<Props> = ({ navigation }) => {
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.9)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 550,
        useNativeDriver: true,
      }),
      Animated.spring(scale, {
        toValue: 1,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();

    const timer = setTimeout(() => {
      navigation.replace('Onboarding');
    }, 1700);

    return () => clearTimeout(timer);
  }, [navigation, opacity, scale]);

  return (
    <Pressable
      style={styles.container}
      onPress={() => navigation.replace('Onboarding')}
    >
      <StatusBar style="dark" />
      {/* Subtle corner glow matching Splash Screen.png */}
      <LinearGradient
        colors={['rgba(255, 224, 220, 0.32)', 'rgba(255, 255, 255, 0)']}
        start={{ x: 1, y: 0 }}
        end={{ x: 0.3, y: 0.45 }}
        style={StyleSheet.absoluteFillObject}
      />
      <LinearGradient
        colors={['rgba(218, 224, 255, 0.35)', 'rgba(255, 255, 255, 0)']}
        start={{ x: 1, y: 1 }}
        end={{ x: 0.3, y: 0.6 }}
        style={StyleSheet.absoluteFillObject}
      />
      <Animated.View style={[styles.logoWrap, { opacity, transform: [{ scale }] }]}>
        <SplashBrandLogo />
      </Animated.View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoWrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
