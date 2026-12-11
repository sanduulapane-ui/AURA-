import React from 'react';
import { StyleSheet, Text, View, StatusBar, ScrollView } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors, Typography } from '../theme';
import CustomButton from '../components/CustomButton';

export default function WelcomeScreen({ onGetStarted, navigation }) {
  return (
    <View style={styles.container}>
      <StatusBar style="light" backgroundColor={Colors.primary} />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.iconContainer}>
          <MaterialCommunityIcons name="cart-outline" size={80} color={Colors.primary} />
        </View>

        <Text style={styles.heading}>Welcome to</Text>
        <Text style={styles.appName}>AuraTech Store</Text>
        <Text style={styles.subtitle}>
          Your one-stop shop for premium electronics &amp; gadgets.
        </Text>

        <View style={styles.features}>
          <View style={styles.featureItem}>
            <MaterialCommunityIcons name="shield-check" size={24} color={Colors.accent} />
            <Text style={styles.featureText}>Secure checkout</Text>
          </View>
          <View style={styles.featureItem}>
            <MaterialCommunityIcons name="truck-delivery" size={24} color={Colors.accent} />
            <Text style={styles.featureText}>Fast delivery</Text>
          </View>
          <View style={styles.featureItem}>
            <MaterialCommunityIcons name="headphones" size={24} color={Colors.accent} />
            <Text style={styles.featureText}>24/7 support</Text>
          </View>
        </View>

        <CustomButton
          title="Get Started"
          onPress={() => {
            if (typeof onGetStarted === 'function') {
              onGetStarted();
            } else if (navigation) {
              navigation.replace('Auth');
            }
          }}
          style={styles.getStartedButton}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
    paddingTop: 60,
    paddingBottom: 40,
  },
  iconContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  heading: {
    ...Typography.h2,
    marginBottom: 8,
  },
  appName: {
    fontSize: 34,
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    ...Typography.body,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: 24,
  },
  features: {
    width: '100%',
    gap: 14,
    marginBottom: 40,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  featureText: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    marginLeft: 10,
  },
  getStartedButton: {
    width: '100%',
    paddingVertical: 16,
  },
});