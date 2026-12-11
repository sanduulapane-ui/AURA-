import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Platform,
  Modal,
  Pressable,
  Alert,
  Image,
  StatusBar,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTheme } from '../context/ThemeContext';

const USER_KEY = '@auratech:user';

const BASE_MENU_ITEMS = [
  { label: 'Home', icon: 'home-outline', route: 'Home' },
  { label: 'Shopping Cart', icon: 'cart-outline', route: 'Cart' },
  { label: 'Order History', icon: 'history', route: 'Orders' },
  { label: 'Manage Store', icon: 'store-outline', route: 'ManageStore', adminOnly: true },
  { label: 'My Profile', icon: 'account-outline', route: 'Profile' },
];

const HEADER_ICONS = {
  Home: 'storefront-outline',
  'Shopping Cart': 'cart-outline',
  Checkout: 'credit-card-check-outline',
  'Order History': 'package-variant-closed',
  'Manage Store': 'shield-crown-outline',
  'My Profile': 'account-circle-outline',
};

export default function Header({ title, subtitle, onMenuPress, cartCount }) {
  const [menuVisible, setMenuVisible] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const navigation = useNavigation();
  const { isDark, colors, toggleTheme } = useTheme();

  useEffect(() => {
    const loadRole = async () => {
      try {
        const raw = await AsyncStorage.getItem(USER_KEY);
        const user = raw ? JSON.parse(raw) : null;
        setIsAdmin(user?.role === 'admin');
      } catch {
        setIsAdmin(false);
      }
    };
    loadRole();
  }, [menuVisible]);

  const visibleMenuItems = BASE_MENU_ITEMS.filter(
    (item) => !item.adminOnly || isAdmin
  );

  const handleMenuPress = () => {
    if (onMenuPress) {
      onMenuPress();
    } else {
      setMenuVisible(true);
    }
  };

  const handleNavigate = (routeName) => {
    setMenuVisible(false);
    navigation.navigate(routeName);
  };

  const handleSignOut = () => {
    setMenuVisible(false);
    Alert.alert('Sign Out', 'Do you want to sign out of Aura Market?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign Out',
        style: 'destructive',
        onPress: async () => {
          try {
            await AsyncStorage.removeItem(USER_KEY);
          } catch (e) {}
          const rootNav =
            navigation.getParent()?.getParent() || navigation.getParent() || navigation;
          rootNav.replace('Auth');
        },
      },
    ]);
  };

  const isHome = title === 'Home';
  const displayTitle = isHome ? 'Aura Market' : title;
  const displaySubtitle = isHome ? subtitle || 'Smart Tech & Gadgets' : subtitle;
  const centerIcon = HEADER_ICONS[title] || 'shopping-outline';

  return (
    <>
      <View style={[styles.outerWrapper, { backgroundColor: colors.background }]}>
        <View
          style={[
            styles.glassBar,
            {
              backgroundColor: colors.glassBg,
              borderColor: colors.glassBorder,
              shadowColor: colors.shadowColor,
            },
          ]}
        >
          {/* Left Glass Menu Pill */}
          <TouchableOpacity
            style={[
              styles.glassIconBtn,
              {
                backgroundColor: colors.glassIconBg,
                borderColor: colors.border,
              },
            ]}
            onPress={handleMenuPress}
            activeOpacity={0.75}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <MaterialCommunityIcons name="menu" size={22} color={colors.textPrimary} />
          </TouchableOpacity>

          {/* Center Brand / Screen Title Badge */}
          <View style={styles.centerWrap}>
            <View style={styles.titleRow}>
              <View
                style={[
                  styles.brandBadge,
                  { backgroundColor: colors.primary, shadowColor: colors.primary },
                ]}
              >
                <MaterialCommunityIcons
                  name={centerIcon}
                  size={17}
                  color={colors.textOnPrimary}
                />
              </View>
              <Text style={[styles.title, { color: colors.textPrimary }]} numberOfLines={1}>
                {displayTitle}
              </Text>
            </View>
            {!!displaySubtitle && (
              <Text style={[styles.subtitle, { color: colors.textSecondary }]} numberOfLines={1}>
                {displaySubtitle}
              </Text>
            )}
          </View>

          {/* Right Actions: Theme Toggle + Cart */}
          <View style={styles.rightActions}>
            <TouchableOpacity
              style={[
                styles.glassIconBtn,
                {
                  backgroundColor: colors.glassIconBg,
                  borderColor: colors.border,
                },
              ]}
              onPress={toggleTheme}
              activeOpacity={0.75}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <MaterialCommunityIcons
                name={isDark ? 'white-balance-sunny' : 'weather-night'}
                size={20}
                color={isDark ? colors.warning : colors.primary}
              />
            </TouchableOpacity>

            {cartCount != null && (
              <TouchableOpacity
                style={[
                  styles.glassIconBtn,
                  {
                    backgroundColor: colors.glassIconBg,
                    borderColor: colors.border,
                  },
                ]}
                onPress={() => navigation.navigate('Cart')}
                activeOpacity={0.75}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              >
                <MaterialCommunityIcons
                  name="cart-outline"
                  size={20}
                  color={colors.primary}
                />
                {cartCount > 0 && (
                  <View
                    style={[
                      styles.badge,
                      {
                        backgroundColor: colors.primary,
                        borderColor: colors.surface,
                      },
                    ]}
                  >
                    <Text style={[styles.badgeText, { color: colors.textOnPrimary }]}>
                      {cartCount}
                    </Text>
                  </View>
                )}
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>

      {/* Slide-out Glass Navigation Drawer */}
      <Modal
        visible={menuVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setMenuVisible(false)}
      >
        <Pressable style={styles.overlay} onPress={() => setMenuVisible(false)}>
          <Pressable
            style={[styles.drawer, { backgroundColor: colors.drawerBg }]}
            onPress={(e) => e.stopPropagation()}
          >
            <View style={styles.drawerHeader}>
              <View style={styles.brandRow}>
                <Image
                  source={require('../../assets/aura-logo.png')}
                  style={styles.drawerLogo}
                  resizeMode="contain"
                />
                <View>
                  <Text style={[styles.brandTitle, { color: colors.textPrimary }]}>
                    Aura Market
                  </Text>
                  <Text style={[styles.brandSub, { color: colors.textSecondary }]}>
                    {isAdmin ? 'Store Admin Mode' : 'Electronics & Gadgets'}
                  </Text>
                </View>
              </View>
              <TouchableOpacity onPress={() => setMenuVisible(false)} style={styles.closeBtn}>
                <MaterialCommunityIcons name="close" size={22} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>

            <View style={[styles.divider, { backgroundColor: colors.border }]} />

            <View style={styles.menuList}>
              {visibleMenuItems.map((item) => (
                <TouchableOpacity
                  key={item.route}
                  style={[styles.menuItem, { backgroundColor: colors.background }]}
                  onPress={() => handleNavigate(item.route)}
                >
                  <MaterialCommunityIcons name={item.icon} size={22} color={colors.primary} />
                  <Text style={[styles.menuItemText, { color: colors.textPrimary }]}>
                    {item.label}
                  </Text>
                  <MaterialCommunityIcons
                    name="chevron-right"
                    size={18}
                    color={colors.textSecondary}
                  />
                </TouchableOpacity>
              ))}

              {/* Theme Switch Row inside Drawer */}
              <TouchableOpacity
                style={[styles.menuItem, { backgroundColor: colors.background }]}
                onPress={toggleTheme}
              >
                <MaterialCommunityIcons
                  name={isDark ? 'white-balance-sunny' : 'weather-night'}
                  size={22}
                  color={isDark ? colors.warning : colors.primary}
                />
                <Text style={[styles.menuItemText, { color: colors.textPrimary }]}>
                  {isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                </Text>
              </TouchableOpacity>
            </View>

            <View style={styles.drawerFooter}>
              <View style={[styles.divider, { backgroundColor: colors.border }]} />
              <TouchableOpacity style={styles.signOutBtn} onPress={handleSignOut}>
                <MaterialCommunityIcons name="logout" size={20} color={colors.error} />
                <Text style={[styles.signOutText, { color: colors.error }]}>Sign Out</Text>
              </TouchableOpacity>
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}

const TOP_INSET = Platform.OS === 'android' ? (StatusBar.currentHeight || 24) + 8 : 48;

const styles = StyleSheet.create({
  outerWrapper: {
    paddingTop: TOP_INSET,
    paddingHorizontal: 14,
    paddingBottom: 10,
  },
  glassBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 10,
    borderWidth: 1,
    elevation: 4,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
  },
  glassIconBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  rightActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  centerWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },
  brandBadge: {
    width: 26,
    height: 26,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 2,
  },
  title: {
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0.2,
  },
  subtitle: {
    fontSize: 11,
    fontWeight: '500',
    marginTop: 2,
    textAlign: 'center',
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
    borderWidth: 1.5,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '800',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.5)',
    flexDirection: 'row',
  },
  drawer: {
    width: '76%',
    maxWidth: 310,
    height: '100%',
    paddingTop: Platform.OS === 'android' ? 44 : 54,
    paddingHorizontal: 20,
    paddingBottom: 28,
    justifyContent: 'space-between',
    elevation: 12,
    shadowColor: '#000',
    shadowOffset: { width: 4, height: 0 },
    shadowOpacity: 0.18,
    shadowRadius: 12,
  },
  drawerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  drawerLogo: {
    width: 72,
    height: 36,
  },
  brandTitle: {
    fontSize: 17,
    fontWeight: '700',
  },
  brandSub: {
    fontSize: 12,
    marginTop: 1,
  },
  closeBtn: {
    padding: 4,
  },
  divider: {
    height: 1,
    marginVertical: 10,
  },
  menuList: {
    flex: 1,
    marginTop: 8,
    gap: 6,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 13,
    paddingHorizontal: 12,
    borderRadius: 12,
    gap: 12,
  },
  menuItemText: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
  },
  drawerFooter: {
    marginTop: 'auto',
  },
  signOutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 12,
    gap: 10,
    marginTop: 4,
  },
  signOutText: {
    fontSize: 15,
    fontWeight: '600',
  },
});