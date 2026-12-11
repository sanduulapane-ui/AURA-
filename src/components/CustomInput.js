import React from 'react';
import { StyleSheet, TextInput, View, Text } from 'react-native';
import { Colors, Typography } from '../theme';

export default function CustomInput({
  label,
  value,
  onChangeText,
  keyboardType,
  placeholder,
  error,
  secureTextEntry,
}) {
  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}
      <TextInput
        style={[
          styles.input,
          error && { borderColor: Colors.error, backgroundColor: '#FEF2F2' },
        ]}
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
        placeholder={placeholder}
        secureTextEntry={secureTextEntry}
      />
      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    ...Typography.label,
    marginBottom: 6,
  },
  input: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 14,
    fontSize: 16,
    color: Colors.textPrimary,
    minHeight: 52,
  },
  error: {
    color: Colors.error,
    fontSize: 12,
    marginTop: 4,
  },
});