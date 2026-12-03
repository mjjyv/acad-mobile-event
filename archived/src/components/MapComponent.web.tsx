import React, { forwardRef, useImperativeHandle } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CATEGORIES, MAP_PIN_COLORS } from '../data/mockData';
import { EventItem } from '../types';
import { COLORS, FONTS, SHADOWS } from '../theme/tokens';

export interface MapComponentRef {
  animateToRegion: (region: { latitude: number; longitude: number }, duration?: number) => void;
}

interface MapComponentProps {
  events: EventItem[];
  selectedEventId: string | null;
  onSelectEvent: (event: EventItem) => void;
  initialRegion: { latitude: number; longitude: number; latitudeDelta: number; longitudeDelta: number };
  showsUserLocation?: boolean;
}

const ICON_BY_CATEGORY = Object.fromEntries(
  CATEGORIES.map((c) => [c.key, c.iconName])
);

export const MapComponent = forwardRef<MapComponentRef, MapComponentProps>(
  ({ events, selectedEventId, onSelectEvent }, ref) => {
    useImperativeHandle(ref, () => ({
      animateToRegion: () => {},
    }));

    return (
      <View style={styles.webMap}>
        {/* Stylized vector street backdrop for web preview */}
        <View style={styles.roadH1} />
        <View style={styles.roadH2} />
        <View style={styles.roadV1} />
        <View style={styles.roadV2} />
        <Text style={styles.cityWatermark}>INTERACTIVE EVENT MAP</Text>

        {events.map((ev, idx) => {
          const isSelected = ev.id === selectedEventId;
          const pinColor = MAP_PIN_COLORS[ev.category] || COLORS.primary;
          const iconName = ICON_BY_CATEGORY[ev.category] || 'calendar';
          const topPct = 25 + ((idx * 17) % 45);
          const leftPct = 18 + ((idx * 23) % 62);

          return (
            <TouchableOpacity
              key={ev.id}
              activeOpacity={0.88}
              onPress={() => onSelectEvent(ev)}
              style={[
                styles.markerPos,
                { top: `${topPct}%`, left: `${leftPct}%` },
              ]}
            >
              <View
                style={[
                  styles.markerCard,
                  SHADOWS.card,
                  isSelected && styles.markerCardSelected,
                ]}
              >
                <View style={[styles.markerBadge, { backgroundColor: pinColor }]}>
                  <Ionicons name={iconName as any} size={17} color={COLORS.white} />
                </View>
              </View>
              <View style={styles.pointerTriangle} />
            </TouchableOpacity>
          );
        })}
      </View>
    );
  }
);

const styles = StyleSheet.create({
  webMap: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#F3F4F7',
    overflow: 'hidden',
  },
  roadH1: {
    position: 'absolute',
    top: '38%',
    left: 0,
    right: 0,
    height: 16,
    backgroundColor: '#FFFFFF',
    transform: [{ rotate: '12deg' }],
  },
  roadH2: {
    position: 'absolute',
    top: '68%',
    left: 0,
    right: 0,
    height: 12,
    backgroundColor: '#FFFFFF',
    transform: [{ rotate: '-6deg' }],
  },
  roadV1: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: '32%',
    width: 14,
    backgroundColor: '#FFFFFF',
  },
  roadV2: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: '70%',
    width: 10,
    backgroundColor: '#FFFFFF',
    transform: [{ rotate: '8deg' }],
  },
  cityWatermark: {
    position: 'absolute',
    top: '44%',
    alignSelf: 'center',
    fontSize: 13,
    letterSpacing: 3,
    fontFamily: FONTS.semiBold,
    color: '#B8BBC7',
  },
  markerPos: {
    position: 'absolute',
    alignItems: 'center',
  },
  markerCard: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  markerCardSelected: {
    transform: [{ scale: 1.15 }],
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  markerBadge: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pointerTriangle: {
    width: 0,
    height: 0,
    borderLeftWidth: 6,
    borderRightWidth: 6,
    borderTopWidth: 7,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: COLORS.white,
    marginTop: -1,
  },
});
