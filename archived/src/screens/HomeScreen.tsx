import React, { useMemo } from 'react';
import {
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { CompositeNavigationProp, useNavigation } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ASSETS } from '../assetsMap';
import { CategoryPill } from '../components/CategoryPill';
import { HorizontalEventCard, UpcomingEventCard } from '../components/EventCard';
import { CATEGORIES } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { MainTabParamList, RootStackParamList } from '../types';
import { COLORS, FONTS, RADIUS } from '../theme/tokens';

type HomeNavProp = CompositeNavigationProp<
  BottomTabNavigationProp<MainTabParamList, 'Explore'>,
  NativeStackNavigationProp<RootStackParamList>
>;

export const HomeScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<HomeNavProp>();
  const {
    events,
    isBookmarked,
    toggleBookmark,
    selectedLocation,
    setLocationModalVisible,
    selectedHomeCategory,
    setSelectedHomeCategory,
    unreadNotificationsCount,
    setDrawerOpen,
    setFilterModalVisible,
    setInviteModalVisible,
  } = useApp();

  const upcomingEvents = useMemo(() => {
    const base = events.filter((e) => e.isUpcoming);
    if (!selectedHomeCategory) return base;
    const matched = base.filter((e) => e.category === selectedHomeCategory);
    return matched.length > 0 ? matched : base;
  }, [events, selectedHomeCategory]);

  const nearbyEvents = useMemo(() => {
    const base = events.filter((e) => e.isNearby || !e.isFeatured);
    if (!selectedHomeCategory) return base;
    const matched = base.filter((e) => e.category === selectedHomeCategory);
    return matched.length > 0 ? matched : base;
  }, [events, selectedHomeCategory]);

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 32 }}
        bounces={false}
      >
        {/* Blue Header Block */}
        <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
          <View style={styles.topBar}>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => setDrawerOpen(true)}
              style={styles.menuBtn}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <View style={styles.hamburgerLineLong} />
              <View style={styles.hamburgerLineShort} />
              <View style={styles.hamburgerLineLong} />
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => setLocationModalVisible(true)}
              style={styles.locationBtn}
            >
              <View style={styles.locationLabelRow}>
                <Text style={styles.currentLocLabel}>Current Location</Text>
                <Ionicons name="caret-down" size={12} color="rgba(255,255,255,0.85)" />
              </View>
              <Text style={styles.locationName} numberOfLines={1}>
                {selectedLocation}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => navigation.navigate('Notifications')}
              style={styles.bellBtn}
            >
              <Ionicons name="notifications-outline" size={20} color={COLORS.white} />
              {unreadNotificationsCount > 0 && <View style={styles.unreadDot} />}
            </TouchableOpacity>
          </View>

          {/* Search & Filters Bar */}
          <View style={styles.searchRow}>
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => navigation.navigate('Search')}
              style={styles.searchTouch}
            >
              <Ionicons name="search" size={22} color={COLORS.white} />
              <View style={styles.pipeCursor} />
              <Text style={styles.searchPlaceholder}>Search...</Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.88}
              onPress={() => setFilterModalVisible(true)}
              style={styles.filterPill}
            >
              <View style={styles.filterIconCircle}>
                <Ionicons name="filter" size={13} color={COLORS.primaryDeep} />
              </View>
              <Text style={styles.filterText}>Filters</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Overlapping Category Pills */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryScroll}
          style={styles.categoryWrap}
        >
          {CATEGORIES.map((cat) => (
            <CategoryPill
              key={cat.key}
              category={cat}
              variant="solid"
              selected={selectedHomeCategory === cat.key}
              onPress={() =>
                setSelectedHomeCategory(
                  selectedHomeCategory === cat.key ? null : cat.key
                )
              }
            />
          ))}
        </ScrollView>

        {/* Upcoming Events Header */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Upcoming Events</Text>
          <TouchableOpacity
            onPress={() =>
              navigation.navigate('SeeAllEvents', {
                title: 'Upcoming Events',
                filterType: 'upcoming',
              })
            }
            style={styles.seeAllBtn}
          >
            <Text style={styles.seeAllText}>See All</Text>
            <Ionicons name="caret-forward" size={12} color={COLORS.textSecondary} />
          </TouchableOpacity>
        </View>

        {/* Horizontal Upcoming Cards */}
        <FlatList
          horizontal
          data={upcomingEvents}
          keyExtractor={(item) => item.id}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.upcomingList}
          renderItem={({ item }) => (
            <UpcomingEventCard
              event={item}
              bookmarked={isBookmarked(item.id)}
              onPress={() => navigation.navigate('EventDetails', { eventId: item.id })}
              onToggleBookmark={() => toggleBookmark(item.id)}
            />
          )}
        />

        {/* Invite Your Friends Banner */}
        <View style={styles.inviteBanner}>
          <View style={styles.inviteContent}>
            <Text style={styles.inviteTitle}>Invite your friends</Text>
            <Text style={styles.inviteSubtitle}>Get $20 for ticket</Text>
            <TouchableOpacity
              activeOpacity={0.88}
              onPress={() => setInviteModalVisible(true)}
              style={styles.inviteBtn}
            >
              <Text style={styles.inviteBtnText}>INVITE</Text>
            </TouchableOpacity>
          </View>
          <Image
            source={ASSETS.bannerGiftHands}
            style={styles.inviteArt}
            resizeMode="contain"
          />
        </View>

        {/* Nearby You Header */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Nearby You</Text>
          <TouchableOpacity
            onPress={() =>
              navigation.navigate('SeeAllEvents', {
                title: 'Nearby Events',
                filterType: 'nearby',
              })
            }
            style={styles.seeAllBtn}
          >
            <Text style={styles.seeAllText}>See All</Text>
            <Ionicons name="caret-forward" size={12} color={COLORS.textSecondary} />
          </TouchableOpacity>
        </View>

        {/* Nearby Event Cards */}
        <View style={styles.nearbyList}>
          {nearbyEvents.slice(0, 4).map((ev) => (
            <HorizontalEventCard
              key={ev.id}
              event={ev}
              showBookmark
              bookmarked={isBookmarked(ev.id)}
              onToggleBookmark={() => toggleBookmark(ev.id)}
              onPress={() => navigation.navigate('EventDetails', { eventId: ev.id })}
            />
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#FCFCFE',
  },
  header: {
    backgroundColor: COLORS.primaryDeep,
    borderBottomLeftRadius: 33,
    borderBottomRightRadius: 33,
    paddingHorizontal: 24,
    paddingBottom: 38,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  menuBtn: {
    width: 28,
    height: 24,
    justifyContent: 'center',
    gap: 5,
  },
  hamburgerLineLong: {
    width: 22,
    height: 2.2,
    borderRadius: 2,
    backgroundColor: COLORS.white,
  },
  hamburgerLineShort: {
    width: 15,
    height: 2.2,
    borderRadius: 2,
    backgroundColor: COLORS.white,
  },
  locationBtn: {
    alignItems: 'center',
    maxWidth: '65%',
  },
  locationLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  currentLocLabel: {
    fontSize: 12,
    fontFamily: FONTS.regular,
    color: 'rgba(255,255,255,0.75)',
  },
  locationName: {
    marginTop: 2,
    fontSize: 14,
    fontFamily: FONTS.medium,
    color: COLORS.white,
  },
  bellBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.14)',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  unreadDot: {
    position: 'absolute',
    top: 8,
    right: 9,
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: COLORS.accentCyan,
    borderWidth: 1,
    borderColor: COLORS.primaryDeep,
  },
  searchRow: {
    marginTop: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  searchTouch: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  pipeCursor: {
    width: 1.2,
    height: 20,
    backgroundColor: 'rgba(255,255,255,0.4)',
    marginLeft: 10,
    marginRight: 8,
  },
  searchPlaceholder: {
    fontSize: 20,
    fontFamily: FONTS.regular,
    color: 'rgba(255,255,255,0.45)',
  },
  filterPill: {
    height: 34,
    borderRadius: RADIUS.pill,
    backgroundColor: '#5D56F3',
    paddingLeft: 5,
    paddingRight: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  filterIconCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.7)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 6,
  },
  filterText: {
    fontSize: 12,
    fontFamily: FONTS.regular,
    color: COLORS.white,
  },
  categoryWrap: {
    marginTop: -20,
  },
  categoryScroll: {
    paddingHorizontal: 24,
    paddingVertical: 2,
  },
  sectionHeader: {
    marginTop: 20,
    paddingHorizontal: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: FONTS.semiBold,
    color: COLORS.textPrimary,
  },
  seeAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  seeAllText: {
    fontSize: 14,
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
  },
  upcomingList: {
    paddingLeft: 24,
    paddingRight: 10,
    paddingTop: 6,
  },
  inviteBanner: {
    marginTop: 18,
    marginHorizontal: 24,
    height: 128,
    borderRadius: 12,
    backgroundColor: '#D6FBFF',
    paddingLeft: 18,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
  },
  inviteContent: {
    flex: 1,
    zIndex: 2,
  },
  inviteTitle: {
    fontSize: 18,
    fontFamily: FONTS.semiBold,
    color: COLORS.textPrimary,
  },
  inviteSubtitle: {
    marginTop: 4,
    fontSize: 13,
    fontFamily: FONTS.regular,
    color: '#484D70',
  },
  inviteBtn: {
    marginTop: 12,
    alignSelf: 'flex-start',
    backgroundColor: COLORS.accentCyan,
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 6,
  },
  inviteBtnText: {
    fontSize: 12,
    fontFamily: FONTS.semiBold,
    color: COLORS.white,
    letterSpacing: 0.6,
  },
  inviteArt: {
    width: 175,
    height: 135,
    marginRight: -8,
  },
  nearbyList: {
    paddingHorizontal: 24,
    paddingTop: 12,
  },
});
