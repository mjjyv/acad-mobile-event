import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Platform,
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
import { HeaderBar } from '../components/HeaderBar';
import { useApp } from '../context/AppContext';
import { filterEvents } from '../utils/eventFilters';
import { RootStackParamList } from '../types';
import { COLORS, FONTS, RADIUS } from '../theme/tokens';

type Props = NativeStackScreenProps<RootStackParamList, 'Search'>;

export const SearchScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { events, filter, filterActive, setFilterModalVisible, resetFilter } = useApp();
  const [query, setQuery] = useState('');

  const results = useMemo(
    () => filterEvents(events, { query, filter, filterActive }),
    [events, query, filter, filterActive]
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top + 8 }]}>
      <StatusBar style="dark" />
      <HeaderBar title="Search" onBack={() => navigation.goBack()} />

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
    ...Platform.select({
      web: { outlineStyle: 'none' } as any,
      default: {},
    }),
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
