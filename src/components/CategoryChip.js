import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { Colors, Typography } from '../theme';

export default function CategoryChip({ category, isSelected, onPress }) {
  const bgColor = isSelected ? Colors.primary : Colors.surface;
  const textColor = isSelected ? Colors.textOnPrimary : Colors.textSecondary;
  const borderColor = isSelected ? Colors.primary : Colors.border;

  return (
    <TouchableOpacity
      style={[styles.chip, { backgroundColor: bgColor, borderColor }]}
      onPress={onPress}
    >
      <Text style={[styles.label, { color: textColor }]}>
        {category}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    marginRight: 10,
  },
  label: {
    ...Typography.bodySmall,
    fontWeight: '600',
  },
});