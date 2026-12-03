import React, { useMemo, useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { HorizontalEventCard } from '../components/EventCard';
import { useApp } from '../context/AppContext';
import { RootStackParamList } from '../types';
import { COLORS, FONTS, RADIUS } from '../theme/tokens';

type Props = NativeStackScreenProps<RootStackParamList, 'Search'>;

export const SearchScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { events, filter, filterActive, setFilterModalVisible, resetFilter } = useApp();
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return events.filter((ev) => {
      if (filterActive) {
        if (filter.categories.length > 0 && !filter.categories.includes(ev.category)) {
          return false;
        }
        if (ev.price < filter.priceMin || ev.price > filter.priceMax) {
          return false;
        }
      }
      if (!q) return true;
      return (
        ev.title.toLowerCase().includes(q) ||
        ev.venueName.toLowerCase().includes(q) ||
        ev.address.toLowerCase().includes(q) ||
        ev.category.toLowerCase().includes(q)
      );
    });
  }, [events, filter, filterActive, query]);

  return (
    <View style={[styles.container, { paddingTop: insets.top + 8 }]}>
      <StatusBar style="dark" />

      {/* Top Bar */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backBtn}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons name="arrow-back" size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Search</Text>
      </View>

      {/* White Search Bar matching Search- White Bar.png */}
      <View style={styles.searchBarRow}>
        <Ionicons name="search" size={24} color={COLORS.primary} />
        <View style={styles.verticalDivider} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search..."
          placeholderTextColor="#B0B0BF"
          autoFocus
          style={styles.input}
        />
        {query.length > 0 && (
          <TouchableOpacity onPress={() => setQuery('')} style={styles.clearBtn}>
            <Ionicons name="close-circle" size={18} color={COLORS.textMuted} />
          </TouchableOpacity>
        )}
        <TouchableOpacity
          activeOpacity={0.88}
          onPress={() => setFilterModalVisible(true)}
          style={styles.filterPill}
        >
          <View style={styles.filterIconCircle}>
            <Ionicons name="filter" size={13} color={COLORS.primary} />
          </View>
          <Text style={styles.filterLabel}>Filters</Text>
        </TouchableOpacity>
      </View>

      {filterActive && (
        <View style={styles.activeFilterBanner}>
          <Text style={styles.activeFilterText}>
            Filter active (${filter.priceMin}–${filter.priceMax})
          </Text>
          <TouchableOpacity onPress={resetFilter}>
            <Text style={styles.clearFilterText}>Reset</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Compact Event Cards */}
      <FlatList
        data={results}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.listContent,
          { paddingBottom: Math.max(insets.bottom, 24) },
        ]}
        renderItem={({ item }) => (
          <HorizontalEventCard
            event={item}
            showLocation={false}
            uppercaseDate
            onPress={() => navigation.navigate('EventDetails', { eventId: item.id })}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Ionicons name="search-outline" size={44} color="#C7C9D9" />
            <Text style={styles.emptyTitle}>No Matching Events</Text>
            <Text style={styles.emptySub}>
              Try adjusting your search keywords or resetting filters.
            </Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FCFCFE',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 22,
    paddingBottom: 16,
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
  searchBarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 8,
    marginBottom: 8,
  },
  verticalDivider: {
    width: 1.5,
    height: 22,
    backgroundColor: '#97A2FF',
    marginLeft: 12,
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 20,
    fontFamily: FONTS.regular,
    color: COLORS.textPrimary,
    paddingVertical: 4,
  },
  clearBtn: {
    marginRight: 8,
  },
  filterPill: {
    height: 34,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.primary,
    paddingLeft: 5,
    paddingRight: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  filterIconCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 6,
  },
  filterLabel: {
    fontSize: 12,
    fontFamily: FONTS.medium,
    color: COLORS.white,
  },
  activeFilterBanner: {
    marginHorizontal: 24,
    marginBottom: 8,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: COLORS.primarySoft,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  activeFilterText: {
    fontSize: 12,
    fontFamily: FONTS.medium,
    color: COLORS.primary,
  },
  clearFilterText: {
    fontSize: 12,
    fontFamily: FONTS.bold,
    color: COLORS.primary,
  },
  listContent: {
    paddingHorizontal: 24,
    paddingTop: 10,
  },
  emptyBox: {
    marginTop: 72,
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyTitle: {
    marginTop: 14,
    fontSize: 18,
    fontFamily: FONTS.semiBold,
    color: COLORS.textPrimary,
  },
  emptySub: {
    marginTop: 6,
    fontSize: 14,
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
});
