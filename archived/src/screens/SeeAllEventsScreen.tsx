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

type Props = NativeStackScreenProps<RootStackParamList, 'SeeAllEvents'>;

export const SeeAllEventsScreen: React.FC<Props> = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  const { events, setFilterModalVisible } = useApp();
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');

  const title = route.params?.title || 'Events';
  const filterType = route.params?.filterType || 'all';

  const listData = useMemo(() => {
    const q = query.trim().toLowerCase();
    return events.filter((ev) => {
      if (filterType === 'nearby' && !ev.isNearby && ev.isFeatured) {
        // Still keep rich set if nearby subset
      }
      if (!q) return true;
      return (
        ev.title.toLowerCase().includes(q) ||
        ev.address.toLowerCase().includes(q)
      );
    });
  }, [events, filterType, query]);

  return (
    <View style={[styles.container, { paddingTop: insets.top + 8 }]}>
      <StatusBar style="dark" />

      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backBtn}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Ionicons name="arrow-back" size={24} color={COLORS.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{title}</Text>
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity
            onPress={() => setSearchOpen((prev) => !prev)}
            style={styles.iconBtn}
          >
            <Ionicons name="search" size={22} color={COLORS.textPrimary} />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setFilterModalVisible(true)}
            style={styles.iconBtn}
          >
            <Ionicons name="ellipsis-vertical" size={21} color={COLORS.textPrimary} />
          </TouchableOpacity>
        </View>
      </View>

      {searchOpen && (
        <View style={styles.inlineSearch}>
          <Ionicons name="search" size={18} color={COLORS.primary} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Filter events by title or place..."
            placeholderTextColor={COLORS.textMuted}
            autoFocus
            style={styles.inlineInput}
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => setQuery('')}>
              <Ionicons name="close-circle" size={18} color={COLORS.textMuted} />
            </TouchableOpacity>
          )}
        </View>
      )}

      <FlatList
        data={listData}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.listContent,
          { paddingBottom: Math.max(insets.bottom, 24) },
        ]}
        renderItem={({ item }) => (
          <HorizontalEventCard
            event={item}
            showLocation
            uppercaseDate={false}
            onPress={() => navigation.navigate('EventDetails', { eventId: item.id })}
          />
        )}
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
    justifyContent: 'space-between',
    paddingHorizontal: 22,
    paddingBottom: 14,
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
    gap: 10,
  },
  iconBtn: {
    padding: 4,
  },
  inlineSearch: {
    marginHorizontal: 24,
    marginBottom: 12,
    height: 44,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  inlineInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 14,
    fontFamily: FONTS.regular,
    color: COLORS.textPrimary,
  },
  listContent: {
    paddingHorizontal: 24,
    paddingTop: 6,
  },
});
