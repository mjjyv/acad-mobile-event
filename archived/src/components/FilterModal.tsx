import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Dimensions,
  Modal,
  PanResponder,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CATEGORIES, CITIES, PRICE_HISTOGRAM } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { CategoryKey, FilterState } from '../types';
import { COLORS, FONTS, RADIUS, SHADOWS } from '../theme/tokens';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const SLIDER_WIDTH = SCREEN_WIDTH - 48;
const THUMB_SIZE = 34;
const TRACK_RANGE = SLIDER_WIDTH - THUMB_SIZE;
const MIN_PRICE = 0;
const MAX_PRICE = 200;

export const FilterModal: React.FC = () => {
  const insets = useSafeAreaInsets();
  const {
    filter,
    filterModalVisible,
    setFilterModalVisible,
    applyFilter,
    resetFilter,
  } = useApp();

  const [draft, setDraft] = useState<FilterState>(filter);
  const [showDateChoices, setShowDateChoices] = useState(false);
  const [showCityChoices, setShowCityChoices] = useState(false);

  useEffect(() => {
    if (filterModalVisible) {
      setDraft(filter);
      setShowDateChoices(false);
      setShowCityChoices(false);
    }
  }, [filter, filterModalVisible]);

  const toggleCategory = (cat: CategoryKey) => {
    setDraft((prev) => ({
      ...prev,
      categories: prev.categories.includes(cat)
        ? prev.categories.filter((c) => c !== cat)
        : [...prev.categories, cat],
    }));
  };

  // Dual-thumb interactive price range slider
  const minPosRef = useRef(0);
  const maxPosRef = useRef(TRACK_RANGE);
  const draftMinRef = useRef(draft.priceMin);
  const draftMaxRef = useRef(draft.priceMax);
  draftMinRef.current = draft.priceMin;
  draftMaxRef.current = draft.priceMax;

  const priceToX = (val: number) =>
    ((val - MIN_PRICE) / (MAX_PRICE - MIN_PRICE)) * TRACK_RANGE;

  const xToPrice = (x: number) => {
    const clamped = Math.max(0, Math.min(TRACK_RANGE, x));
    return Math.round((clamped / TRACK_RANGE) * (MAX_PRICE - MIN_PRICE) + MIN_PRICE);
  };

  const leftX = priceToX(draft.priceMin);
  const rightX = priceToX(draft.priceMax);

  const leftResponder = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onPanResponderGrant: () => {
          minPosRef.current = priceToX(draftMinRef.current);
        },
        onPanResponderMove: (_, gesture) => {
          const nextPrice = xToPrice(minPosRef.current + gesture.dx);
          const capped = Math.min(nextPrice, draftMaxRef.current - 10);
          setDraft((prev) => ({ ...prev, priceMin: Math.max(MIN_PRICE, capped) }));
        },
      }),
    []
  );

  const rightResponder = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onPanResponderGrant: () => {
          maxPosRef.current = priceToX(draftMaxRef.current);
        },
        onPanResponderMove: (_, gesture) => {
          const nextPrice = xToPrice(maxPosRef.current + gesture.dx);
          const capped = Math.max(nextPrice, draftMinRef.current + 10);
          setDraft((prev) => ({ ...prev, priceMax: Math.min(MAX_PRICE, capped) }));
        },
      }),
    []
  );

  const handleReset = () => {
    const resetVal: FilterState = {
      categories: [],
      timePreset: null,
      customDateLabel: null,
      location: 'New York, USA',
      priceMin: 20,
      priceMax: 120,
    };
    setDraft(resetVal);
    resetFilter();
  };

  return (
    <Modal
      visible={filterModalVisible}
      transparent
      animationType="slide"
      onRequestClose={() => setFilterModalVisible(false)}
    >
      <View style={styles.backdrop}>
        <Pressable
          style={styles.dismissArea}
          onPress={() => setFilterModalVisible(false)}
        />
        <View style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, 20) }]}>
          <View style={styles.handle} />

          <ScrollView showsVerticalScrollIndicator={false}>
            <Text style={styles.title}>Filter</Text>

            {/* Horizontal Categories */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.catRow}
            >
              {CATEGORIES.map((cat) => {
                const selected = draft.categories.includes(cat.key);
                return (
                  <TouchableOpacity
                    key={cat.key}
                    activeOpacity={0.85}
                    onPress={() => toggleCategory(cat.key)}
                    style={styles.catItem}
                  >
                    <View
                      style={[
                        styles.catCircle,
                        selected
                          ? [styles.catCircleActive, SHADOWS.primaryButton]
                          : styles.catCircleIdle,
                      ]}
                    >
                      <Ionicons
                        name={cat.iconName as any}
                        size={26}
                        color={selected ? COLORS.white : '#9FA2B4'}
                      />
                    </View>
                    <Text style={styles.catLabel}>{cat.label}</Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            {/* Time & Date */}
            <Text style={styles.sectionLabel}>Time & Date</Text>
            <View style={styles.timeRow}>
              {(
                [
                  { key: 'today', label: 'Today' },
                  { key: 'tomorrow', label: 'Tomorrow' },
                  { key: 'this_week', label: 'This week' },
                ] as const
              ).map((t) => {
                const active = draft.timePreset === t.key;
                return (
                  <TouchableOpacity
                    key={t.key}
                    activeOpacity={0.85}
                    onPress={() =>
                      setDraft((prev) => ({
                        ...prev,
                        timePreset: active ? null : t.key,
                        customDateLabel: null,
                      }))
                    }
                    style={[styles.timeChip, active && styles.timeChipActive]}
                  >
                    <Text style={[styles.timeChipText, active && styles.timeChipTextActive]}>
                      {t.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => setShowDateChoices((prev) => !prev)}
              style={styles.pickerRow}
            >
              <Ionicons name="calendar" size={20} color={COLORS.primary} />
              <Text style={styles.pickerText}>
                {draft.customDateLabel || 'Choose from calendar'}
              </Text>
              <Ionicons name="chevron-forward" size={18} color={COLORS.primary} />
            </TouchableOpacity>

            {showDateChoices && (
              <View style={styles.inlineMenu}>
                {['Mar 15, 2021', 'Apr 24, 2021', 'May 1, 2021', 'Jun 10, 2021'].map(
                  (d) => (
                    <TouchableOpacity
                      key={d}
                      onPress={() => {
                        setDraft((prev) => ({
                          ...prev,
                          timePreset: 'custom',
                          customDateLabel: d,
                        }));
                        setShowDateChoices(false);
                      }}
                      style={styles.inlineOption}
                    >
                      <Text style={styles.inlineOptionText}>{d}</Text>
                    </TouchableOpacity>
                  )
                )}
              </View>
            )}

            {/* Location */}
            <Text style={[styles.sectionLabel, { marginTop: 22 }]}>Location</Text>
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => setShowCityChoices((prev) => !prev)}
              style={styles.locationCard}
            >
              <View style={styles.locationIconBox}>
                <Ionicons name="location-outline" size={20} color={COLORS.primary} />
              </View>
              <Text style={styles.locationValue}>{draft.location}</Text>
              <Ionicons name="chevron-forward" size={18} color={COLORS.primary} />
            </TouchableOpacity>

            {showCityChoices && (
              <View style={styles.inlineMenu}>
                {CITIES.map((c) => (
                  <TouchableOpacity
                    key={c.name}
                    onPress={() => {
                      setDraft((prev) => ({ ...prev, location: c.name }));
                      setShowCityChoices(false);
                    }}
                    style={styles.inlineOption}
                  >
                    <Text
                      style={[
                        styles.inlineOptionText,
                        draft.location === c.name && {
                          color: COLORS.primary,
                          fontFamily: FONTS.semiBold,
                        },
                      ]}
                    >
                      {c.name}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            {/* Price Range Slider + Histogram */}
            <View style={styles.priceHeader}>
              <Text style={styles.sectionLabel}>Select price range</Text>
              <Text style={styles.priceRangeValue}>
                ${draft.priceMin}-${draft.priceMax}
              </Text>
            </View>

            <View style={styles.sliderSection}>
              {/* Grey Histogram */}
              <View style={styles.histogramRow}>
                {PRICE_HISTOGRAM.map((val, i) => (
                  <View
                    key={i}
                    style={[
                      styles.histogramBar,
                      { height: val },
                    ]}
                  />
                ))}
              </View>

              {/* Track & Active Range */}
              <View style={styles.trackWrap}>
                <View style={styles.trackBg} />
                <View
                  style={[
                    styles.trackActive,
                    {
                      left: leftX + THUMB_SIZE / 2,
                      width: Math.max(4, rightX - leftX),
                    },
                  ]}
                />

                {/* Left Thumb */}
                <View
                  {...leftResponder.panHandlers}
                  style={[styles.thumb, { left: leftX }]}
                >
                  <Ionicons name="code-outline" size={16} color={COLORS.primary} />
                </View>

                {/* Right Thumb */}
                <View
                  {...rightResponder.panHandlers}
                  style={[styles.thumb, { left: rightX }]}
                >
                  <Ionicons name="code-outline" size={16} color={COLORS.primary} />
                </View>
              </View>
            </View>
          </ScrollView>

          {/* Bottom Reset & Apply */}
          <View style={styles.footerRow}>
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={handleReset}
              style={styles.resetBtn}
            >
              <Text style={styles.resetText}>RESET</Text>
            </TouchableOpacity>
            <TouchableOpacity
              activeOpacity={0.88}
              onPress={() => applyFilter(draft)}
              style={[styles.applyBtn, SHADOWS.primaryButton]}
            >
              <Text style={styles.applyText}>APPLY</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: COLORS.backdrop,
    justifyContent: 'flex-end',
  },
  dismissArea: {
    flex: 1,
  },
  sheet: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 38,
    borderTopRightRadius: 38,
    paddingHorizontal: 24,
    paddingTop: 12,
    maxHeight: '88%',
  },
  handle: {
    alignSelf: 'center',
    width: 30,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#D8D8E0',
    marginBottom: 18,
  },
  title: {
    fontSize: 25,
    fontFamily: FONTS.semiBold,
    color: COLORS.textPrimary,
    marginBottom: 18,
  },
  catRow: {
    paddingBottom: 22,
  },
  catItem: {
    alignItems: 'center',
    marginRight: 22,
  },
  catCircle: {
    width: 63,
    height: 63,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  catCircleIdle: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: '#E5E5EE',
  },
  catCircleActive: {
    backgroundColor: COLORS.primary,
  },
  catLabel: {
    marginTop: 10,
    fontSize: 14,
    fontFamily: FONTS.regular,
    color: COLORS.textPrimary,
  },
  sectionLabel: {
    fontSize: 16,
    fontFamily: FONTS.medium,
    color: COLORS.textPrimary,
    marginBottom: 12,
  },
  timeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 14,
  },
  timeChip: {
    height: 42,
    paddingHorizontal: 18,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E6E6E6',
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  timeChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  timeChipText: {
    fontSize: 15,
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
  },
  timeChipTextActive: {
    color: COLORS.white,
    fontFamily: FONTS.medium,
  },
  pickerRow: {
    alignSelf: 'flex-start',
    height: 44,
    paddingHorizontal: 16,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E6E6E6',
    flexDirection: 'row',
    alignItems: 'center',
  },
  pickerText: {
    marginHorizontal: 12,
    fontSize: 15,
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
  },
  inlineMenu: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 10,
  },
  inlineOption: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: COLORS.surfaceMuted,
  },
  inlineOptionText: {
    fontSize: 13,
    fontFamily: FONTS.regular,
    color: COLORS.textPrimary,
  },
  locationCard: {
    height: 60,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationIconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: COLORS.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  locationValue: {
    flex: 1,
    marginLeft: 14,
    fontSize: 16,
    fontFamily: FONTS.regular,
    color: COLORS.textPrimary,
  },
  priceHeader: {
    marginTop: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priceRangeValue: {
    fontSize: 18,
    fontFamily: FONTS.medium,
    color: COLORS.primary,
    marginBottom: 12,
  },
  sliderSection: {
    marginTop: 4,
    marginBottom: 24,
  },
  histogramRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    height: 44,
    paddingHorizontal: 60,
    gap: 4,
  },
  histogramBar: {
    flex: 1,
    backgroundColor: '#E4E4EA',
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
  },
  trackWrap: {
    height: 40,
    justifyContent: 'center',
    position: 'relative',
  },
  trackBg: {
    height: 3,
    borderRadius: 2,
    backgroundColor: '#E8EAFF',
    width: '100%',
  },
  trackActive: {
    position: 'absolute',
    height: 3,
    borderRadius: 2,
    backgroundColor: COLORS.primary,
  },
  thumb: {
    position: 'absolute',
    width: THUMB_SIZE,
    height: THUMB_SIZE,
    borderRadius: 9,
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.soft,
  },
  footerRow: {
    flexDirection: 'row',
    gap: 16,
    paddingTop: 10,
  },
  resetBtn: {
    flex: 1,
    height: 58,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resetText: {
    fontSize: 16,
    fontFamily: FONTS.medium,
    color: COLORS.textPrimary,
    letterSpacing: 0.8,
  },
  applyBtn: {
    flex: 1.35,
    height: 58,
    borderRadius: 14,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  applyText: {
    fontSize: 16,
    fontFamily: FONTS.semiBold,
    color: COLORS.white,
    letterSpacing: 0.8,
  },
});
