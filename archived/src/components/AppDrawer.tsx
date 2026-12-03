import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Dimensions,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import { COLORS, FONTS, RADIUS, SHADOWS } from '../theme/tokens';
import { CrownIcon } from './Illustrations';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface AppDrawerProps {
  children: React.ReactNode;
  onNavigate: (route: 'Profile' | 'Calendar' | 'Bookmarks') => void;
}

export const AppDrawer: React.FC<AppDrawerProps> = ({ children, onNavigate }) => {
  const insets = useSafeAreaInsets();
  const {
    drawerOpen,
    setDrawerOpen,
    userProfile,
    unreadMessagesCount,
    setDrawerModal,
    signOut,
  } = useApp();

  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(progress, {
      toValue: drawerOpen ? 1 : 0,
      useNativeDriver: true,
      tension: 65,
      friction: 11,
    }).start();
  }, [drawerOpen, progress]);

  const translateX = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [0, SCREEN_WIDTH * 0.64],
  });

  const scale = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 0.82],
  });

  const drawerTranslateX = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [-60, 0],
  });

  const drawerOpacity = progress.interpolate({
    inputRange: [0, 0.3, 1],
    outputRange: [0, 0.5, 1],
  });

  const menuItems: {
    id: string;
    label: string;
    icon: keyof typeof Ionicons.glyphMap;
    badge?: number;
    action: () => void;
  }[] = [
    {
      id: 'profile',
      label: 'My Profile',
      icon: 'person-outline',
      action: () => {
        setDrawerOpen(false);
        onNavigate('Profile');
      },
    },
    {
      id: 'message',
      label: 'Message',
      icon: 'chatbubble-ellipses-outline',
      badge: unreadMessagesCount > 0 ? unreadMessagesCount : undefined,
      action: () => {
        setDrawerOpen(false);
        setDrawerModal('messages');
      },
    },
    {
      id: 'calendar',
      label: 'Calendar',
      icon: 'calendar-outline',
      action: () => {
        setDrawerOpen(false);
        onNavigate('Calendar');
      },
    },
    {
      id: 'bookmark',
      label: 'Bookmark',
      icon: 'bookmark-outline',
      action: () => {
        setDrawerOpen(false);
        onNavigate('Bookmarks');
      },
    },
    {
      id: 'contact',
      label: 'Contact Us',
      icon: 'mail-outline',
      action: () => {
        setDrawerOpen(false);
        setDrawerModal('contact');
      },
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: 'settings-outline',
      action: () => {
        setDrawerOpen(false);
        setDrawerModal('settings');
      },
    },
    {
      id: 'help',
      label: 'Helps & FAQs',
      icon: 'help-circle-outline',
      action: () => {
        setDrawerOpen(false);
        setDrawerModal('help');
      },
    },
    {
      id: 'signout',
      label: 'Sign Out',
      icon: 'log-out-outline',
      action: () => {
        signOut();
      },
    },
  ];

  return (
    <View style={styles.root}>
      {/* White Menu Background */}
      <Animated.View
        pointerEvents={drawerOpen ? 'auto' : 'none'}
        style={[
          styles.menuLayer,
          {
            paddingTop: insets.top + 28,
            paddingBottom: Math.max(insets.bottom, 22),
            opacity: drawerOpacity,
            transform: [{ translateX: drawerTranslateX }],
          },
        ]}
      >
        <View style={styles.profileBlock}>
          <Image source={userProfile.avatar} style={styles.avatar} />
          <Text style={styles.userName}>{userProfile.name}</Text>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.menuList}
        >
          {menuItems.map((item) => (
            <TouchableOpacity
              key={item.id}
              activeOpacity={0.75}
              onPress={item.action}
              style={styles.menuRow}
            >
              <View style={styles.iconWrap}>
                <Ionicons name={item.icon} size={22} color="#767676" />
                {item.badge !== undefined && (
                  <View style={styles.orangeBadge}>
                    <Text style={styles.orangeBadgeText}>{item.badge}</Text>
                  </View>
                )}
              </View>
              <Text style={styles.menuLabel}>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => {
            setDrawerOpen(false);
            setDrawerModal('upgrade');
          }}
          style={styles.upgradeBtn}
        >
          <CrownIcon size={20} color={COLORS.accentCyan} />
          <Text style={styles.upgradeText}>Upgrade Pro</Text>
        </TouchableOpacity>
      </Animated.View>

      {/* Scaled Main Screen Layer */}
      <Animated.View
        style={[
          styles.contentLayer,
          drawerOpen && SHADOWS.floating,
          drawerOpen && styles.contentShadowBorder,
          {
            borderRadius: drawerOpen ? 36 : 0,
            transform: [{ translateX }, { scale }],
          },
        ]}
      >
        <View style={[styles.innerClip, { borderRadius: drawerOpen ? 36 : 0 }]}>
          {children}
        </View>
        {drawerOpen && (
          <Pressable
            style={styles.dismissOverlay}
            onPress={() => setDrawerOpen(false)}
          />
        )}
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  menuLayer: {
    ...StyleSheet.absoluteFillObject,
    paddingLeft: 26,
    paddingRight: SCREEN_WIDTH * 0.42,
    backgroundColor: COLORS.white,
    justifyContent: 'space-between',
  },
  profileBlock: {
    marginBottom: 22,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.surfaceMuted,
  },
  userName: {
    marginTop: 12,
    fontSize: 19,
    fontFamily: FONTS.semiBold,
    color: COLORS.textPrimary,
  },
  menuList: {
    paddingVertical: 6,
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
  },
  iconWrap: {
    width: 28,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  orangeBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: COLORS.badgeOrange,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  orangeBadgeText: {
    fontSize: 9,
    fontFamily: FONTS.bold,
    color: COLORS.white,
  },
  menuLabel: {
    marginLeft: 16,
    fontSize: 16,
    fontFamily: FONTS.regular,
    color: COLORS.textPrimary,
  },
  upgradeBtn: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.accentCyanSoft,
    paddingHorizontal: 18,
    paddingVertical: 13,
    borderRadius: RADIUS.sm,
    marginTop: 12,
  },
  upgradeText: {
    marginLeft: 10,
    fontSize: 14,
    fontFamily: FONTS.semiBold,
    color: COLORS.accentCyanText,
  },
  contentLayer: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  contentShadowBorder: {
    borderWidth: 1,
    borderColor: '#ECEEF5',
  },
  innerClip: {
    flex: 1,
    overflow: 'hidden',
    backgroundColor: COLORS.white,
  },
  dismissOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'transparent',
  },
});
