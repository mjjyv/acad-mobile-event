import React, { useMemo, useState } from 'react';
import {
  FlatList,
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
import { HorizontalEventCard } from '../components/EventCard';
import { EmptyEventsIllustration } from '../components/Illustrations';
import { PrimaryButton } from '../components/PrimaryButton';
import { useApp } from '../context/AppContext';
import { MainTabParamList, RootStackParamList } from '../types';
import { COLORS, FONTS, RADIUS, SHADOWS } from '../theme/tokens';

type EventsNavProp = CompositeNavigationProp<
  BottomTabNavigationProp<MainTabParamList, 'Events'>,
  NativeStackNavigationProp<RootStackParamList>
>;

export const EventsScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<EventsNavProp>();
  const { events, tickets } = useApp();

  const [tab, setTab] = useState<'upcoming' | 'past'>('upcoming');
  const [showEmptyDemo, setShowEmptyDemo] = useState(false);

  const upcomingList = useMemo(() => {
    if (showEmptyDemo) return [];
    const ticketEventIds = new Set(tickets.map((t) => t.eventId));
    // Show user's booked events first, then featured upcoming events
    const booked = events.filter((e) => ticketEventIds.has(e.id));
    const rest = events.filter((e) => !ticketEventIds.has(e.id) && e.isUpcoming);
    return [...booked, ...rest];
  }, [events, showEmptyDemo, tickets]);

  const pastList = useMemo(() => [], []);

  const currentList = tab === 'upcoming' ? upcomingList : pastList;

  return (
    <View style={[styles.container, { paddingTop: insets.top + 8 }]}>
      <StatusBar style="dark" />

      {/* Top Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            onPress={() => navigation.navigate('Explore')}
            style={styles.backBtn}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Ionicons name="arrow-back" size={24} color={COLORS.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Events</Text>
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity
            onPress={() => navigation.navigate('Calendar')}
            style={styles.iconBtn}
          >
            <Ionicons name="calendar-outline" size={22} color={COLORS.textPrimary} />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setShowEmptyDemo((p) => !p)}
            style={styles.iconBtn}
          >
            <Ionicons name="ellipsis-vertical" size={21} color={COLORS.textPrimary} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Segmented Control matching Empty Events.png */}
      <View style={styles.segmentWrap}>
        <TouchableOpacity
          activeOpacity={0.88}
          onPress={() => setTab('upcoming')}
          style={[styles.segmentBtn, tab === 'upcoming' && [styles.segmentActive, SHADOWS.soft]]}
        >
          <Text style={[styles.segmentText, tab === 'upcoming' && styles.segmentTextActive]}>
            UPCOMING
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.88}
          onPress={() => setTab('past')}
          style={[styles.segmentBtn, tab === 'past' && [styles.segmentActive, SHADOWS.soft]]}
        >
          <Text style={[styles.segmentText, tab === 'past' && styles.segmentTextActive]}>
            PAST EVENTS
          </Text>
        </TouchableOpacity>
      </View>

      {currentList.length === 0 ? (
        <View style={styles.emptyWrap}>
          <View style={styles.emptyBody}>
            <EmptyEventsIllustration size={202} />
            <Text style={styles.emptyTitle}>
              {tab === 'upcoming' ? 'No Upcoming Event' : 'No Past Events'}
            </Text>
            <Text style={styles.emptySubtitle}>
              {tab === 'upcoming'
                ? 'Explore trending concerts, meetups, and workshops around you'
                : 'Events you have attended will appear right here'}
            </Text>
          </View>

          <View style={styles.bottomCtaWrap}>
            <PrimaryButton
              title="EXPLORE EVENTS"
              onPress={() => {
                setShowEmptyDemo(false);
                navigation.navigate('Explore');
              }}
            />
          </View>
        </View>
      ) : (
        <FlatList
          data={currentList}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <HorizontalEventCard
              event={item}
              showLocation
              onPress={() => navigation.navigate('EventDetails', { eventId: item.id })}
            />
          )}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 22,
    paddingBottom: 18,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backBtn: {
    marginRight: 14,
    paddingVertical: 4,
  },
  headerTitle: {
    fontSize: 24,
    fontFamily: FONTS.medium,
    color: COLORS.textPrimary,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconBtn: {
    padding: 4,
  },
  segmentWrap: {
    marginHorizontal: 40,
    height: 46,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.surfaceMuted,
    padding: 4,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  segmentBtn: {
    flex: 1,
    height: '100%',
    borderRadius: RADIUS.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentActive: {
    backgroundColor: COLORS.white,
  },
  segmentText: {
    fontSize: 13,
    fontFamily: FONTS.medium,
    color: COLORS.textMuted,
    letterSpacing: 0.4,
  },
  segmentTextActive: {
    color: COLORS.primary,
  },
  listContent: {
    paddingHorizontal: 24,
    paddingTop: 6,
    paddingBottom: 32,
  },
  emptyWrap: {
    flex: 1,
    justifyContent: 'space-between',
    paddingBottom: 28,
  },
  emptyBody: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  emptyTitle: {
    marginTop: 26,
    fontSize: 24,
    fontFamily: FONTS.medium,
    color: COLORS.textPrimary,
  },
  emptySubtitle: {
    marginTop: 12,
    fontSize: 16,
    lineHeight: 24,
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  bottomCtaWrap: {
    paddingHorizontal: 48,
  },
});
