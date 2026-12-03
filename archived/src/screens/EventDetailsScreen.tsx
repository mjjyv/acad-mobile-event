import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ATTENDEE_AVATARS } from '../data/mockData';
import { PrimaryButton } from '../components/PrimaryButton';
import { TicketModal } from '../components/TicketModal';
import { useApp } from '../context/AppContext';
import { RootStackParamList } from '../types';
import { COLORS, FONTS, RADIUS, SHADOWS } from '../theme/tokens';

type Props = NativeStackScreenProps<RootStackParamList, 'EventDetails'>;

export const EventDetailsScreen: React.FC<Props> = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  const {
    events,
    organizers,
    isBookmarked,
    toggleBookmark,
    isFollowingOrganizer,
    toggleFollowOrganizer,
    setInviteModalVisible,
    setShareEvent,
  } = useApp();

  const [expandedAbout, setExpandedAbout] = useState(false);
  const [ticketModalVisible, setTicketModalVisible] = useState(false);

  const event = events.find((e) => e.id === route.params.eventId) || events[0];
  const organizer = organizers[event.organizerId] || Object.values(organizers)[0];
  const bookmarked = isBookmarked(event.id);
  const following = isFollowingOrganizer(organizer.id);

  return (
    <View style={styles.root}>
      <StatusBar style="light" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 + insets.bottom }}
        bounces={false}
      >
        {/* Cover Image Header */}
        <View style={styles.coverWrap}>
          <Image
            source={event.coverImage || event.image}
            style={styles.coverImage}
            resizeMode="cover"
          />
          <LinearGradient
            colors={['rgba(0,0,0,0.55)', 'rgba(0,0,0,0.18)', 'rgba(0,0,0,0.35)']}
            style={StyleSheet.absoluteFillObject}
          />

          <View style={[styles.headerBar, { top: insets.top + 8 }]}>
            <View style={styles.headerLeft}>
              <TouchableOpacity
                onPress={() => navigation.goBack()}
                style={styles.backBtn}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                <Ionicons name="arrow-back" size={24} color={COLORS.white} />
              </TouchableOpacity>
              <Text style={styles.headerTitle}>Event Details</Text>
            </View>

            <View style={styles.headerRight}>
              <TouchableOpacity
                activeOpacity={0.85}
                onPress={() => setShareEvent(event)}
                style={styles.glassBtn}
              >
                <Ionicons name="share-social-outline" size={18} color={COLORS.white} />
              </TouchableOpacity>
              <TouchableOpacity
                activeOpacity={0.85}
                onPress={() => toggleBookmark(event.id)}
                style={styles.glassBtn}
              >
                <Ionicons
                  name={bookmarked ? 'bookmark' : 'bookmark-outline'}
                  size={18}
                  color={COLORS.white}
                />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Floating Attendees & Invite Pill */}
        <View style={[styles.goingPill, SHADOWS.floating]}>
          <View style={styles.avatarStack}>
            {ATTENDEE_AVATARS.map((src, idx) => (
              <Image
                key={idx}
                source={src}
                style={[
                  styles.attendeeAvatar,
                  { marginLeft: idx === 0 ? 0 : -11, zIndex: 3 - idx },
                ]}
              />
            ))}
          </View>
          <Text style={styles.goingCount}>+{event.attendeesCount} Going</Text>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => setInviteModalVisible(true)}
            style={styles.inviteBtn}
          >
            <Text style={styles.inviteText}>Invite</Text>
          </TouchableOpacity>
        </View>

        {/* Main Content */}
        <View style={styles.content}>
          <Text style={styles.title}>{event.title}</Text>

          {/* Date Row */}
          <View style={styles.infoRow}>
            <View style={styles.infoIconBox}>
              <Ionicons name="calendar" size={22} color={COLORS.primary} />
            </View>
            <View style={styles.infoTextWrap}>
              <Text style={styles.infoPrimary}>{event.fullDate}</Text>
              <Text style={styles.infoSecondary}>{event.timeRange}</Text>
            </View>
          </View>

          {/* Location Row (tappable to jump to Map) */}
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() =>
              navigation.navigate('MainTabs', {
                screen: 'Map',
                params: { focusEventId: event.id },
              })
            }
            style={styles.infoRow}
          >
            <View style={styles.infoIconBox}>
              <Ionicons name="location" size={22} color={COLORS.primary} />
            </View>
            <View style={styles.infoTextWrap}>
              <Text style={styles.infoPrimary}>{event.venueName}</Text>
              <Text style={styles.infoSecondary}>{event.address}</Text>
            </View>
          </TouchableOpacity>

          {/* Organizer Row */}
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() =>
              navigation.navigate('OrganizerProfile', { organizerId: organizer.id })
            }
            style={styles.organizerRow}
          >
            <Image source={organizer.avatar} style={styles.organizerAvatar} />
            <View style={styles.infoTextWrap}>
              <Text style={styles.organizerName}>{organizer.name}</Text>
              <Text style={styles.organizerRole}>{organizer.role}</Text>
            </View>
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => toggleFollowOrganizer(organizer.id)}
              style={[
                styles.followBtn,
                following && styles.followBtnActive,
              ]}
            >
              <Text
                style={[
                  styles.followText,
                  following && styles.followTextActive,
                ]}
              >
                {following ? 'Following' : 'Follow'}
              </Text>
            </TouchableOpacity>
          </TouchableOpacity>

          {/* About Event */}
          <Text style={styles.aboutHeading}>About Event</Text>
          <Text
            style={styles.aboutBody}
            numberOfLines={expandedAbout ? undefined : 4}
          >
            {event.about}
          </Text>
          <TouchableOpacity
            onPress={() => setExpandedAbout((prev) => !prev)}
            style={styles.readMoreBtn}
          >
            <Text style={styles.readMoreText}>
              {expandedAbout ? 'Read Less' : 'Read More'}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Bottom Sticky Fade + CTA */}
      <LinearGradient
        colors={['rgba(255,255,255,0)', 'rgba(255,255,255,0.92)', '#FFFFFF']}
        style={[
          styles.stickyFooter,
          { paddingBottom: Math.max(insets.bottom, 18) },
        ]}
        pointerEvents="box-none"
      >
        <PrimaryButton
          title={`BUY TICKET $${event.price}`}
          onPress={() => setTicketModalVisible(true)}
        />
      </LinearGradient>

      <TicketModal
        event={event}
        visible={ticketModalVisible}
        onClose={() => setTicketModalVisible(false)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  coverWrap: {
    height: 244,
    width: '100%',
    position: 'relative',
  },
  coverImage: {
    width: '100%',
    height: '100%',
  },
  headerBar: {
    position: 'absolute',
    left: 20,
    right: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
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
    fontSize: 22,
    fontFamily: FONTS.medium,
    color: COLORS.white,
  },
  headerRight: {
    flexDirection: 'row',
    gap: 10,
  },
  glassBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.28)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  goingPill: {
    marginTop: -30,
    marginHorizontal: 38,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.white,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  avatarStack: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  attendeeAvatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 2,
    borderColor: COLORS.white,
  },
  goingCount: {
    fontSize: 14,
    fontFamily: FONTS.semiBold,
    color: '#3F38DD',
  },
  inviteBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 7,
  },
  inviteText: {
    fontSize: 12,
    fontFamily: FONTS.medium,
    color: COLORS.white,
  },
  content: {
    paddingHorizontal: 24,
    paddingTop: 22,
  },
  title: {
    fontSize: 32,
    lineHeight: 42,
    fontFamily: FONTS.medium,
    color: COLORS.textPrimary,
    marginBottom: 22,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },
  infoIconBox: {
    width: 48,
    height: 48,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoTextWrap: {
    flex: 1,
    marginLeft: 14,
  },
  infoPrimary: {
    fontSize: 16,
    fontFamily: FONTS.medium,
    color: COLORS.textPrimary,
  },
  infoSecondary: {
    marginTop: 4,
    fontSize: 13,
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
  },
  organizerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    marginBottom: 26,
  },
  organizerAvatar: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surfaceMuted,
  },
  organizerName: {
    fontSize: 15,
    fontFamily: FONTS.medium,
    color: '#0D0C26',
  },
  organizerRole: {
    marginTop: 2,
    fontSize: 12,
    fontFamily: FONTS.regular,
    color: '#706E8F',
  },
  followBtn: {
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 7,
  },
  followBtnActive: {
    backgroundColor: COLORS.primary,
  },
  followText: {
    fontSize: 12,
    fontFamily: FONTS.medium,
    color: COLORS.primary,
  },
  followTextActive: {
    color: COLORS.white,
  },
  aboutHeading: {
    fontSize: 18,
    fontFamily: FONTS.semiBold,
    color: COLORS.textPrimary,
    marginBottom: 10,
  },
  aboutBody: {
    fontSize: 16,
    lineHeight: 28,
    fontFamily: FONTS.regular,
    color: '#3A3A4A',
  },
  readMoreBtn: {
    marginTop: 4,
    alignSelf: 'flex-start',
  },
  readMoreText: {
    fontSize: 15,
    fontFamily: FONTS.medium,
    color: COLORS.primary,
  },
  stickyFooter: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 36,
    paddingTop: 32,
  },
});
