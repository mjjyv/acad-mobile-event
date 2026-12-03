import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ATTENDEE_AVATARS } from '../data/mockData';
import { EventItem } from '../types';
import { COLORS, FONTS, RADIUS, SHADOWS } from '../theme/tokens';

interface UpcomingEventCardProps {
  event: EventItem;
  bookmarked: boolean;
  onPress: () => void;
  onToggleBookmark: () => void;
  style?: ViewStyle;
}

export const UpcomingEventCard: React.FC<UpcomingEventCardProps> = ({
  event,
  bookmarked,
  onPress,
  onToggleBookmark,
  style,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.92}
      onPress={onPress}
      style={[styles.upcomingCard, SHADOWS.card, style]}
    >
      <View style={styles.coverWrap}>
        <Image source={event.image} style={styles.coverImage} resizeMode="cover" />
        {/* Date badge */}
        <View style={styles.dateBadge}>
          <Text style={styles.dateDay}>{event.dateDay}</Text>
          <Text style={styles.dateMonth}>{event.dateMonth}</Text>
        </View>
        {/* Bookmark badge */}
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={onToggleBookmark}
          style={styles.bookmarkBadge}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Ionicons
            name={bookmarked ? 'bookmark' : 'bookmark-outline'}
            size={15}
            color={bookmarked ? COLORS.sports : '#9E9EB8'}
          />
        </TouchableOpacity>
      </View>

      <Text style={styles.upcomingTitle} numberOfLines={1}>
        {event.title}
      </Text>

      <View style={styles.attendeeRow}>
        <View style={styles.avatarStack}>
          {ATTENDEE_AVATARS.map((src, idx) => (
            <Image
              key={idx}
              source={src}
              style={[
                styles.attendeeAvatar,
                { marginLeft: idx === 0 ? 0 : -8, zIndex: 3 - idx },
              ]}
            />
          ))}
        </View>
        <Text style={styles.goingText}>+{event.attendeesCount} Going</Text>
      </View>

      <View style={styles.locationRow}>
        <Ionicons name="location" size={14} color="#8D8D9E" />
        <Text style={styles.locationText} numberOfLines={1}>
          {event.address}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

interface HorizontalEventCardProps {
  event: EventItem;
  onPress: () => void;
  showLocation?: boolean;
  showBookmark?: boolean;
  bookmarked?: boolean;
  onToggleBookmark?: () => void;
  uppercaseDate?: boolean;
  style?: ViewStyle;
}

export const HorizontalEventCard: React.FC<HorizontalEventCardProps> = ({
  event,
  onPress,
  showLocation = true,
  showBookmark = false,
  bookmarked = false,
  onToggleBookmark,
  uppercaseDate = false,
  style,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.92}
      onPress={onPress}
      style={[styles.hCard, SHADOWS.soft, style]}
    >
      <Image source={event.image} style={styles.hImage} resizeMode="cover" />
      <View style={styles.hBody}>
        <View style={styles.hTopRow}>
          <Text style={styles.hDate} numberOfLines={1}>
            {uppercaseDate ? event.dayTimeLine : event.compactDateLine}
          </Text>
          {showBookmark && (
            <TouchableOpacity
              onPress={onToggleBookmark}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Ionicons
                name={bookmarked ? 'bookmark' : 'bookmark-outline'}
                size={18}
                color={bookmarked ? COLORS.sports : COLORS.textMuted}
              />
            </TouchableOpacity>
          )}
        </View>

        <Text style={styles.hTitle} numberOfLines={2}>
          {event.title}
        </Text>

        {showLocation && (
          <View style={styles.hLocationRow}>
            <Ionicons name="location" size={14} color="#B0B1BC" />
            <Text style={styles.hLocationText} numberOfLines={1}>
              {event.address}
            </Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  upcomingCard: {
    width: 237,
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.xl,
    padding: 9,
    marginRight: 16,
    marginVertical: 8,
  },
  coverWrap: {
    width: '100%',
    height: 131,
    borderRadius: 10,
    overflow: 'hidden',
    position: 'relative',
  },
  coverImage: {
    width: '100%',
    height: '100%',
  },
  dateBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    width: 45,
    height: 45,
    borderRadius: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dateDay: {
    fontSize: 16,
    lineHeight: 19,
    fontFamily: FONTS.bold,
    color: COLORS.sports,
  },
  dateMonth: {
    fontSize: 10,
    lineHeight: 12,
    fontFamily: FONTS.medium,
    color: COLORS.sports,
  },
  bookmarkBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 30,
    height: 30,
    borderRadius: 7,
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  upcomingTitle: {
    marginTop: 12,
    marginHorizontal: 5,
    fontSize: 17,
    fontFamily: FONTS.semiBold,
    color: COLORS.textPrimary,
  },
  attendeeRow: {
    marginTop: 9,
    marginHorizontal: 5,
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarStack: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 9,
  },
  attendeeAvatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: COLORS.white,
  },
  goingText: {
    fontSize: 12,
    fontFamily: FONTS.semiBold,
    color: '#3F38DD',
  },
  locationRow: {
    marginTop: 9,
    marginBottom: 4,
    marginHorizontal: 5,
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationText: {
    marginLeft: 5,
    fontSize: 13,
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
    flex: 1,
  },

  // Horizontal card
  hCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 10,
    marginBottom: 14,
  },
  hImage: {
    width: 79,
    height: 92,
    borderRadius: 12,
    backgroundColor: COLORS.surfaceMuted,
  },
  hBody: {
    flex: 1,
    marginLeft: 16,
    justifyContent: 'center',
  },
  hTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  hDate: {
    fontSize: 12,
    fontFamily: FONTS.medium,
    color: COLORS.primary,
    flex: 1,
    marginRight: 8,
  },
  hTitle: {
    fontSize: 15,
    lineHeight: 20,
    fontFamily: FONTS.semiBold,
    color: COLORS.textPrimary,
  },
  hLocationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 7,
  },
  hLocationText: {
    marginLeft: 5,
    fontSize: 13,
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
    flex: 1,
  },
});
