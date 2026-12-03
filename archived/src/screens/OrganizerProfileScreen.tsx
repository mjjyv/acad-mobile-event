import React, { useMemo, useState } from 'react';
import {
  Image,
  Modal,
  Pressable,
  ScrollView,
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
import { PrimaryButton } from '../components/PrimaryButton';
import { useApp } from '../context/AppContext';
import { RootStackParamList } from '../types';
import { COLORS, FONTS, RADIUS, SHADOWS } from '../theme/tokens';

type Props = NativeStackScreenProps<RootStackParamList, 'OrganizerProfile'>;

export const OrganizerProfileScreen: React.FC<Props> = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  const {
    organizers,
    events,
    isFollowingOrganizer,
    toggleFollowOrganizer,
    startConversationWithOrganizer,
    addOrganizerReview,
    showToast,
  } = useApp();

  const organizer =
    organizers[route.params.organizerId] ||
    organizers['org-david'] ||
    Object.values(organizers)[0];

  const following = isFollowingOrganizer(organizer.id);

  const [activeTab, setActiveTab] = useState<'about' | 'event' | 'reviews'>('about');
  const [expandedAbout, setExpandedAbout] = useState(false);
  const [reviewModalVisible, setReviewModalVisible] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewText, setReviewText] = useState('');

  const organizerEvents = useMemo(() => {
    const owned = events.filter((e) => e.organizerId === organizer.id);
    return owned.length >= 3 ? owned : events.slice(0, 4);
  }, [events, organizer.id]);

  const handleSubmitReview = () => {
    if (!reviewText.trim()) return;
    addOrganizerReview(organizer.id, reviewRating, reviewText.trim());
    setReviewText('');
    setReviewRating(5);
    setReviewModalVisible(false);
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top + 8 }]}>
      <StatusBar style="dark" />

      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons name="arrow-back" size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => showToast(`Shared ${organizer.name}'s profile`)}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons name="ellipsis-vertical" size={21} color={COLORS.textPrimary} />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: Math.max(insets.bottom, 32) }}
      >
        {/* Centered Avatar & Name */}
        <View style={styles.centerBlock}>
          <Image source={organizer.avatar} style={styles.avatar} />
          <Text style={styles.name}>{organizer.name}</Text>

          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{organizer.followingCount}</Text>
              <Text style={styles.statLabel}>Following</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{organizer.followersCount}</Text>
              <Text style={styles.statLabel}>Followers</Text>
            </View>
          </View>

          {/* Follow & Messages Buttons */}
          <View style={styles.actionRow}>
            <TouchableOpacity
              activeOpacity={0.88}
              onPress={() => toggleFollowOrganizer(organizer.id)}
              style={[
                styles.followBtn,
                SHADOWS.primaryButton,
                following && styles.followingBtn,
              ]}
            >
              <Ionicons
                name={following ? 'checkmark' : 'person-add-outline'}
                size={19}
                color={COLORS.white}
              />
              <Text style={styles.followBtnText}>
                {following ? 'Following' : 'Follow'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => startConversationWithOrganizer(organizer)}
              style={styles.messageBtn}
            >
              <Ionicons name="chatbubble-outline" size={19} color={COLORS.primary} />
              <Text style={styles.messageBtnText}>Messages</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Underline Tabs: ABOUT | EVENT | REVIEWS */}
        <View style={styles.tabsBar}>
          {(
            [
              { key: 'about', label: 'ABOUT' },
              { key: 'event', label: 'EVENT' },
              { key: 'reviews', label: 'REVIEWS' },
            ] as const
          ).map((t) => {
            const active = activeTab === t.key;
            return (
              <TouchableOpacity
                key={t.key}
                activeOpacity={0.8}
                onPress={() => setActiveTab(t.key)}
                style={styles.tabBtn}
              >
                <Text style={[styles.tabLabel, active && styles.tabLabelActive]}>
                  {t.label}
                </Text>
                {active && <View style={styles.tabIndicator} />}
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Tab Body */}
        <View style={styles.tabContent}>
          {activeTab === 'about' && (
            <View>
              <Text
                style={styles.aboutText}
                numberOfLines={expandedAbout ? undefined : 4}
              >
                {organizer.about}
              </Text>
              <TouchableOpacity
                onPress={() => setExpandedAbout((p) => !p)}
                style={styles.readMoreBtn}
              >
                <Text style={styles.readMoreText}>
                  {expandedAbout ? 'Read Less' : 'Read More'}
                </Text>
              </TouchableOpacity>
            </View>
          )}

          {activeTab === 'event' && (
            <View>
              {organizerEvents.map((ev) => (
                <HorizontalEventCard
                  key={ev.id}
                  event={ev}
                  showLocation={false}
                  uppercaseDate
                  onPress={() => navigation.navigate('EventDetails', { eventId: ev.id })}
                />
              ))}
            </View>
          )}

          {activeTab === 'reviews' && (
            <View>
              <TouchableOpacity
                activeOpacity={0.85}
                onPress={() => setReviewModalVisible(true)}
                style={styles.writeReviewBtn}
              >
                <Ionicons name="star-outline" size={16} color={COLORS.primary} />
                <Text style={styles.writeReviewText}>Write a Review</Text>
              </TouchableOpacity>

              {organizer.reviews.map((rev) => (
                <View key={rev.id} style={styles.reviewItem}>
                  <Image source={rev.avatar} style={styles.revAvatar} />
                  <View style={styles.revBody}>
                    <View style={styles.revHeader}>
                      <Text style={styles.revName}>{rev.authorName}</Text>
                      <Text style={styles.revDate}>{rev.date}</Text>
                    </View>
                    <View style={styles.starsRow}>
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Ionicons
                          key={s}
                          name={s <= rev.rating ? 'star' : 'star-outline'}
                          size={15}
                          color={COLORS.starGold}
                        />
                      ))}
                    </View>
                    <Text style={styles.revComment}>{rev.comment}</Text>
                  </View>
                </View>
              ))}
            </View>
          )}
        </View>
      </ScrollView>

      {/* Write Review Modal */}
      <Modal
        visible={reviewModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setReviewModalVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <Pressable
            style={styles.modalDismiss}
            onPress={() => setReviewModalVisible(false)}
          />
          <View
            style={[
              styles.modalSheet,
              { paddingBottom: Math.max(insets.bottom, 22) },
            ]}
          >
            <View style={styles.handle} />
            <Text style={styles.modalTitle}>Review {organizer.name}</Text>

            <View style={styles.ratingPickRow}>
              {[1, 2, 3, 4, 5].map((s) => (
                <TouchableOpacity key={s} onPress={() => setReviewRating(s)}>
                  <Ionicons
                    name={s <= reviewRating ? 'star' : 'star-outline'}
                    size={32}
                    color={COLORS.starGold}
                  />
                </TouchableOpacity>
              ))}
            </View>

            <TextInput
              value={reviewText}
              onChangeText={setReviewText}
              multiline
              numberOfLines={3}
              placeholder="Share your experience at their events..."
              placeholderTextColor={COLORS.textMuted}
              style={styles.reviewInput}
            />

            <PrimaryButton title="SUBMIT REVIEW" onPress={handleSubmitReview} />
          </View>
        </View>
      </Modal>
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
    paddingBottom: 10,
  },
  centerBlock: {
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 10,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: COLORS.surfaceMuted,
  },
  name: {
    marginTop: 18,
    fontSize: 24,
    fontFamily: FONTS.medium,
    color: COLORS.textPrimary,
  },
  statsRow: {
    marginTop: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 24,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 16,
    fontFamily: FONTS.semiBold,
    color: COLORS.textPrimary,
  },
  statLabel: {
    marginTop: 4,
    fontSize: 14,
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
  },
  statDivider: {
    width: 1,
    height: 32,
    backgroundColor: '#DCDCE4',
  },
  actionRow: {
    marginTop: 22,
    flexDirection: 'row',
    width: '100%',
    gap: 16,
  },
  followBtn: {
    flex: 1,
    height: 50,
    borderRadius: 11,
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  followingBtn: {
    backgroundColor: '#3D56F0',
  },
  followBtnText: {
    marginLeft: 8,
    fontSize: 16,
    fontFamily: FONTS.regular,
    color: COLORS.white,
  },
  messageBtn: {
    flex: 1,
    height: 50,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    backgroundColor: COLORS.white,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  messageBtnText: {
    marginLeft: 8,
    fontSize: 16,
    fontFamily: FONTS.regular,
    color: COLORS.primary,
  },
  tabsBar: {
    marginTop: 28,
    paddingHorizontal: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  tabBtn: {
    alignItems: 'center',
    paddingBottom: 8,
    paddingHorizontal: 6,
  },
  tabLabel: {
    fontSize: 16,
    fontFamily: FONTS.medium,
    color: COLORS.textSecondary,
    letterSpacing: 0.3,
  },
  tabLabelActive: {
    color: COLORS.primary,
  },
  tabIndicator: {
    marginTop: 8,
    width: 58,
    height: 3,
    borderRadius: 2,
    backgroundColor: COLORS.primary,
  },
  tabContent: {
    paddingHorizontal: 24,
    paddingTop: 20,
  },
  aboutText: {
    fontSize: 16,
    lineHeight: 26,
    fontFamily: FONTS.regular,
    color: '#3C3E56',
  },
  readMoreBtn: {
    marginTop: 6,
    alignSelf: 'flex-start',
  },
  readMoreText: {
    fontSize: 15,
    fontFamily: FONTS.medium,
    color: COLORS.primary,
  },
  writeReviewBtn: {
    alignSelf: 'flex-end',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.primarySoft,
    marginBottom: 16,
  },
  writeReviewText: {
    marginLeft: 6,
    fontSize: 12,
    fontFamily: FONTS.semiBold,
    color: COLORS.primary,
  },
  reviewItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 22,
  },
  revAvatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: COLORS.surfaceMuted,
  },
  revBody: {
    flex: 1,
    marginLeft: 14,
  },
  revHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  revName: {
    fontSize: 18,
    fontFamily: FONTS.medium,
    color: COLORS.textPrimary,
  },
  revDate: {
    fontSize: 15,
    fontFamily: FONTS.regular,
    color: '#ADAFBB',
  },
  starsRow: {
    flexDirection: 'row',
    gap: 4,
    marginTop: 5,
    marginBottom: 8,
  },
  revComment: {
    fontSize: 15,
    lineHeight: 24,
    fontFamily: FONTS.regular,
    color: '#3A3A4A',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: COLORS.backdrop,
    justifyContent: 'flex-end',
  },
  modalDismiss: {
    flex: 1,
  },
  modalSheet: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 34,
    borderTopRightRadius: 34,
    paddingHorizontal: 24,
    paddingTop: 12,
  },
  handle: {
    alignSelf: 'center',
    width: 30,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#D8D8E0',
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 20,
    fontFamily: FONTS.semiBold,
    color: COLORS.textPrimary,
    marginBottom: 16,
  },
  ratingPickRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    marginBottom: 18,
  },
  reviewInput: {
    height: 96,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 14,
    fontSize: 14,
    fontFamily: FONTS.regular,
    color: COLORS.textPrimary,
    textAlignVertical: 'top',
    marginBottom: 18,
  },
});
