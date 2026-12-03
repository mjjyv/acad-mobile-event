import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CategoryItem } from '../types';
import { COLORS, FONTS, RADIUS, SHADOWS } from '../theme/tokens';

interface CategoryPillProps {
  category: CategoryItem;
  variant: 'solid' | 'white';
  selected?: boolean;
  onPress: () => void;
}

export const CategoryPill: React.FC<CategoryPillProps> = ({
  category,
  variant,
  selected = false,
  onPress,
}) => {
  const isSolid = variant === 'solid';

  return (
    <TouchableOpacity
      activeOpacity={0.86}
      onPress={onPress}
      style={[
        styles.pill,
        isSolid
          ? {
              backgroundColor: category.color,
              borderWidth: selected ? 2 : 0,
              borderColor: COLORS.white,
            }
          : [
              styles.whitePill,
              SHADOWS.soft,
              selected && { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
            ],
      ]}
    >
      <Ionicons
        name={category.iconName as any}
        size={16}
        color={isSolid || selected ? COLORS.white : category.color}
      />
      <Text
        style={[
          styles.label,
          { color: isSolid || selected ? COLORS.white : COLORS.textSecondary },
        ]}
      >
        {category.label}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  pill: {
    height: 40,
    paddingHorizontal: 16,
    borderRadius: RADIUS.pill,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11,
  },
  whitePill: {
    backgroundColor: COLORS.white,
  },
  label: {
    marginLeft: 7,
    fontSize: 15,
    fontFamily: FONTS.medium,
  },
});
