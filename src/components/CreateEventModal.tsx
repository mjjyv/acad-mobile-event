import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CATEGORIES } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { CategoryKey } from '../types';
import { COLORS, FONTS, RADIUS } from '../theme/tokens';
import { BottomSheetModal } from './BottomSheetModal';
import { PrimaryButton } from './PrimaryButton';

export const CreateEventModal: React.FC = () => {
  const {
    createEventModalVisible,
    setCreateEventModalVisible,
    createEvent,
    selectedLocation,
  } = useApp();

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<CategoryKey>('music');
  const [venueName, setVenueName] = useState('');
  const [price, setPrice] = useState('45');
  const [about, setAbout] = useState('');
  const [error, setError] = useState('');

  const handlePublish = () => {
    if (!title.trim()) {
      setError('Please enter an event title');
      return;
    }
    createEvent({
      title: title.trim(),
      category,
      venueName: venueName.trim() || 'Downtown Convention Hall',
      address: `${venueName.trim() || 'Downtown Hall'} • ${selectedLocation}`,
      dateLabel: '18 June, 2021',
      timeRange: 'Friday, 6:00PM - 9:00PM',
      price: Math.max(0, Number(price) || 0),
      about:
        about.trim() ||
        'Join us for an inspiring community gathering with live showcases, food, and networking.',
    });
    setTitle('');
    setVenueName('');
    setPrice('45');
    setAbout('');
    setError('');
    setCreateEventModalVisible(false);
  };

  return (
    <BottomSheetModal
      visible={createEventModalVisible}
      onClose={() => setCreateEventModalVisible(false)}
      keyboardAware
      maxHeightPct="86%"
    >
      <View style={styles.header}>
        <Text style={styles.title}>Create New Event</Text>
        <TouchableOpacity onPress={() => setCreateEventModalVisible(false)}>
          <Ionicons name="close" size={24} color={COLORS.textSecondary} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.label}>Event Title</Text>
        <TextInput
          value={title}
          onChangeText={(t) => {
            setTitle(t);
            setError('');
          }}
          placeholder="e.g. Summer Rooftop Acoustic Night"
          placeholderTextColor={COLORS.textMuted}
          style={styles.input}
        />
        {!!error && <Text style={styles.errorText}>{error}</Text>}

        <Text style={styles.label}>Category</Text>
        <View style={styles.catRow}>
          {CATEGORIES.map((c) => {
            const active = category === c.key;
            return (
              <TouchableOpacity
                key={c.key}
                onPress={() => setCategory(c.key)}
                style={[
                  styles.catChip,
                  active && { backgroundColor: c.color, borderColor: c.color },
                ]}
              >
                <Ionicons
                  name={c.iconName as any}
                  size={15}
                  color={active ? COLORS.white : c.color}
                />
                <Text style={[styles.catText, active && { color: COLORS.white }]}>
                  {c.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <Text style={styles.label}>Venue Name</Text>
        <TextInput
          value={venueName}
          onChangeText={setVenueName}
          placeholder="e.g. Gala Convention Center"
          placeholderTextColor={COLORS.textMuted}
          style={styles.input}
        />

        <Text style={styles.label}>Ticket Price ($ USD)</Text>
        <TextInput
          value={price}
          onChangeText={setPrice}
          keyboardType="numeric"
          placeholder="45"
          placeholderTextColor={COLORS.textMuted}
          style={styles.input}
        />

        <Text style={styles.label}>About Event</Text>
        <TextInput
          value={about}
          onChangeText={setAbout}
          multiline
          numberOfLines={3}
          placeholder="Tell attendees what to expect..."
          placeholderTextColor={COLORS.textMuted}
          style={[styles.input, styles.textArea]}
        />

        <PrimaryButton
          title="PUBLISH EVENT"
          onPress={handlePublish}
          style={{ marginTop: 10 }}
        />
      </ScrollView>
    </BottomSheetModal>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  title: {
    fontSize: 22,
    fontFamily: FONTS.semiBold,
    color: COLORS.textPrimary,
  },
  label: {
    fontSize: 14,
    fontFamily: FONTS.medium,
    color: COLORS.textPrimary,
    marginBottom: 8,
    marginTop: 8,
  },
  input: {
    height: 50,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 14,
    fontSize: 14,
    fontFamily: FONTS.regular,
    color: COLORS.textPrimary,
    backgroundColor: COLORS.white,
  },
  textArea: {
    height: 86,
    paddingTop: 12,
    textAlignVertical: 'top',
  },
  errorText: {
    color: COLORS.danger,
    fontSize: 12,
    fontFamily: FONTS.regular,
    marginTop: 4,
  },
  catRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 4,
  },
  catChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
  },
  catText: {
    marginLeft: 6,
    fontSize: 13,
    fontFamily: FONTS.medium,
    color: COLORS.textPrimary,
  },
});
