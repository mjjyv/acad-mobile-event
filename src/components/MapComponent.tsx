import React, { forwardRef, useImperativeHandle, useRef } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import MapView, { Marker, Region } from 'react-native-maps';
import { Ionicons } from '@expo/vector-icons';
import { CATEGORIES, MAP_PIN_COLORS } from '../data/mockData';
import { EventItem } from '../types';
import { COLORS, SHADOWS } from '../theme/tokens';

export interface MapComponentRef {
  animateToRegion: (region: Region, duration?: number) => void;
}

interface MapComponentProps {
  events: EventItem[];
  selectedEventId: string | null;
  onSelectEvent: (event: EventItem) => void;
  initialRegion: Region;
  showsUserLocation?: boolean;
}

const ICON_BY_CATEGORY = Object.fromEntries(
  CATEGORIES.map((c) => [c.key, c.iconName])
);

export const MapComponent = forwardRef<MapComponentRef, MapComponentProps>(
  ({ events, selectedEventId, onSelectEvent, initialRegion, showsUserLocation = true }, ref) => {
    const mapRef = useRef<MapView | null>(null);

    useImperativeHandle(ref, () => ({
      animateToRegion: (region: Region, duration = 550) => {
        mapRef.current?.animateToRegion(region, duration);
      },
    }));

    return (
      <MapView
        ref={mapRef}
        style={StyleSheet.absoluteFillObject}
        initialRegion={initialRegion}
        mapType={Platform.OS === 'ios' ? 'mutedStandard' : 'standard'}
        showsUserLocation={showsUserLocation}
        showsMyLocationButton={false}
        showsCompass={false}
        showsPointsOfInterest={false}
        showsBuildings={false}
      >
        {events.map((ev) => {
          const isSelected = ev.id === selectedEventId;
          const pinColor = MAP_PIN_COLORS[ev.category] || COLORS.primary;
          const iconName = ICON_BY_CATEGORY[ev.category] || 'calendar';

          return (
            <Marker
              key={ev.id}
              coordinate={ev.coordinate}
              onPress={() => onSelectEvent(ev)}
              anchor={{ x: 0.5, y: 1 }}
              tracksViewChanges={isSelected}
            >
              <View style={styles.markerWrap}>
                <View
                  style={[
                    styles.markerCard,
                    SHADOWS.card,
                    isSelected && styles.markerCardSelected,
                  ]}
                >
                  <View
                    style={[
                      styles.markerBadge,
                      { backgroundColor: pinColor },
                    ]}
                  >
                    <Ionicons
                      name={iconName as any}
                      size={isSelected ? 19 : 17}
                      color={COLORS.white}
                    />
                  </View>
                </View>
                <View style={styles.pointerTriangle} />
              </View>
            </Marker>
          );
        })}
      </MapView>
    );
  }
);

const styles = StyleSheet.create({
  markerWrap: {
    alignItems: 'center',
  },
  markerCard: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#F0F1F8',
  },
  markerCardSelected: {
    transform: [{ scale: 1.14 }],
    borderColor: COLORS.primary,
    borderWidth: 2,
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
