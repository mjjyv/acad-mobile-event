import React, { useMemo, useState } from 'react';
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
import { useApp } from '../context/AppContext';
import { RootStackParamList } from '../types';
import { COLORS, FONTS, RADIUS, SHADOWS } from '../theme/tokens';

type Props = NativeStackScreenProps<RootStackParamList, 'Calendar'>;

const MONTHS = ['March 2021', 'April 2021', 'May 2021', 'June 2021'];
const WEEK_DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const HIGHLIGHT_COLORS: Record<number, string> = {
  10: COLORS.sports,
  15: COLORS.music,
  23: COLORS.food,
  25: COLORS.primary,
};

const MARCH_GRID = [
  { day: 31, muted: true },
  { day: 1, muted: false },
  { day: 2, muted: false },
  { day: 3, muted: false },
  { day: 4, muted: false },
  { day: 5, muted: false },
  { day: 6, muted: false },
  { day: 7, muted: false },
  { day: 8, muted: false },
  { day: 9, muted: false },
  { day: 10, muted: false },
  { day: 11, muted: false },
  { day: 12, muted: false },
  { day: 13, muted: false },
  { day: 14, muted: false },
  { day: 15, muted: false },
  { day: 16, muted: false },
  { day: 17, muted: false },
  { day: 18, muted: false },
  { day: 19, muted: false },
  { day: 20, muted: false },
  { day: 21, muted: false },
  { day: 22, muted: false },
  { day: 23, muted: false },
  { day: 24, muted: false },
  { day: 25, muted: false },
  { day: 26, muted: false },
  { day: 27, muted: false },
  { day: 28, muted: false },
  { day: 29, muted: false },
  { day: 30, muted: false },
  { day: 31, muted: false },
  { day: 1, muted: true },
  { day: 2, muted: true },
  { day: 3, muted: true },
];

export const CalendarScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { events } = useApp();

  const [monthIdx, setMonthIdx] = useState(0);
  const [selectedDay, setSelectedDay] = useState(15);

  const dayEvents = useMemo(() => {
    const matched = events.filter((e) => e.calendarDay === selectedDay);
    return matched.length > 0 ? matched : events.slice(0, 2);
  }, [events, selectedDay]);

  const monthShort = MONTHS[monthIdx].split(' ')[0].slice(0, 3);
  const monthUpper = MONTHS[monthIdx].toUpperCase();

  return (
    <View style={[styles.container, { paddingTop: insets.top + 8 }]}>
      <StatusBar style="dark" />

      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backBtn}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Ionicons name="arrow-back" size={24} color={COLORS.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Calendar</Text>
          <Ionicons
            name="caret-up"
            size={14}
            color={COLORS.textPrimary}
            style={{ marginLeft: 8 }}
          />
        </View>
        <TouchableOpacity onPress={() => navigation.navigate('SeeAllEvents', { title: 'All Events' })}>
          <Ionicons name="ellipsis-vertical" size={21} color={COLORS.textPrimary} />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: Math.max(insets.bottom, 28) }}
      >
        {/* Month Switcher */}
        <View style={styles.monthBar}>
          <TouchableOpacity
            onPress={() => setMonthIdx((i) => Math.max(0, i - 1))}
            style={styles.monthArrow}
          >
            <Ionicons name="chevron-back" size={20} color={COLORS.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.monthTitle}>{MONTHS[monthIdx]}</Text>
          <TouchableOpacity
            onPress={() => setMonthIdx((i) => Math.min(MONTHS.length - 1, i + 1))}
            style={styles.monthArrow}
          >
            <Ionicons name="chevron-forward" size={20} color={COLORS.textPrimary} />
          </TouchableOpacity>
        </View>

        {/* Calendar Card */}
        <View style={[styles.calendarCard, SHADOWS.soft]}>
          <View style={styles.weekRow}>
            {WEEK_DAYS.map((d) => (
              <Text key={d} style={styles.weekDayText}>
                {d}
              </Text>
            ))}
          </View>

          <View style={styles.daysGrid}>
            {MARCH_GRID.map((cell, index) => {
              const highlight = !cell.muted ? HIGHLIGHT_COLORS[cell.day] : undefined;
              const isSelected = !cell.muted && cell.day === selectedDay;
              const circleColor = isSelected ? highlight || COLORS.primary : highlight;

              return (
                <TouchableOpacity
                  key={index}
                  disabled={cell.muted}
                  onPress={() => setSelectedDay(cell.day)}
                  style={styles.dayCell}
                >
                  <View
                    style={[
                      styles.dayCircle,
                      circleColor ? { backgroundColor: circleColor } : undefined,
                      isSelected && styles.dayCircleSelected,
                    ]}
                  >
                    <Text
                      style={[
                        styles.dayText,
                        cell.muted && styles.dayTextMuted,
                        circleColor ? styles.dayTextWhite : undefined,
                      ]}
                    >
                      {cell.day}
                    </Text>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Selected Date Section matching Onboarding 2.png */}
        <View style={styles.daySection}>
          <View style={styles.dayHeaderRow}>
            <View style={styles.dateMiniBadge}>
              <Text style={styles.dateMiniMonth}>{monthShort}</Text>
              <Text style={styles.dateMiniNum}>{selectedDay}</Text>
            </View>
            <Text style={styles.dayHeaderText}>
              SELECTED DATE, {selectedDay}TH {monthUpper}
            </Text>
          </View>

          {dayEvents.map((ev, idx) => {
            const gradientColors: [string, string] =
              idx % 2 === 0
                ? ['#F78D5C', '#FFBE9D']
                : ['#A898FF', '#D1C7FF'];

            return (
              <TouchableOpacity
                key={ev.id}
                activeOpacity={0.9}
                onPress={() => navigation.navigate('EventDetails', { eventId: ev.id })}
                style={styles.gradientCardWrap}
              >
                <LinearGradient
                  colors={gradientColors}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.gradientCard}
                >
                  <Image source={ev.image} style={styles.cardThumb} />
                  <View style={styles.cardInfo}>
                    <Text style={styles.cardTime}>{ev.timeRange}</Text>
                    <Text style={styles.cardTitle} numberOfLines={1}>
                      {ev.title}
                    </Text>
                  </View>
                </LinearGradient>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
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
  monthBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 28,
    marginTop: 4,
    marginBottom: 16,
  },
  monthArrow: {
    padding: 6,
  },
  monthTitle: {
    fontSize: 20,
    fontFamily: FONTS.medium,
    color: COLORS.textPrimary,
  },
  calendarCard: {
    marginHorizontal: 20,
    backgroundColor: COLORS.white,
    borderRadius: 20,
    paddingVertical: 16,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: '#F1F2F8',
  },
  weekRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 12,
  },
  weekDayText: {
    width: '14.2%',
    textAlign: 'center',
    fontSize: 14,
    fontFamily: FONTS.semiBold,
    color: COLORS.textPrimary,
  },
  daysGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dayCell: {
    width: '14.285%',
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayCircleSelected: {
    borderWidth: 2,
    borderColor: '#FFFFFF',
    ...SHADOWS.soft,
  },
  dayText: {
    fontSize: 14,
    fontFamily: FONTS.medium,
    color: COLORS.textPrimary,
  },
  dayTextMuted: {
    color: '#B8B8C8',
  },
  dayTextWhite: {
    color: COLORS.white,
    fontFamily: FONTS.bold,
  },
  daySection: {
    marginTop: 26,
    paddingHorizontal: 24,
  },
  dayHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  dateMiniBadge: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: COLORS.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  dateMiniMonth: {
    fontSize: 10,
    fontFamily: FONTS.medium,
    color: COLORS.primary,
  },
  dateMiniNum: {
    fontSize: 16,
    fontFamily: FONTS.bold,
    color: COLORS.primary,
  },
  dayHeaderText: {
    fontSize: 13,
    fontFamily: FONTS.semiBold,
    color: COLORS.textPrimary,
    letterSpacing: 0.5,
  },
  gradientCardWrap: {
    marginBottom: 14,
  },
  gradientCard: {
    borderRadius: 16,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardThumb: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.white,
  },
  cardInfo: {
    flex: 1,
    marginLeft: 14,
  },
  cardTime: {
    fontSize: 12,
    fontFamily: FONTS.regular,
    color: 'rgba(255,255,255,0.92)',
  },
  cardTitle: {
    marginTop: 3,
    fontSize: 16,
    fontFamily: FONTS.semiBold,
    color: COLORS.white,
  },
});
