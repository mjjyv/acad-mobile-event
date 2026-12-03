import React from 'react';
import { Platform, Share, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import { useApp } from '../context/AppContext';
import { COLORS, FONTS, RADIUS } from '../theme/tokens';
import { BottomSheetModal } from './BottomSheetModal';
import { InstagramLogo, MessengerLogo } from './BrandLogo';

export const ShareModal: React.FC = () => {
  const { shareEvent, setShareEvent, showToast } = useApp();

  if (!shareEvent) return null;

  const eventUrl = `https://eventhub.app/events/${shareEvent.id}`;
  const shareText = `Check out "${shareEvent.title}" at ${shareEvent.venueName} on EventHub! ${eventUrl}`;

  const handleCopy = async () => {
    await Clipboard.setStringAsync(`${shareEvent.title} — ${eventUrl}`);
    setShareEvent(null);
    showToast('Event link copied to clipboard!');
  };

  const handleNativeShare = async (channelName: string) => {
    setShareEvent(null);
    if (Platform.OS === 'web') {
      try {
        if (typeof navigator !== 'undefined' && navigator.share) {
          await navigator.share({ title: shareEvent.title, text: shareText, url: eventUrl });
          return;
        }
      } catch {
        // Fallback to clipboard copy on desktop browsers
      }
      await Clipboard.setStringAsync(shareText);
      showToast(`Link copied for ${channelName}!`);
      return;
    }

    try {
      await Share.share({
        title: shareEvent.title,
        message: shareText,
      });
    } catch {
      showToast(`Shared via ${channelName}`);
    }
  };

  const channels = [
    {
      key: 'copy',
      label: 'Copy Link',
      onPress: handleCopy,
      renderIcon: () => (
        <View style={[styles.iconBox, { backgroundColor: '#F0ECED' }]}>
          <Ionicons name="copy" size={22} color="#8D8D96" />
        </View>
      ),
    },
    {
      key: 'whatsapp',
      label: 'WhatsApp',
      onPress: () => handleNativeShare('WhatsApp'),
      renderIcon: () => (
        <View style={[styles.iconBox, { backgroundColor: '#25D366' }]}>
          <Ionicons name="logo-whatsapp" size={24} color={COLORS.white} />
        </View>
      ),
    },
    {
      key: 'facebook',
      label: 'Facebook',
      onPress: () => handleNativeShare('Facebook'),
      renderIcon: () => (
        <View style={[styles.iconBox, { backgroundColor: '#1877F2' }]}>
          <Ionicons name="logo-facebook" size={24} color={COLORS.white} />
        </View>
      ),
    },
    {
      key: 'messenger',
      label: 'Messenger',
      onPress: () => handleNativeShare('Messenger'),
      renderIcon: () => <MessengerLogo size={44} />,
    },
    {
      key: 'twitter',
      label: 'Twitter',
      onPress: () => handleNativeShare('Twitter'),
      renderIcon: () => (
        <View style={[styles.iconBox, { backgroundColor: '#1DA1F2' }]}>
          <Ionicons name="logo-twitter" size={22} color={COLORS.white} />
        </View>
      ),
    },
    {
      key: 'instagram',
      label: 'Instagram',
      onPress: () => handleNativeShare('Instagram'),
      renderIcon: () => <InstagramLogo size={44} />,
    },
    {
      key: 'skype',
      label: 'Skype',
      onPress: () => handleNativeShare('Skype'),
      renderIcon: () => (
        <View style={[styles.iconBox, { backgroundColor: '#00AFF0' }]}>
          <Ionicons name="logo-skype" size={24} color={COLORS.white} />
        </View>
      ),
    },
    {
      key: 'message',
      label: 'Message',
      onPress: () => handleNativeShare('Messages'),
      renderIcon: () => (
        <View style={[styles.iconBox, { backgroundColor: '#34C759' }]}>
          <Ionicons name="chatbubble" size={22} color={COLORS.white} />
        </View>
      ),
    },
  ];

  return (
    <BottomSheetModal visible={!!shareEvent} onClose={() => setShareEvent(null)}>
      <Text style={styles.title}>Share with friends</Text>

      <View style={styles.grid}>
        {channels.map((c) => (
          <TouchableOpacity
            key={c.key}
            activeOpacity={0.8}
            onPress={c.onPress}
            style={styles.gridItem}
          >
            {c.renderIcon()}
            <Text style={styles.channelLabel}>{c.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity
        activeOpacity={0.85}
        onPress={() => setShareEvent(null)}
        style={styles.cancelBtn}
      >
        <Text style={styles.cancelText}>CANCEL</Text>
      </TouchableOpacity>
    </BottomSheetModal>
  );
};

const styles = StyleSheet.create({
  title: {
    fontSize: 24,
    fontFamily: FONTS.medium,
    color: COLORS.textPrimary,
    marginBottom: 22,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gridItem: {
    width: '24%',
    alignItems: 'center',
    marginBottom: 22,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  channelLabel: {
    marginTop: 8,
    fontSize: 13,
    fontFamily: FONTS.regular,
    color: '#363645',
    textAlign: 'center',
  },
  cancelBtn: {
    marginTop: 6,
    height: 56,
    borderRadius: RADIUS.lg,
    backgroundColor: '#EEEEEE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelText: {
    fontSize: 16,
    fontFamily: FONTS.medium,
    color: '#48464E',
    letterSpacing: 1,
  },
});
