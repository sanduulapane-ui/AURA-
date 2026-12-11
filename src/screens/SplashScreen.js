import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, StatusBar } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors, Typography } from '../theme';

export default function SplashScreen({ onFinished, navigation }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    setTimeout(() => {
  if (typeof onFinished === 'function') {
    onFinished();
  } else if (navigation) {
    navigation.replace('Welcome');
  }
}, 400);
    }, 1800);
    return () => clearTimeout(timer);
  }, [onFinished]);

  return (
    <View style={styles.container}>
      <StatusBar style="light" backgroundColor={Colors.primary} />
      {visible && (
        <View style={styles.content}>
          <MaterialCommunityIcons name="store" size={72} color={Colors.textOnPrimary} />
          <Text style={styles.appName}>AuraTech Store</Text>
          <Text style={styles.tagline}>Electronics &amp; Gadgets</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    alignItems: 'center',
  },
  appName: {
    ...Typography.h1,
    color: Colors.textOnPrimary,
    marginTop: 16,
  },
  tagline: {
    ...Typography.caption,
    color: Colors.primaryLight,
    marginTop: 6,
  },
});