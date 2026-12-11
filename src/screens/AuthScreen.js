import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  StatusBar,
  Image,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors, Typography } from '../theme';
import CustomButton from '../components/CustomButton';

const USER_KEY = '@auratech:user';

export default function AuthScreen({ navigation }) {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);

  const getRoleFromEmail = (userEmail) =>
    userEmail.trim().toLowerCase().includes('admin') ? 'admin' : 'customer';

  const handleSubmit = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Missing Fields', 'Please enter your email and password.');
      return;
    }

    if (!isLogin && !name.trim()) {
      Alert.alert('Missing Name', 'Please enter your full name to register.');
      return;
    }

    try {
      const savedRaw = await AsyncStorage.getItem(USER_KEY);
      const savedUser = savedRaw ? JSON.parse(savedRaw) : null;
      const role = getRoleFromEmail(email);

      if (isLogin) {
        if (savedUser && savedUser.email?.toLowerCase() === email.trim().toLowerCase()) {
          if (savedUser.password && savedUser.password !== password) {
            Alert.alert('Invalid Password', 'The password you entered is incorrect.');
            return;
          }
          const updatedSession = { ...savedUser, role };
          await AsyncStorage.setItem(USER_KEY, JSON.stringify(updatedSession));
          navigation.replace('AppTabs');
        } else {
          const demoUser = {
            name: role === 'admin' ? 'Store Admin' : email.split('@')[0] || 'Aura Customer',
            email: email.trim(),
            phone: '+94 77 123 4567',
            password,
            role,
          };
          await AsyncStorage.setItem(USER_KEY, JSON.stringify(demoUser));
          navigation.replace('AppTabs');
        }
      } else {
        const newUser = {
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim() || '+94 77 123 4567',
          password,
          role,
        };
        await AsyncStorage.setItem(USER_KEY, JSON.stringify(newUser));
        Alert.alert('Account Created', `Welcome to Aura Market, ${newUser.name}!`, [
          { text: 'Continue', onPress: () => navigation.replace('AppTabs') },
        ]);
      }
    } catch (e) {
      Alert.alert('Error', 'Something went wrong. Please try again.');
    }
  };

  const handleGuestLogin = async () => {
    try {
      const guestUser = {
        name: 'Guest Shopper',
        email: 'guest@auramarket.com',
        phone: '',
        role: 'guest',
      };
      await AsyncStorage.setItem(USER_KEY, JSON.stringify(guestUser));
      navigation.replace('AppTabs');
    } catch (e) {
      navigation.replace('AppTabs');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar style="dark" backgroundColor={Colors.background} />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.logoWrap}>
          <Image
            source={require('../../assets/aura-logo.png')}
            style={styles.logoImage}
            resizeMode="contain"
          />
          <Text style={styles.subtitle}>
            {isLogin ? 'Sign in to continue shopping' : 'Create your Aura Market account'}
          </Text>
        </View>

        {/* Login / Register Switch Tabs */}
        <View style={styles.toggleRow}>
          <TouchableOpacity
            style={[styles.toggleBtn, isLogin && styles.toggleActive]}
            onPress={() => setIsLogin(true)}
          >
            <Text style={[styles.toggleText, isLogin && styles.toggleTextActive]}>Login</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.toggleBtn, !isLogin && styles.toggleActive]}
            onPress={() => setIsLogin(false)}
          >
            <Text style={[styles.toggleText, !isLogin && styles.toggleTextActive]}>Register</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.card}>
          {!isLogin && (
            <>
              <Text style={styles.label}>Full Name</Text>
              <View style={styles.inputWrap}>
                <MaterialCommunityIcons name="account-outline" size={20} color={Colors.textSecondary} />
                <TextInput
                  style={styles.input}
                  placeholder="Enter your full name"
                  placeholderTextColor={Colors.textMuted}
                  value={name}
                  onChangeText={setName}
                />
              </View>
            </>
          )}

          <Text style={styles.label}>Email Address</Text>
          <View style={styles.inputWrap}>
            <MaterialCommunityIcons name="email-outline" size={20} color={Colors.textSecondary} />
            <TextInput
              style={styles.input}
              placeholder="you@example.com"
              placeholderTextColor={Colors.textMuted}
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
          </View>

          {!isLogin && (
            <>
              <Text style={styles.label}>Phone Number (Optional)</Text>
              <View style={styles.inputWrap}>
                <MaterialCommunityIcons name="phone-outline" size={20} color={Colors.textSecondary} />
                <TextInput
                  style={styles.input}
                  placeholder="+94 77 123 4567"
                  placeholderTextColor={Colors.textMuted}
                  keyboardType="phone-pad"
                  value={phone}
                  onChangeText={setPhone}
                />
              </View>
            </>
          )}

          <Text style={styles.label}>Password</Text>
          <View style={styles.inputWrap}>
            <MaterialCommunityIcons name="lock-outline" size={20} color={Colors.textSecondary} />
            <TextInput
              style={styles.input}
              placeholder="Enter password"
              placeholderTextColor={Colors.textMuted}
              secureTextEntry={!showPass}
              value={password}
              onChangeText={setPassword}
            />
            <TouchableOpacity onPress={() => setShowPass(!showPass)}>
              <MaterialCommunityIcons
                name={showPass ? 'eye-off-outline' : 'eye-outline'}
                size={20}
                color={Colors.textSecondary}
              />
            </TouchableOpacity>
          </View>

          <CustomButton
            title={isLogin ? 'Sign In' : 'Create Account'}
            onPress={handleSubmit}
            style={styles.submitBtn}
          />

          <TouchableOpacity style={styles.guestBtn} onPress={handleGuestLogin}>
            <MaterialCommunityIcons name="account-arrow-right-outline" size={18} color={Colors.primary} />
            <Text style={styles.guestText}>Continue as Guest</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  scroll: { flexGrow: 1, justifyContent: 'center', padding: 20 },
  logoWrap: { alignItems: 'center', marginBottom: 20 },
  logoImage: {
    width: 290,
    height: 175,
    marginBottom: 6,
  },
  subtitle: { ...Typography.bodySmall, color: Colors.textSecondary, marginTop: 2 },
  toggleRow: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 4,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 16,
  },
  toggleBtn: { flex: 1, paddingVertical: 10, borderRadius: 9, alignItems: 'center' },
  toggleActive: { backgroundColor: Colors.primary },
  toggleText: { ...Typography.bodySmall, fontWeight: '700', color: Colors.textSecondary },
  toggleTextActive: { color: Colors.textOnPrimary },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  label: { ...Typography.caption, fontWeight: '700', color: Colors.textSecondary, marginBottom: 6, marginTop: 10 },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 48,
  },
  input: { flex: 1, marginLeft: 10, color: Colors.textPrimary, ...Typography.body },
  submitBtn: { marginTop: 20 },
  guestBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    height: 46,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: Colors.primary,
    backgroundColor: Colors.primaryLight,
    gap: 6,
  },
  guestText: { ...Typography.bodySmall, color: Colors.primaryDark, fontWeight: '700' },
});