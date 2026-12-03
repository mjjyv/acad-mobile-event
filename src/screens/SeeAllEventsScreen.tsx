import React, { useMemo, useState } from 'react';
import {
  FlatList,
  StyleSheet,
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

type Props = NativeStackScreenProps<RootStackParamList, 'SeeAllEvents'>;

export const SeeAllEventsScreen: React.FC<Props> = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  const { events, setFilterModalVisible } = useApp();
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');

  const title = route.params?.title || 'Events';
  const filterType = route.params?.filterType || 'all';

  const listData = useMemo(() => {
    const base =
      filterType === 'nearby'
        ? events.filter((e) => e.isNearby || !e.isFeatured)
        : events;
    return filterEvents(base, { query });
  }, [events, filterType, query]);

  return (
    <View style={[styles.container, { paddingTop: insets.top + 8 }]}>
      <StatusBar style="dark" />

      <HeaderBar
        title={title}
        onBack={() => navigation.goBack()}
        rightSlot={
          <>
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
          </>
        }
      />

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
