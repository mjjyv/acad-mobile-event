import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { COLORS, FONTS, RADIUS, SHADOWS } from '../theme/tokens';
import { BottomSheetModal } from './BottomSheetModal';
import { PrimaryButton } from './PrimaryButton';

export const InviteFriendModal: React.FC = () => {
  const {
    inviteModalVisible,
    setInviteModalVisible,
    friends,
    toggleFriendSelection,
    sendInvites,
  } = useApp();
  const [query, setQuery] = useState('');

  const filteredFriends = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return friends;
    return friends.filter((f) => f.name.toLowerCase().includes(q));
  }, [friends, query]);

  const selectedCount = friends.filter((f) => f.selected).length;

  return (
    <BottomSheetModal
      visible={inviteModalVisible}
      onClose={() => setInviteModalVisible(false)}
      maxHeightPct="88%"
      sheetStyle={styles.sheetOverride}
    >
      <Text style={styles.title}>Invite Friend</Text>

      <View style={styles.searchBox}>
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search"
          placeholderTextColor={COLORS.textSecondary}
          style={styles.searchInput}
        />
        <Ionicons name="search" size={21} color={COLORS.primary} />
      </View>

      <FlatList
        data={filteredFriends}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => toggleFriendSelection(item.id)}
            style={styles.friendRow}
          >
            <Image source={item.avatar} style={styles.avatar} />
            <View style={styles.friendInfo}>
              <Text style={styles.friendName}>{item.name}</Text>
              <Text style={styles.friendFollowers}>{item.followersText}</Text>
            </View>
            <View
              style={[
                styles.checkCircle,
                item.selected ? styles.checkSelected : styles.checkIdle,
              ]}
            >
              <Ionicons name="checkmark" size={14} color={COLORS.white} />
            </View>
          </TouchableOpacity>
        )}
      />

      <View style={[styles.ctaWrap, SHADOWS.floating]}>
        <PrimaryButton
          title={selectedCount > 0 ? `INVITE (${selectedCount})` : 'INVITE'}
          onPress={sendInvites}
        />
      </View>
    </BottomSheetModal>
  );
};

const styles = StyleSheet.create({
  sheetOverride: {
    flex: 1,
    marginTop: 70,
  },
  title: {
    fontSize: 24,
    fontFamily: FONTS.semiBold,
    color: COLORS.textPrimary,
    marginBottom: 16,
  },
  searchBox: {
    height: 48,
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    borderColor: '#E8E8EE',
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    fontFamily: FONTS.regular,
    color: COLORS.textPrimary,
  },
  listContent: {
    paddingBottom: 92,
  },
  friendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  avatar: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: COLORS.surfaceMuted,
  },
  friendInfo: {
    flex: 1,
    marginLeft: 14,
  },
  friendName: {
    fontSize: 15,
    fontFamily: FONTS.medium,
    color: COLORS.textPrimary,
  },
  friendFollowers: {
    marginTop: 2,
    fontSize: 13,
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
  },
  checkCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkSelected: {
    backgroundColor: COLORS.primary,
  },
  checkIdle: {
    backgroundColor: '#E2E2E8',
  },
  ctaWrap: {
    position: 'absolute',
    left: 36,
    right: 36,
    bottom: 24,
  },
});
