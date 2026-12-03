import React, { useMemo } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { HorizontalEventCard } from '../components/EventCard';
import { PrimaryButton } from '../components/PrimaryButton';
import { useApp } from '../context/AppContext';
import { RootStackParamList } from '../types';
import { COLORS, FONTS } from '../theme/tokens';

type Props = NativeStackScreenProps<RootStackParamList, 'Bookmarks'>;

export const BookmarksScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { events, bookmarkedIds, toggleBookmark, isBookmarked } = useApp();

  const savedEvents = useMemo(
    () => events.filter((e) => bookmarkedIds.includes(e.id)),
    [events, bookmarkedIds]
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top + 8 }]}>
      <StatusBar style="dark" />

      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backBtn}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons name="arrow-back" size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Bookmarks</Text>
      </View>

      {savedEvents.length === 0 ? (
        <View style={styles.emptyBox}>
          <Ionicons name="bookmark-outline" size={56} color="#C7C9D9" />
          <Text style={styles.emptyTitle}>No Saved Events</Text>
          <Text style={styles.emptySub}>
            Tap the bookmark icon on any event to save it here for quick access.
          </Text>
          <PrimaryButton
            title="EXPLORE EVENTS"
            onPress={() => navigation.goBack()}
            style={{ width: '80%', marginTop: 24 }}
          />
        </View>
      ) : (
        <FlatList
          data={savedEvents}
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
              showBookmark
              bookmarked={isBookmarked(item.id)}
              onToggleBookmark={() => toggleBookmark(item.id)}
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
    backgroundColor: '#FCFCFE',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 22,
    paddingBottom: 14,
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
  listContent: {
    paddingHorizontal: 24,
    paddingTop: 6,
  },
  emptyBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 36,
    paddingBottom: 50,
  },
  emptyTitle: {
    marginTop: 18,
    fontSize: 20,
    fontFamily: FONTS.semiBold,
    color: COLORS.textPrimary,
  },
  emptySub: {
    marginTop: 8,
    fontSize: 14,
    lineHeight: 22,
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
});
