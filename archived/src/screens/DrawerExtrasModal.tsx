import React, { useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CrownIcon } from '../components/Illustrations';
import { PrimaryButton } from '../components/PrimaryButton';
import { useApp } from '../context/AppContext';
import { COLORS, FONTS, RADIUS } from '../theme/tokens';

const FAQS = [
  {
    q: 'How do I book tickets on EventHub?',
    a: 'Open any event, tap BUY TICKET at the bottom, choose your ticket tier and quantity, and confirm your booking.',
  },
  {
    q: 'Can I invite friends to an event?',
    a: 'Yes! Tap the Invite button on the Event Details card or the Invite banner on Home to pick friends and send instant invites.',
  },
  {
    q: 'How does the interactive event map work?',
    a: 'Open the Map tab to browse events by location, filter by category, or tap the GPS locate icon to center around your current position.',
  },
];

export const DrawerExtrasModal: React.FC = () => {
  const insets = useSafeAreaInsets();
  const {
    drawerModal,
    setDrawerModal,
    messages,
    activeChatThreadId,
    setActiveChatThreadId,
    sendMessageToThread,
    showToast,
  } = useApp();

  const [chatInput, setChatInput] = useState('');
  const [contactMsg, setContactMsg] = useState('');
  const [pushEnabled, setPushEnabled] = useState(true);
  const [nearbyAlerts, setNearbyAlerts] = useState(true);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  if (!drawerModal) return null;

  const closeModal = () => {
    setActiveChatThreadId(null);
    setDrawerModal(null);
  };

  const activeThread = messages.find((m) => m.id === activeChatThreadId);

  const handleSendChat = () => {
    if (!activeThread || !chatInput.trim()) return;
    sendMessageToThread(activeThread.id, chatInput);
    setChatInput('');
  };

  return (
    <Modal
      visible={!!drawerModal}
      transparent
      animationType="slide"
      onRequestClose={closeModal}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.backdrop}
      >
        <Pressable style={styles.dismiss} onPress={closeModal} />
        <View style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, 20) }]}>
          <View style={styles.handle} />

          {/* MESSAGES */}
          {drawerModal === 'messages' && (
            <>
              <View style={styles.header}>
                <View style={styles.row}>
                  {activeThread && (
                    <TouchableOpacity
                      onPress={() => setActiveChatThreadId(null)}
                      style={{ marginRight: 10 }}
                    >
                      <Ionicons name="arrow-back" size={22} color={COLORS.textPrimary} />
                    </TouchableOpacity>
                  )}
                  <Text style={styles.title}>
                    {activeThread ? activeThread.senderName : 'Messages'}
                  </Text>
                </View>
                <TouchableOpacity onPress={closeModal}>
                  <Ionicons name="close" size={24} color={COLORS.textSecondary} />
                </TouchableOpacity>
              </View>

              {activeThread ? (
                <View style={styles.chatContainer}>
                  <ScrollView
                    showsVerticalScrollIndicator={false}
                    style={styles.chatList}
                  >
                    {activeThread.messages.map((m) => (
                      <View
                        key={m.id}
                        style={[
                          styles.bubble,
                          m.fromMe ? styles.bubbleMe : styles.bubbleThem,
                        ]}
                      >
                        <Text
                          style={[
                            styles.bubbleText,
                            m.fromMe && { color: COLORS.white },
                          ]}
                        >
                          {m.text}
                        </Text>
                        <Text
                          style={[
                            styles.bubbleTime,
                            m.fromMe && { color: 'rgba(255,255,255,0.72)' },
                          ]}
                        >
                          {m.time}
                        </Text>
                      </View>
                    ))}
                  </ScrollView>

                  <View style={styles.chatInputRow}>
                    <TextInput
                      value={chatInput}
                      onChangeText={setChatInput}
                      placeholder="Write a message..."
                      placeholderTextColor={COLORS.textMuted}
                      style={styles.chatTextInput}
                    />
                    <TouchableOpacity onPress={handleSendChat} style={styles.sendBtn}>
                      <Ionicons name="send" size={18} color={COLORS.white} />
                    </TouchableOpacity>
                  </View>
                </View>
              ) : (
                <ScrollView showsVerticalScrollIndicator={false}>
                  {messages.map((thread) => (
                    <TouchableOpacity
                      key={thread.id}
                      onPress={() => setActiveChatThreadId(thread.id)}
                      style={styles.threadRow}
                    >
                      <Image source={thread.avatar} style={styles.threadAvatar} />
                      <View style={styles.threadInfo}>
                        <View style={styles.threadTop}>
                          <Text style={styles.threadName}>{thread.senderName}</Text>
                          <Text style={styles.threadTime}>{thread.time}</Text>
                        </View>
                        <Text style={styles.threadLast} numberOfLines={1}>
                          {thread.lastMessage}
                        </Text>
                      </View>
                      {thread.unreadCount > 0 && (
                        <View style={styles.unreadDot}>
                          <Text style={styles.unreadDotText}>{thread.unreadCount}</Text>
                        </View>
                      )}
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              )}
            </>
          )}

          {/* CONTACT US */}
          {drawerModal === 'contact' && (
            <>
              <View style={styles.header}>
                <Text style={styles.title}>Contact Us</Text>
                <TouchableOpacity onPress={closeModal}>
                  <Ionicons name="close" size={24} color={COLORS.textSecondary} />
                </TouchableOpacity>
              </View>
              <Text style={styles.desc}>
                Have a question about an event or organizer? Send our support team a
                note anytime.
              </Text>
              <TextInput
                value={contactMsg}
                onChangeText={setContactMsg}
                multiline
                numberOfLines={4}
                placeholder="Write your message..."
                placeholderTextColor={COLORS.textMuted}
                style={styles.textArea}
              />
              <PrimaryButton
                title="SEND MESSAGE"
                onPress={() => {
                  setContactMsg('');
                  closeModal();
                  showToast('Support message sent!');
                }}
              />
            </>
          )}

          {/* SETTINGS */}
          {drawerModal === 'settings' && (
            <>
              <View style={styles.header}>
                <Text style={styles.title}>Settings</Text>
                <TouchableOpacity onPress={closeModal}>
                  <Ionicons name="close" size={24} color={COLORS.textSecondary} />
                </TouchableOpacity>
              </View>
              <View style={styles.settingRow}>
                <View>
                  <Text style={styles.settingTitle}>Push Notifications</Text>
                  <Text style={styles.settingSub}>
                    Event reminders & invite alerts
                  </Text>
                </View>
                <Switch
                  value={pushEnabled}
                  onValueChange={setPushEnabled}
                  trackColor={{ true: COLORS.primary }}
                />
              </View>
              <View style={styles.settingRow}>
                <View>
                  <Text style={styles.settingTitle}>Nearby Event Alerts</Text>
                  <Text style={styles.settingSub}>
                    Discover pop-up events near your GPS
                  </Text>
                </View>
                <Switch
                  value={nearbyAlerts}
                  onValueChange={setNearbyAlerts}
                  trackColor={{ true: COLORS.primary }}
                />
              </View>
            </>
          )}

          {/* HELPS & FAQS */}
          {drawerModal === 'help' && (
            <>
              <View style={styles.header}>
                <Text style={styles.title}>Helps & FAQs</Text>
                <TouchableOpacity onPress={closeModal}>
                  <Ionicons name="close" size={24} color={COLORS.textSecondary} />
                </TouchableOpacity>
              </View>
              <ScrollView showsVerticalScrollIndicator={false}>
                {FAQS.map((faq, idx) => {
                  const open = openFaqIdx === idx;
                  return (
                    <TouchableOpacity
                      key={idx}
                      onPress={() => setOpenFaqIdx(open ? null : idx)}
                      style={styles.faqCard}
                    >
                      <View style={styles.faqHeader}>
                        <Text style={styles.faqQ}>{faq.q}</Text>
                        <Ionicons
                          name={open ? 'chevron-up' : 'chevron-down'}
                          size={18}
                          color={COLORS.primary}
                        />
                      </View>
                      {open && <Text style={styles.faqA}>{faq.a}</Text>}
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>
            </>
          )}

          {/* UPGRADE PRO */}
          {drawerModal === 'upgrade' && (
            <>
              <View style={styles.header}>
                <View style={styles.row}>
                  <CrownIcon size={24} color={COLORS.accentCyanText} />
                  <Text style={[styles.title, { marginLeft: 10 }]}>EventHub Pro</Text>
                </View>
                <TouchableOpacity onPress={closeModal}>
                  <Ionicons name="close" size={24} color={COLORS.textSecondary} />
                </TouchableOpacity>
              </View>

              <View style={styles.proCard}>
                <Text style={styles.proPrice}>$9.99 / month</Text>
                <Text style={styles.proFeature}>• Zero booking fees on all tickets</Text>
                <Text style={styles.proFeature}>• Early access to VIP & backstage passes</Text>
                <Text style={styles.proFeature}>• Unlimited event publishing & analytics</Text>
              </View>

              <PrimaryButton
                title="START 7-DAY FREE TRIAL"
                onPress={() => {
                  closeModal();
                  showToast('EventHub Pro trial activated!');
                }}
              />
            </>
          )}
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: COLORS.backdrop,
    justifyContent: 'flex-end',
  },
  dismiss: {
    flex: 1,
  },
  sheet: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 34,
    borderTopRightRadius: 34,
    paddingHorizontal: 24,
    paddingTop: 12,
    maxHeight: '78%',
  },
  handle: {
    alignSelf: 'center',
    width: 30,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#D8D8E0',
    marginBottom: 14,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    fontSize: 22,
    fontFamily: FONTS.semiBold,
    color: COLORS.textPrimary,
  },
  desc: {
    fontSize: 14,
    lineHeight: 22,
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
    marginBottom: 14,
  },
  textArea: {
    height: 110,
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
  threadRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.borderLight,
  },
  threadAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  threadInfo: {
    flex: 1,
    marginLeft: 14,
  },
  threadTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  threadName: {
    fontSize: 16,
    fontFamily: FONTS.semiBold,
    color: COLORS.textPrimary,
  },
  threadTime: {
    fontSize: 12,
    fontFamily: FONTS.regular,
    color: COLORS.textMuted,
  },
  threadLast: {
    marginTop: 3,
    fontSize: 13,
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
  },
  unreadDot: {
    marginLeft: 10,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: COLORS.badgeOrange,
    alignItems: 'center',
    justifyContent: 'center',
  },
  unreadDotText: {
    fontSize: 11,
    fontFamily: FONTS.bold,
    color: COLORS.white,
  },
  chatContainer: {
    height: 330,
  },
  chatList: {
    flex: 1,
    marginBottom: 12,
  },
  bubble: {
    maxWidth: '80%',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 14,
    marginBottom: 10,
  },
  bubbleMe: {
    alignSelf: 'flex-end',
    backgroundColor: COLORS.primary,
  },
  bubbleThem: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.surfaceMuted,
  },
  bubbleText: {
    fontSize: 14,
    fontFamily: FONTS.regular,
    color: COLORS.textPrimary,
  },
  bubbleTime: {
    marginTop: 4,
    fontSize: 10,
    fontFamily: FONTS.regular,
    color: COLORS.textMuted,
    alignSelf: 'flex-end',
  },
  chatInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  chatTextInput: {
    flex: 1,
    height: 46,
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 16,
    fontSize: 14,
    fontFamily: FONTS.regular,
    color: COLORS.textPrimary,
  },
  sendBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.borderLight,
  },
  settingTitle: {
    fontSize: 16,
    fontFamily: FONTS.medium,
    color: COLORS.textPrimary,
  },
  settingSub: {
    marginTop: 2,
    fontSize: 13,
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
  },
  faqCard: {
    padding: 14,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surfaceLight,
    marginBottom: 10,
  },
  faqHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  faqQ: {
    flex: 1,
    marginRight: 10,
    fontSize: 14,
    fontFamily: FONTS.semiBold,
    color: COLORS.textPrimary,
  },
  faqA: {
    marginTop: 8,
    fontSize: 13,
    lineHeight: 20,
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
  },
  proCard: {
    padding: 18,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.accentCyanSoft,
    marginBottom: 18,
  },
  proPrice: {
    fontSize: 22,
    fontFamily: FONTS.bold,
    color: COLORS.primary,
    marginBottom: 10,
  },
  proFeature: {
    fontSize: 14,
    lineHeight: 24,
    fontFamily: FONTS.medium,
    color: COLORS.textPrimary,
  },
});
