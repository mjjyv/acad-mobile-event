import React, { useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import { CITIES } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { COLORS, FONTS, RADIUS } from '../theme/tokens';
import { BottomSheetModal } from './BottomSheetModal';

export const LocationPickerModal: React.FC = () => {
  const {
    locationModalVisible,
    setLocationModalVisible,
    selectedLocation,
    setSelectedLocation,
    showToast,
  } = useApp();
  const [locating, setLocating] = useState(false);

  const handleUseCurrentLocation = async () => {
    setLocating(true);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        showToast('Location permission denied — select a city below');
        setLocating(false);
        return;
      }
      const pos = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });
      const geos = await Location.reverseGeocodeAsync({
        latitude: pos.coords.latitude,
        longitude: pos.coords.longitude,
      });
      const first = geos[0];
      const label = first
        ? [first.city || first.subregion || first.region, first.country]
            .filter(Boolean)
            .join(', ')
        : `${pos.coords.latitude.toFixed(2)}, ${pos.coords.longitude.toFixed(2)}`;
      setSelectedLocation(label || 'Current Location');
      setLocationModalVisible(false);
      showToast(`Location updated to ${label || 'Current Location'}`);
    } catch {
      showToast('Could not fetch GPS location');
    } finally {
      setLocating(false);
    }
  };

  return (
    <BottomSheetModal
      visible={locationModalVisible}
      onClose={() => setLocationModalVisible(false)}
    >
      <Text style={styles.title}>Select Location</Text>

      <TouchableOpacity
        activeOpacity={0.85}
        onPress={handleUseCurrentLocation}
        style={styles.gpsBtn}
      >
        {locating ? (
          <ActivityIndicator color={COLORS.primary} size="small" />
        ) : (
          <Ionicons name="locate" size={20} color={COLORS.primary} />
        )}
        <Text style={styles.gpsText}>Use my current GPS location</Text>
      </TouchableOpacity>

      {CITIES.map((city) => {
        const active = selectedLocation === city.name;
        return (
          <TouchableOpacity
            key={city.name}
            activeOpacity={0.8}
            onPress={() => {
              setSelectedLocation(city.name);
              setLocationModalVisible(false);
              showToast(`Switched location to ${city.name}`);
            }}
            style={[styles.cityRow, active && styles.cityRowActive]}
          >
            <Ionicons
              name="location"
              size={18}
              color={active ? COLORS.primary : COLORS.textSecondary}
            />
            <Text style={[styles.cityText, active && styles.cityTextActive]}>
              {city.name}
            </Text>
            {active && (
              <Ionicons name="checkmark-circle" size={20} color={COLORS.primary} />
            )}
          </TouchableOpacity>
        );
      })}
    </BottomSheetModal>
  );
};

const styles = StyleSheet.create({
  title: {
    fontSize: 22,
    fontFamily: FONTS.semiBold,
    color: COLORS.textPrimary,
    marginBottom: 16,
  },
  gpsBtn: {
    height: 52,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.primarySoft,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  gpsText: {
    marginLeft: 10,
    fontSize: 15,
    fontFamily: FONTS.semiBold,
    color: COLORS.primary,
  },
  cityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderRadius: RADIUS.md,
    marginBottom: 8,
    backgroundColor: COLORS.surfaceLight,
  },
  cityRowActive: {
    backgroundColor: '#F3F5FF',
    borderWidth: 1,
    borderColor: '#D6DCFF',
  },
  cityText: {
    flex: 1,
    marginLeft: 12,
    fontSize: 15,
    fontFamily: FONTS.medium,
    color: COLORS.textPrimary,
  },
  cityTextActive: {
    color: COLORS.primary,
    fontFamily: FONTS.semiBold,
  },
});
