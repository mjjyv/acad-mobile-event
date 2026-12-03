import React, { useRef, useState } from 'react';
import {
  Dimensions,
  FlatList,
  Image,
  ImageSourcePropType,
  NativeScrollEvent,
  NativeSyntheticEvent,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ASSETS } from '../assetsMap';
import { RootStackParamList } from '../types';
import { COLORS, FONTS } from '../theme/tokens';

type Props = NativeStackScreenProps<RootStackParamList, 'Onboarding'>;

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface SlideItem {
  id: string;
  image: ImageSourcePropType;
  title: string;
  subtitle: string;
}

const SLIDES: SlideItem[] = [
  {
    id: '1',
    image: ASSETS.onboardingHome,
    title: 'Explore Upcoming and Nearby Events',
    subtitle: 'Discover concerts, meetups, workshops, and festivals happening right around you',
  },
  {
    id: '2',
    image: ASSETS.onboardingCalendar,
    title: 'We Have Modern Events Calendar Feature',
    subtitle: 'Track every upcoming date at a glance and manage your personal event schedule',
  },
  {
    id: '3',
    image: ASSETS.onboardingMap,
    title: 'To Look Up More Events or Activities Nearby By Map',
    subtitle: 'Find live venues, concerts, and local activities directly on an interactive map',
  },
];

export const OnboardingScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const listRef = useRef<FlatList<SlideItem>>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const idx = Math.round(e.nativeEvent.contentOffset.x / SCREEN_WIDTH);
    if (idx !== activeIndex && idx >= 0 && idx < SLIDES.length) {
      setActiveIndex(idx);
    }
  };

  const handleNext = () => {
    if (activeIndex < SLIDES.length - 1) {
      listRef.current?.scrollToIndex({ index: activeIndex + 1, animated: true });
      setActiveIndex(activeIndex + 1);
    } else {
      navigation.replace('SignIn');
    }
  };

  const currentSlide = SLIDES[activeIndex];

  return (
    <View style={[styles.container, { paddingTop: insets.top + 8 }]}>
      <StatusBar style="dark" />

      {/* Top Phone Mockup Carousel */}
      <View style={styles.mockupArea}>
        <FlatList
          ref={listRef}
          data={SLIDES}
          keyExtractor={(item) => item.id}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={handleScroll}
          renderItem={({ item }) => (
            <View style={styles.slideMockupWrap}>
              <Image
                source={item.image}
                style={styles.mockupImage}
                resizeMode="contain"
              />
            </View>
          )}
        />
        <LinearGradient
          colors={['rgba(255,255,255,0)', 'rgba(255,255,255,0.92)', '#FFFFFF']}
          style={styles.fadeBottom}
          pointerEvents="none"
        />
      </View>

      {/* Bottom Blue Sheet */}
      <View
        style={[
          styles.bottomCard,
          { paddingBottom: Math.max(insets.bottom, 22) },
        ]}
      >
        <View style={styles.textBlock}>
          <Text style={styles.title}>{currentSlide.title}</Text>
          <Text style={styles.subtitle}>{currentSlide.subtitle}</Text>
        </View>

        <View style={styles.navRow}>
          <TouchableOpacity
            onPress={() => navigation.replace('SignIn')}
            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
          >
            <Text style={styles.skipText}>Skip</Text>
          </TouchableOpacity>

          <View style={styles.dotsRow}>
            {SLIDES.map((_, idx) => (
              <View
                key={idx}
                style={[styles.dot, idx === activeIndex && styles.dotActive]}
              />
            ))}
          </View>

          <TouchableOpacity
            onPress={handleNext}
            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
          >
            <Text style={styles.nextText}>Next</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  mockupArea: {
    flex: 1,
    position: 'relative',
    justifyContent: 'center',
  },
  slideMockupWrap: {
    width: SCREEN_WIDTH,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingHorizontal: 18,
  },
  mockupImage: {
    width: SCREEN_WIDTH - 24,
    height: '100%',
  },
  fadeBottom: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: -2,
    height: 60,
  },
  bottomCard: {
    backgroundColor: COLORS.primary,
    borderTopLeftRadius: 48,
    borderTopRightRadius: 48,
    paddingTop: 38,
    paddingHorizontal: 36,
    minHeight: 280,
    justifyContent: 'space-between',
  },
  textBlock: {
    alignItems: 'center',
  },
  title: {
    fontSize: 22,
    lineHeight: 32,
    fontFamily: FONTS.semiBold,
    color: COLORS.white,
    textAlign: 'center',
  },
  subtitle: {
    marginTop: 14,
    fontSize: 15,
    lineHeight: 24,
    fontFamily: FONTS.regular,
    color: 'rgba(255, 255, 255, 0.82)',
    textAlign: 'center',
  },
  navRow: {
    marginTop: 28,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  skipText: {
    fontSize: 18,
    fontFamily: FONTS.medium,
    color: 'rgba(255, 255, 255, 0.55)',
  },
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
  },
  dotActive: {
    backgroundColor: COLORS.white,
  },
  nextText: {
    fontSize: 18,
    fontFamily: FONTS.semiBold,
    color: COLORS.white,
  },
});
