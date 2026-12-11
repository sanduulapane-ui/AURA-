import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View, ActivityIndicator, Platform } from 'react-native';
import { Colors, Typography } from '../theme';

export default function CustomButton({
  title,
  onPress,
  variant = 'primary',
  loading = false,
  disabled = false,
  style,
}) {
  const variants = {
    primary: {
      bg: Colors.primary,
      bgDisabled: '#C7D2FE',
      text: Colors.textOnPrimary,
    },
    outline: {
      bg: 'transparent',
      bgDisabled: 'transparent',
      text: Colors.primary,
    },
    ghost: {
      bg: 'transparent',
      bgDisabled: 'transparent',
      text: Colors.textSecondary,
    },
  };
  const v = variants[variant];

  return (
    <TouchableOpacity
      style={[
        styles.button,
        {
          backgroundColor: disabled || loading ? v.bgDisabled : v.bg,
          borderColor: variant === 'outline' ? Colors.primary : undefined,
        },
        style,
      ]}
      onPress={onPress}
      disabled={disabled || loading}
    >
      {loading ? (
        <ActivityIndicator size="small" color={variant === 'primary' ? '#FFFFFF' : Colors.primary} />
      ) : (
        <Text style={[styles.text, { color: disabled || loading ? '#94A3B8' : v.text }]}>
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      web: { borderWidth: 1 },
    }),
  },
  text: {
    ...Typography.button,
    ...(Platform.select({ web: { borderWidth: 0 } })),
  },
});