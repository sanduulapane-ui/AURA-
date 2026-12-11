import React, { useState, useCallback, useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView, StatusBar, TouchableOpacity, Alert, TextInput, Image } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors, Typography } from '../theme';
import Header from '../components/Header';
import { useCart } from '../context/CartContext';

const USER_KEY = '@auratech:user';

export default function ProfileScreen({ navigation }) {
  const { itemCount, subtotal, recentlyViewed } = useCart();
  const [profile, setProfile] = useState({ name: 'Aura Customer', email: 'customer@auratech.example', phone: '+94 77 123 4567' });
  const [editing, setEditing] = useState(false);
  const [editValue, setEditValue] = useState(profile.name);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(USER_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          setProfile((prev) => ({ ...prev, ...parsed }));
          setEditValue(parsed.name || 'Aura Customer');
        }
      } catch (e) {}
    })();
  }, []);

  const saveProfile = useCallback(async () => {
    const updated = { ...profile, name: editValue.trim() || profile.name };
    setProfile(updated);
    setEditing(false);
    try {
      await AsyncStorage.setItem(USER_KEY, JSON.stringify(updated));
    } catch (e) {}
    Alert.alert('Profile saved', 'Your preferences are stored locally.');
  }, [profile, editValue]);

  const handleLogout = () => {
    Alert.alert('Logout', 'Do you want to sign out of your account?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: () => {
          navigation.getParent()?.replace('Auth');
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" backgroundColor={Colors.background} />
      <Header title="Profile" subtitle="Account & preferences" />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false} style={styles.flex1}>
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <MaterialCommunityIcons name="account" size={44} color={Colors.primary} />
          </View>
          <View style={styles.profileInfo}>
            {editing ? (
              <TextInput style={styles.nameInput} value={editValue} onChangeText={setEditValue} autoFocus />
            ) : (
              <Text style={styles.profileName}>{profile.name}</Text>
            )}
            <Text style={styles.profileEmail}>{profile.email}</Text>
            {editing ? (
              <TouchableOpacity style={styles.saveBtn} onPress={saveProfile}>
                <MaterialCommunityIcons name="check" size={20} color={Colors.textOnPrimary} />
              </TouchableOpacity>
            ) : (
              <TouchableOpacity style={styles.editBtn} onPress={() => { setEditValue(profile.name); setEditing(true); }}>
                <MaterialCommunityIcons name="pencil" size={20} color={Colors.primary} />
              </TouchableOpacity>
            )}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Session & Preferences</Text>
          <ProfileRow icon="cart" label="Cart Items" value={String(itemCount)} onPress={() => navigation.navigate('Cart')} />
          <ProfileRow icon="currency-usd" label="Cart Subtotal" value={`Rs. ${subtotal.toFixed(2)}`} onPress={() => navigation.navigate('Cart')} />
          <ProfileRow icon="history" label="Recently Viewed" value={String(recentlyViewed.length)} onPress={() => navigation.navigate('Home')} />
          <ProfileRow icon="logout" label="Logout" value="" onPress={handleLogout} />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recently Viewed</Text>
          {recentlyViewed.length === 0 ? (
            <Text style={styles.emptyText}>No recently viewed items yet.</Text>
          ) : (
            <View style={styles.recentList}>
              {recentlyViewed.map((p) => (
                <TouchableOpacity
                  key={p.id}
                  style={styles.recentItem}
                  onPress={() =>
                    navigation.navigate('Home', {
                      screen: 'ProductDetails',
                      params: { productId: p.id },
                    })
                  }
                >
                  <RecentImage uri={p.image} style={styles.recentImage} />
                  <View style={styles.recentInfo}>
                    <Text style={styles.recentName}>{p.name}</Text>
                    <Text style={styles.recentPrice}>Rs. {Number(p.price || 0).toFixed(2)}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>AuraTech Store • Handheld Device Programming I</Text>
          <Text style={styles.footerText}>Expo SDK 58 • Expo Go compatible</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const ProfileRow = ({ icon, label, value, onPress }) => (
  <TouchableOpacity style={styles.row} onPress={onPress}>
    <MaterialCommunityIcons name={icon} size={20} color={Colors.textSecondary} />
    <View style={styles.rowInfo}>
      <Text style={styles.rowLabel}>{label}</Text>
    </View>
    {!!value && <Text style={styles.rowValue}>{value}</Text>}
    <MaterialCommunityIcons name="chevron-right" size={18} color={Colors.textMuted} />
  </TouchableOpacity>
);

const RecentImage = ({ uri, style }) => {
  const [imgUri, setImgUri] = useState(uri || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600');
  return (
    <Image
      style={style}
      source={{ uri: imgUri }}
      onError={() => setImgUri('https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600')}
    />
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  flex1: { flex: 1 },
  scrollContent: { paddingHorizontal: 16, paddingBottom: 24 },
  profileCard: { backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border, borderRadius: 18, padding: 20, marginBottom: 16, alignItems: 'center', elevation: 2, shadowColor: Colors.shadowColor, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 6 },
  avatar: { width: 72, height: 72, borderRadius: 36, backgroundColor: Colors.primaryLight, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  profileInfo: { alignItems: 'center' },
  profileName: { ...Typography.h3, marginBottom: 4 },
  profileEmail: { ...Typography.bodySmall, color: Colors.textSecondary },
  nameInput: { ...Typography.h3, color: Colors.textPrimary, textAlign: 'center', marginBottom: 4 },
  saveBtn: { marginTop: 8, backgroundColor: Colors.primary, padding: 6, borderRadius: 8 },
  editBtn: { marginTop: 8 },
  section: { marginBottom: 16 },
  sectionTitle: { ...Typography.h4, marginBottom: 10 },
  row: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border, borderRadius: 12, padding: 14, marginBottom: 8 },
  rowInfo: { flex: 1 },
  rowLabel: { ...Typography.body, marginLeft: 12, flex: 1 },
  rowValue: { ...Typography.body, fontWeight: '700', color: Colors.primary },
  emptyText: { ...Typography.body, color: Colors.textSecondary, textAlign: 'center', marginVertical: 20 },
  recentList: { gap: 10 },
  recentItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border, borderRadius: 12, padding: 10 },
  recentImage: { width: 56, height: 56, borderRadius: 8, backgroundColor: Colors.borderLight },
  recentInfo: { flex: 1, marginHorizontal: 10 },
  recentName: { ...Typography.bodySmall, fontWeight: '700', marginBottom: 2 },
  recentPrice: { ...Typography.caption, color: Colors.textSecondary },
  footer: { alignItems: 'center', paddingVertical: 20 },
  footerText: { ...Typography.caption, color: Colors.textMuted },
});