import React from 'react';
import { StyleSheet, View, ActivityIndicator } from 'react-native';
import { Colors } from '../theme';

export default function LoadingSpinner({ containerStyle, size = 'large', color = Colors.primary }) {
  return (
    <View style={[styles.container, containerStyle]}>
      <ActivityIndicator size={size} color={color} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    backgroundColor: Colors.background,
  },
});