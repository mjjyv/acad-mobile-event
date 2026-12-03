import React from 'react';
import { Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import { COLORS, FONTS, SHADOWS } from '../theme/tokens';

const TAB_CONFIG: Record<
  string,
  { label: string; icon: keyof typeof Ionicons.glyphMap; activeIcon: keyof typeof Ionicons.glyphMap }
> = {
  Explore: { label: 'Explore', icon: 'compass-outline', activeIcon: 'compass' },
  Events: { label: 'Events', icon: 'calendar-outline', activeIcon: 'calendar' },
  Map: { label: 'Map', icon: 'location-outline', activeIcon: 'location' },
  Profile: { label: 'Profile', icon: 'person-outline', activeIcon: 'person' },
};

export const BottomTabBar: React.FC<BottomTabBarProps> = ({ state, navigation }) => {
  const insets = useSafeAreaInsets();
  const { setCreateEventModalVisible } = useApp();

  const leftRoutes = state.routes.slice(0, 2);
  const rightRoutes = state.routes.slice(2, 4);

  const renderTab = (route: (typeof state.routes)[number], index: number) => {
    const isFocused = state.index === index;
    const cfg = TAB_CONFIG[route.name] || {
      label: route.name,
      icon: 'ellipse-outline',
      activeIcon: 'ellipse',
    };

    const onPress = () => {
      const event = navigation.emit({
        type: 'tabPress',
        target: route.key,
        canPreventDefault: true,
      });
      if (!isFocused && !event.defaultPrevented) {
        navigation.navigate(route.name);
      }
    };

    return (
      <TouchableOpacity
        key={route.key}
        activeOpacity={0.8}
        onPress={onPress}
        style={styles.tabItem}
      >
        <Ionicons
          name={isFocused ? cfg.activeIcon : cfg.icon}
          size={23}
          color={isFocused ? COLORS.primary : '#C4C4CE'}
        />
        <Text style={[styles.tabLabel, isFocused && styles.tabLabelActive]}>
          {cfg.label}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={[styles.wrapper, { paddingBottom: Math.max(insets.bottom, 10) }]}>
      <View style={styles.bar}>
        <View style={styles.sideGroup}>
          {leftRoutes.map((route, i) => renderTab(route, i))}
        </View>

        <View style={styles.fabSpacer} />

        <View style={styles.sideGroup}>
          {rightRoutes.map((route, i) => renderTab(route, i + 2))}
        </View>
      </View>

      {/* Center Floating + FAB matching Home.png */}
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={() => setCreateEventModalVisible(true)}
        style={[styles.fab, SHADOWS.primaryButton]}
      >
        <View style={styles.fabInnerBox}>
          <Ionicons name="add" size={18} color={COLORS.primary} />
        </View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: COLORS.white,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#ECECF2',
    position: 'relative',
    ...Platform.select({
      ios: {
        shadowColor: '#505588',
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.06,
        shadowRadius: 12,
      },
      android: {
        elevation: 10,
      },
    }),
  },
  bar: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
  },
  sideGroup: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  fabSpacer: {
    width: 68,
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
    minWidth: 58,
  },
  tabLabel: {
    marginTop: 4,
    fontSize: 12,
    fontFamily: FONTS.regular,
    color: '#9D9898',
  },
  tabLabelActive: {
    color: COLORS.primary,
    fontFamily: FONTS.medium,
  },
  fab: {
    position: 'absolute',
    top: -22,
    alignSelf: 'center',
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fabInnerBox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
