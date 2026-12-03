import React, { useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { CompositeNavigationProp, useNavigation } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ALL_INTERESTS } from '../data/mockData';
import { PrimaryButton } from '../components/PrimaryButton';
import { useApp } from '../context/AppContext';
import { MainTabParamList, RootStackParamList } from '../types';
import { COLORS, FONTS, RADIUS } from '../theme/tokens';

type ProfileNavProp = CompositeNavigationProp<
  BottomTabNavigationProp<MainTabParamList, 'Profile'>,
  NativeStackNavigationProp<RootStackParamList>
>;

export const MyProfileScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<ProfileNavProp>();
  const { userProfile, updateUserProfile, toggleUserInterest } = useApp();

  const [expandedBio, setExpandedBio] = useState(false);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [interestModalVisible, setInterestModalVisible] = useState(false);

  const [draftName, setDraftName] = useState(userProfile.name);
  const [draftBio, setDraftBio] = useState(userProfile.about);

  const openEditModal = () => {
    setDraftName(userProfile.name);
    setDraftBio(userProfile.about);
    setEditModalVisible(true);
  };

  const handleSaveProfile = () => {
    updateUserProfile({
      name: draftName.trim() || userProfile.name,
      about: draftBio.trim() || userProfile.about,
    });
    setEditModalVisible(false);
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top + 8 }]}>
      <StatusBar style="dark" />

      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.navigate('Explore')}
          style={styles.backBtn}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons name="arrow-back" size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profile</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scroll,
          { paddingBottom: Math.max(insets.bottom, 32) },
        ]}
      >
        {/* Centered Profile Info */}
        <View style={styles.centerBlock}>
          <Image source={userProfile.avatar} style={styles.avatar} />
          <Text style={styles.name}>{userProfile.name}</Text>

          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{userProfile.following}</Text>
              <Text style={styles.statLabel}>Following</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{userProfile.followers}</Text>
              <Text style={styles.statLabel}>Followers</Text>
            </View>
          </View>

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={openEditModal}
            style={styles.editBtn}
          >
            <Ionicons name="create-outline" size={20} color={COLORS.primary} />
            <Text style={styles.editBtnText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        {/* About Me */}
        <Text style={styles.sectionTitle}>About Me</Text>
        <Text style={styles.aboutText} numberOfLines={expandedBio ? undefined : 4}>
          {userProfile.about}
        </Text>
        <TouchableOpacity
          onPress={() => setExpandedBio((prev) => !prev)}
          style={styles.readMoreRow}
        >
          <Text style={styles.readMoreText}>
            {expandedBio ? 'Read Less' : 'Read More'}
          </Text>
          <Ionicons
            name={expandedBio ? 'chevron-up' : 'chevron-down'}
            size={15}
            color={COLORS.primary}
            style={{ marginLeft: 4 }}
          />
        </TouchableOpacity>

        {/* Interests */}
        <View style={styles.interestHeader}>
          <Text style={styles.sectionTitle}>Interest</Text>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => setInterestModalVisible(true)}
            style={styles.changePill}
          >
            <Ionicons name="pencil" size={12} color={COLORS.primary} />
            <Text style={styles.changeText}>CHANGE</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.tagsWrap}>
          {userProfile.interests.map((tag) => (
            <View
              key={tag.id}
              style={[styles.tagPill, { backgroundColor: tag.color }]}
            >
              <Text style={styles.tagText}>{tag.label}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Edit Profile Modal */}
      <Modal
        visible={editModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setEditModalVisible(false)}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.modalBackdrop}
        >
          <Pressable
            style={styles.modalDismiss}
            onPress={() => setEditModalVisible(false)}
          />
          <View
            style={[
              styles.modalSheet,
              { paddingBottom: Math.max(insets.bottom, 22) },
            ]}
          >
            <View style={styles.handle} />
            <Text style={styles.modalTitle}>Edit Profile</Text>

            <Text style={styles.fieldLabel}>Full Name</Text>
            <TextInput
              value={draftName}
              onChangeText={setDraftName}
              style={styles.textInput}
            />

            <Text style={styles.fieldLabel}>About Me</Text>
            <TextInput
              value={draftBio}
              onChangeText={setDraftBio}
              multiline
              numberOfLines={4}
              style={[styles.textInput, styles.textArea]}
            />

            <PrimaryButton
              title="SAVE CHANGES"
              onPress={handleSaveProfile}
              style={{ marginTop: 14 }}
            />
          </View>
        </KeyboardAvoidingView>
      </Modal>

      {/* Interest Picker Modal */}
      <Modal
        visible={interestModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setInterestModalVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <Pressable
            style={styles.modalDismiss}
            onPress={() => setInterestModalVisible(false)}
          />
          <View
            style={[
              styles.modalSheet,
              { paddingBottom: Math.max(insets.bottom, 22) },
            ]}
          >
            <View style={styles.handle} />
            <Text style={styles.modalTitle}>Select Your Interests</Text>
            <View style={[styles.tagsWrap, { marginBottom: 22 }]}>
              {ALL_INTERESTS.map((item) => {
                const selected = userProfile.interests.some((i) => i.id === item.id);
                return (
                  <TouchableOpacity
                    key={item.id}
                    activeOpacity={0.85}
                    onPress={() => toggleUserInterest(item)}
                    style={[
                      styles.tagPill,
                      {
                        backgroundColor: selected ? item.color : COLORS.surfaceMuted,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.tagText,
                        !selected && { color: COLORS.textSecondary },
                      ]}
                    >
                      {item.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
            <PrimaryButton
              title="DONE"
              showArrow={false}
              onPress={() => setInterestModalVisible(false)}
            />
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
    paddingHorizontal: 22,
    paddingBottom: 12,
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
  scroll: {
    paddingHorizontal: 24,
    paddingTop: 14,
  },
  centerBlock: {
    alignItems: 'center',
    marginBottom: 26,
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
  editBtn: {
    marginTop: 22,
    height: 50,
    paddingHorizontal: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  editBtnText: {
    marginLeft: 10,
    fontSize: 16,
    fontFamily: FONTS.regular,
    color: COLORS.primary,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: FONTS.medium,
    color: COLORS.textPrimary,
    marginBottom: 10,
  },
  aboutText: {
    fontSize: 16,
    lineHeight: 26,
    fontFamily: FONTS.regular,
    color: '#3C3E56',
  },
  readMoreRow: {
    marginTop: 4,
    marginBottom: 24,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
  readMoreText: {
    fontSize: 15,
    fontFamily: FONTS.medium,
    color: COLORS.primary,
  },
  interestHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  changePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: RADIUS.pill,
  },
  changeText: {
    marginLeft: 6,
    fontSize: 11,
    fontFamily: FONTS.semiBold,
    color: COLORS.primary,
    letterSpacing: 0.4,
  },
  tagsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  tagPill: {
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: RADIUS.pill,
  },
  tagText: {
    fontSize: 13,
    fontFamily: FONTS.medium,
    color: COLORS.white,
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
    fontSize: 22,
    fontFamily: FONTS.semiBold,
    color: COLORS.textPrimary,
    marginBottom: 16,
  },
  fieldLabel: {
    fontSize: 14,
    fontFamily: FONTS.medium,
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  textInput: {
    height: 50,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 14,
    fontSize: 15,
    fontFamily: FONTS.regular,
    color: COLORS.textPrimary,
    marginBottom: 14,
  },
  textArea: {
    height: 100,
    paddingTop: 12,
    textAlignVertical: 'top',
  },
});
