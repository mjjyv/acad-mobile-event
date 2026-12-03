import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Dimensions,
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { CompositeNavigationProp, RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CategoryPill } from '../components/CategoryPill';
import { HorizontalEventCard } from '../components/EventCard';
import { MapComponent, MapComponentRef } from '../components/MapComponent';
import { CATEGORIES } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { CategoryKey, EventItem, MainTabParamList, RootStackParamList } from '../types';
import { COLORS, FONTS, RADIUS, SHADOWS } from '../theme/tokens';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = SCREEN_WIDTH - 48;
const CARD_SPACING = 14;

const DEFAULT_REGION = {
  latitude: 40.7484,
  longitude: -73.9857,
  latitudeDelta: 0.025,
  longitudeDelta: 0.025,
};

type MapNavProp = CompositeNavigationProp<
  BottomTabNavigationProp<MainTabParamList, 'Map'>,
  NativeStackNavigationProp<RootStackParamList>
>;

export const MapScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<MapNavProp>();
  const route = useRoute<RouteProp<MainTabParamList, 'Map'>>();
  const mapRef = useRef<MapComponentRef>(null);
  const carouselRef = useRef<FlatList<EventItem>>(null);

  const {
    events,
    isBookmarked,
    toggleBookmark,
    filter,
    filterActive,
    setFilterModalVisible,
    showToast,
  } = useApp();

  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<CategoryKey | null>(null);
  const [selectedEventId, setSelectedEventId] = useState<string | null>(
    events[0]?.id || null
  );
  const [locating, setLocating] = useState(false);
  const [showingUserGps, setShowingUserGps] = useState(false);

  const visibleEvents = useMemo(() => {
    const q = query.trim().toLowerCase();
    return events.filter((ev) => {
      if (activeCategory && ev.category !== activeCategory) return false;
      if (filterActive) {
        if (filter.categories.length > 0 && !filter.categories.includes(ev.category)) {
          return false;
        }
        if (ev.price < filter.priceMin || ev.price > filter.priceMax) {
          return false;
        }
      }
      if (q) {
        return (
          ev.title.toLowerCase().includes(q) ||
          ev.venueName.toLowerCase().includes(q) ||
          ev.address.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [events, activeCategory, filter, filterActive, query]);

  useEffect(() => {
    const focusId = route.params?.focusEventId;
    if (focusId) {
      const idx = visibleEvents.findIndex((e) => e.id === focusId);
      if (idx >= 0) {
        const target = visibleEvents[idx];
        setSelectedEventId(target.id);
        mapRef.current?.animateToRegion({
          latitude: target.coordinate.latitude,
          longitude: target.coordinate.longitude,
          latitudeDelta: 0.015,
          longitudeDelta: 0.015,
        });
        carouselRef.current?.scrollToIndex({ index: idx, animated: true });
      }
    }
  }, [route.params?.focusEventId, visibleEvents]);

  useEffect(() => {
    if (visibleEvents.length > 0 && !visibleEvents.some((e) => e.id === selectedEventId)) {
      setSelectedEventId(visibleEvents[0].id);
    }
  }, [visibleEvents, selectedEventId]);

  const handleSelectMarker = (ev: EventItem) => {
    setSelectedEventId(ev.id);
    setShowingUserGps(false);
    mapRef.current?.animateToRegion({
      latitude: ev.coordinate.latitude,
      longitude: ev.coordinate.longitude,
      latitudeDelta: 0.018,
      longitudeDelta: 0.018,
    });
    const idx = visibleEvents.findIndex((item) => item.id === ev.id);
    if (idx >= 0) {
      carouselRef.current?.scrollToIndex({ index: idx, animated: true });
    }
  };

  const handleCarouselEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offset = e.nativeEvent.contentOffset.x;
    const idx = Math.round(offset / (CARD_WIDTH + CARD_SPACING));
    const ev = visibleEvents[idx];
    if (ev && ev.id !== selectedEventId) {
      setSelectedEventId(ev.id);
      mapRef.current?.animateToRegion({
        latitude: ev.coordinate.latitude,
        longitude: ev.coordinate.longitude,
        latitudeDelta: 0.018,
        longitudeDelta: 0.018,
      });
    }
  };

  const handleLocateMe = async () => {
    setLocating(true);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        showToast('Location permission denied — centering on event map');
        mapRef.current?.animateToRegion(DEFAULT_REGION);
        setLocating(false);
        return;
      }
      const pos = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });
      setShowingUserGps(true);
      mapRef.current?.animateToRegion({
        latitude: pos.coords.latitude,
        longitude: pos.coords.longitude,
        latitudeDelta: 0.02,
        longitudeDelta: 0.02,
      });
      showToast('Centered map on your current GPS location');
    } catch {
      mapRef.current?.animateToRegion(DEFAULT_REGION);
      showToast('Centered on event area');
    } finally {
      setLocating(false);
    }
  };

  const handleResetToEvents = () => {
    setShowingUserGps(false);
    const target = visibleEvents[0];
    mapRef.current?.animateToRegion(
      target
        ? {
            latitude: target.coordinate.latitude,
            longitude: target.coordinate.longitude,
            latitudeDelta: 0.025,
            longitudeDelta: 0.025,
          }
        : DEFAULT_REGION
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      {/* Live Map Layer */}
      <MapComponent
        ref={mapRef}
        events={visibleEvents}
        selectedEventId={selectedEventId}
        onSelectEvent={handleSelectMarker}
        initialRegion={DEFAULT_REGION}
      />

      {/* Floating Search & Category Controls */}
      <View style={[styles.topOverlay, { top: insets.top + 10 }]} pointerEvents="box-none">
        <View style={styles.searchBarRow}>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => navigation.navigate('Explore')}
            style={[styles.squareBtn, SHADOWS.soft]}
          >
            <Ionicons name="chevron-back" size={22} color={COLORS.textPrimary} />
          </TouchableOpacity>

          <View style={[styles.searchBox, SHADOWS.soft]}>
            <Ionicons name="search" size={18} color={COLORS.textMuted} />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Find for food or restaurant..."
              placeholderTextColor={COLORS.textSecondary}
              style={styles.searchInput}
            />
            {query.length > 0 && (
              <TouchableOpacity onPress={() => setQuery('')}>
                <Ionicons name="close-circle" size={18} color={COLORS.textMuted} />
              </TouchableOpacity>
            )}
          </View>

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={handleLocateMe}
            style={[styles.squareBtn, SHADOWS.soft]}
          >
            {locating ? (
              <ActivityIndicator size="small" color={COLORS.primary} />
            ) : (
              <Ionicons name="locate" size={22} color={COLORS.primary} />
            )}
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryList}
          style={styles.categoryScroll}
        >
          {CATEGORIES.map((cat) => (
            <CategoryPill
              key={cat.key}
              category={cat}
              variant="white"
              selected={activeCategory === cat.key}
              onPress={() =>
                setActiveCategory((prev) => (prev === cat.key ? null : cat.key))
              }
            />
          ))}
        </ScrollView>

        {showingUserGps && (
          <TouchableOpacity
            activeOpacity={0.88}
            onPress={handleResetToEvents}
            style={[styles.backToEventsChip, SHADOWS.soft]}
          >
            <Ionicons name="sparkles" size={14} color={COLORS.white} />
            <Text style={styles.backToEventsText}>Back to Event Pins</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Bottom Floating Filter FAB & Preview Carousel */}
      <View style={styles.bottomArea} pointerEvents="box-none">
        <View style={styles.filterFabRow} pointerEvents="box-none">
          <TouchableOpacity
            activeOpacity={0.88}
            onPress={() => setFilterModalVisible(true)}
            style={[styles.filterFab, SHADOWS.floating]}
          >
            <Ionicons name="filter" size={20} color={COLORS.primary} />
          </TouchableOpacity>
        </View>

        {visibleEvents.length > 0 ? (
          <FlatList
            ref={carouselRef}
            data={visibleEvents}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            snapToInterval={CARD_WIDTH + CARD_SPACING}
            decelerationRate="fast"
            onMomentumScrollEnd={handleCarouselEnd}
            getItemLayout={(_, index) => ({
              length: CARD_WIDTH + CARD_SPACING,
              offset: (CARD_WIDTH + CARD_SPACING) * index,
              index,
            })}
            onScrollToIndexFailed={(info) => {
              setTimeout(() => {
                carouselRef.current?.scrollToIndex({
                  index: info.index,
                  animated: true,
                });
              }, 150);
            }}
            contentContainerStyle={styles.carouselContent}
            renderItem={({ item }) => (
              <HorizontalEventCard
                event={item}
                showBookmark
                bookmarked={isBookmarked(item.id)}
                onToggleBookmark={() => toggleBookmark(item.id)}
                onPress={() => navigation.navigate('EventDetails', { eventId: item.id })}
                style={{ width: CARD_WIDTH, marginRight: CARD_SPACING, marginBottom: 0 }}
              />
            )}
          />
        ) : (
          <View style={[styles.emptyCard, SHADOWS.card]}>
            <Text style={styles.emptyCardText}>
              No events match your current map filter.
            </Text>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F7',
  },
  topOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    zIndex: 10,
  },
  searchBarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    gap: 10,
  },
  squareBtn: {
    width: 48,
    height: 48,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchBox: {
    flex: 1,
    height: 48,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.white,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 14,
    fontFamily: FONTS.regular,
    color: COLORS.textPrimary,
  },
  categoryScroll: {
    marginTop: 14,
  },
  categoryList: {
    paddingHorizontal: 20,
    paddingBottom: 6,
  },
  backToEventsChip: {
    alignSelf: 'center',
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: RADIUS.pill,
    gap: 6,
  },
  backToEventsText: {
    fontSize: 12,
    fontFamily: FONTS.semiBold,
    color: COLORS.white,
  },
  bottomArea: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 24,
    zIndex: 10,
  },
  filterFabRow: {
    alignItems: 'flex-end',
    paddingHorizontal: 24,
    marginBottom: 14,
  },
  filterFab: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  carouselContent: {
    paddingHorizontal: 24,
  },
  emptyCard: {
    marginHorizontal: 24,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
  },
  emptyCardText: {
    fontSize: 14,
    fontFamily: FONTS.medium,
    color: COLORS.textSecondary,
  },
});
