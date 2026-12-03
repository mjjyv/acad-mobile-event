import React, { useState } from 'react';
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { EmptyNotificationIllustration } from '../components/Illustrations';
import { useApp } from '../context/AppContext';
import { RootStackParamList } from '../types';
import { COLORS, FONTS, RADIUS, SHADOWS } from '../theme/tokens';

type Props = NativeStackScreenProps<RootStackParamList, 'Notifications'>;

export const NotificationsScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const {
    notifications,
    respondToNotification,
    clearNotifications,
    restoreNotifications,
    markAllNotificationsRead,
  } = useApp();

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <View style={[styles.container, { paddingTop: insets.top + 8 }]}>
      <StatusBar style="dark" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backBtn}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Ionicons name="arrow-back" size={24} color={COLORS.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Notification</Text>
        </View>

        <TouchableOpacity
          onPress={() => setMenuOpen((p) => !p)}
          style={styles.menuBtn}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons name="ellipsis-vertical" size={21} color={COLORS.textPrimary} />
        </TouchableOpacity>
      </View>

      {menuOpen && (
        <View style={[styles.dropdown, SHADOWS.floating]}>
          <TouchableOpacity
            onPress={() => {
              markAllNotificationsRead();
              setMenuOpen(false);
            }}
            style={styles.dropdownItem}
          >
            <Text style={styles.dropdownText}>Mark all as read</Text>
          </TouchableOpacity>
          {notifications.length > 0 ? (
            <TouchableOpacity
              onPress={() => {
                clearNotifications();
                setMenuOpen(false);
              }}
              style={styles.dropdownItem}
            >
              <Text style={[styles.dropdownText, { color: COLORS.danger }]}>
                Clear all (Preview empty)
              </Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              onPress={() => {
                restoreNotifications();
                setMenuOpen(false);
              }}
              style={styles.dropdownItem}
            >
              <Text style={[styles.dropdownText, { color: COLORS.primary }]}>
                Restore sample notifications
              </Text>
            </TouchableOpacity>
          )}
        </View>
      )}

      {notifications.length === 0 ? (
        <View style={styles.emptyWrap}>
          <EmptyNotificationIllustration size={188} />
          <Text style={styles.emptyTitle}>No Notifications!</Text>
          <Text style={styles.emptySub}>
            You’re all caught up. Event invites, organizer updates, and reminders will
            show up here.
          </Text>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={restoreNotifications}
            style={styles.restoreBtn}
          >
            <Text style={styles.restoreText}>Restore Notifications</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={notifications}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.listContent,
            { paddingBottom: Math.max(insets.bottom, 24) },
          ]}
          renderItem={({ item }) => (
            <TouchableOpacity
              activeOpacity={item.eventId ? 0.8 : 1}
              onPress={() => {
                if (item.eventId) {
                  navigation.navigate('EventDetails', { eventId: item.eventId });
                }
              }}
              style={styles.row}
            >
              <Image source={item.avatar} style={styles.avatar} />

              <View style={styles.body}>
                <View style={styles.topRow}>
                  <Text style={styles.messageText}>
                    <Text style={styles.actorName}>{item.actorName} </Text>
                    {item.actionText}
                    {item.eventTitle ? ` ${item.eventTitle}` : ''}
                  </Text>
                  <Text style={styles.timeText}>{item.timeLabel}</Text>
                </View>

                {item.type === 'invite' && (
                  <View style={styles.actionRow}>
                    {item.status === 'pending' ? (
                      <>
                        <TouchableOpacity
                          activeOpacity={0.85}
                          onPress={() => respondToNotification(item.id, 'rejected')}
                          style={styles.rejectBtn}
                        >
                          <Text style={styles.rejectText}>Reject</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                          activeOpacity={0.85}
                          onPress={() => respondToNotification(item.id, 'accepted')}
                          style={styles.acceptBtn}
                        >
                          <Text style={styles.acceptText}>Accept</Text>
                        </TouchableOpacity>
                      </>
                    ) : (
                      <View
                        style={[
                          styles.statusBadge,
                          item.status === 'accepted'
                            ? styles.statusAccepted
                            : styles.statusRejected,
                        ]}
                      >
                        <Text
                          style={[
                            styles.statusText,
                            item.status === 'accepted'
                              ? { color: COLORS.success }
                              : { color: COLORS.textSecondary },
                          ]}
                        >
                          {item.status === 'accepted' ? 'Accepted' : 'Declined'}
                        </Text>
                      </View>
                    )}
                  </View>
                )}
              </View>
            </TouchableOpacity>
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
  menuBtn: {
    padding: 4,
  },
  dropdown: {
    position: 'absolute',
    top: 90,
    right: 22,
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    zIndex: 50,
    minWidth: 195,
  },
  dropdownItem: {
    paddingHorizontal: 16,
    paddingVertical: 13,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.borderLight,
  },
  dropdownText: {
    fontSize: 14,
    fontFamily: FONTS.medium,
    color: COLORS.textPrimary,
  },
  listContent: {
    paddingHorizontal: 24,
    paddingTop: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 22,
  },
  avatar: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: COLORS.surfaceMuted,
  },
  body: {
    flex: 1,
    marginLeft: 14,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  messageText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 21,
    fontFamily: FONTS.regular,
    color: '#3C3E56',
    marginRight: 10,
  },
  actorName: {
    fontFamily: FONTS.semiBold,
    color: COLORS.textPrimary,
  },
  timeText: {
    fontSize: 12,
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
  },
  rejectBtn: {
    width: 96,
    height: 36,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rejectText: {
    fontSize: 14,
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
  },
  acceptBtn: {
    width: 96,
    height: 36,
    borderRadius: 6,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  acceptText: {
    fontSize: 14,
    fontFamily: FONTS.medium,
    color: COLORS.white,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 6,
  },
  statusAccepted: {
    backgroundColor: '#E8FAF3',
  },
  statusRejected: {
    backgroundColor: COLORS.surfaceMuted,
  },
  statusText: {
    fontSize: 12,
    fontFamily: FONTS.medium,
  },
  emptyWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 38,
    paddingBottom: 60,
  },
  emptyTitle: {
    marginTop: 22,
    fontSize: 20,
    fontFamily: FONTS.semiBold,
    color: '#2F364E',
  },
  emptySub: {
    marginTop: 12,
    fontSize: 15,
    lineHeight: 24,
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  restoreBtn: {
    marginTop: 24,
    paddingHorizontal: 20,
    paddingVertical: 11,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.primarySoft,
  },
  restoreText: {
    fontSize: 14,
    fontFamily: FONTS.semiBold,
    color: COLORS.primary,
  },
});
