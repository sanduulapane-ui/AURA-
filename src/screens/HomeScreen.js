import React, { useState, useEffect, useCallback } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  StatusBar,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors, Typography } from '../theme';
import Header from '../components/Header';
import CategoryChip from '../components/CategoryChip';
import ProductCard from '../components/ProductCard';
import CustomButton from '../components/CustomButton';
import { useCart } from '../context/CartContext';
import { getProducts, seedSampleProducts } from '../services/apiService';
import { CATEGORIES } from '../data/sampleProducts';

export default function HomeScreen({ navigation }) {
  const { cartItems, addToCart, addRecentlyViewed, storeProducts } = useCart();
  const [firestoreProducts, setFirestoreProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [useFirestore, setUseFirestore] = useState(false);

  const fetchProducts = useCallback(async () => {
    if (!useFirestore) return;
    try {
      setLoading(true);
      const data = await getProducts();
      setFirestoreProducts(data && data.length > 0 ? data : storeProducts);
    } catch (e) {
      console.warn('Failed to fetch products', e);
      setFirestoreProducts(storeProducts);
    } finally {
      setLoading(false);
    }
  }, [useFirestore, storeProducts]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleSeed = async () => {
    try {
      const count = await seedSampleProducts();
      await fetchProducts();
      alert(`Seeded ${count} sample products to Firestore!`);
    } catch (e) {
      alert('Seed failed. Add your Firebase keys in src/config/firebaseConfig.js');
    }
  };

  const activeProducts = useFirestore ? firestoreProducts : storeProducts;

  const filtered = activeProducts.filter(
    (p) =>
      (selectedCategory === 'All' || p.category === selectedCategory) &&
      p.name.toLowerCase().includes(query.toLowerCase())
  );

  const handleAddToCart = (product) => {
    addToCart(product);
    addRecentlyViewed(product);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
      <Header
        title="Home"
        subtitle="Discover the latest gadgets"
        cartCount={cartItems.reduce((sum, i) => sum + i.quantity, 0)}
      />

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.banner}>
          <View style={styles.bannerText}>
            <Text style={styles.bannerTitle}>Summer Tech Sale </Text>
            <Text style={styles.bannerSubtitle}>Up to 30% off on selected gadgets</Text>
            <CustomButton title="Shop Now" variant="outline" style={styles.bannerButton} />
          </View>
          <MaterialCommunityIcons name="rocket-launch" size={72} color="#ffffff" style={styles.bannerIcon} />
        </View>

        <View style={styles.searchContainer}>
          <MaterialCommunityIcons name="magnify" size={20} color={Colors.textSecondary} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search products..."
            value={query}
            onChangeText={setQuery}
            placeholderTextColor={Colors.textMuted}
          />
        </View>

        <View style={styles.chipsContainer}>
          {CATEGORIES.map((cat) => (
            <CategoryChip
              key={cat}
              category={cat}
              isSelected={selectedCategory === cat}
              onPress={() => setSelectedCategory(cat)}
            />
          ))}
        </View>

        {useFirestore && (
          <TouchableOpacity style={styles.seedButton} onPress={handleSeed}>
            <MaterialCommunityIcons name="database-plus" size={18} color={Colors.primary} />
            <Text style={styles.seedText}>Seed Sample Products to Firestore</Text>
          </TouchableOpacity>
        )}

        <Text style={styles.sectionTitle}>Featured Products</Text>

        {loading ? (
          <View style={styles.loading}>
            <ActivityIndicator size="large" color={Colors.primary} />
          </View>
        ) : filtered.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyText}>No products found</Text>
          </View>
        ) : (
          <View style={styles.listContent}>
            {filtered.map((item) => (
              <ProductCard
                key={`${item.id}-${item.name}-${item.price}`}
                product={item}
                onPress={() => navigation.navigate('ProductDetails', { productId: item.id })}
                onAddToCart={handleAddToCart}
              />
            ))}
          </View>
        )}
      </ScrollView>

      <View style={styles.toggleBar}>
        <Text style={styles.toggleLabel}>Use Firestore</Text>
        <TouchableOpacity
          style={[styles.toggleSwitch, useFirestore && styles.toggleSwitchOn]}
          onPress={() => setUseFirestore((v) => !v)}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 90,
  },
  banner: {
    backgroundColor: Colors.primary,
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  bannerText: {
    flex: 1,
  },
  bannerTitle: {
    color: Colors.textOnPrimary,
    fontSize: 22,
    fontWeight: 'bold',
  },
  bannerSubtitle: {
    color: Colors.primaryLight,
    fontSize: 14,
    marginTop: 6,
  },
  bannerButton: {
    marginTop: 12,
    paddingHorizontal: 14,
    paddingVertical: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(252, 252, 252, 0.3)',
  },
  bannerIcon: {
    opacity: 0.2,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    marginBottom: 16,
    paddingHorizontal: 12,
    height: 50,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: Colors.textPrimary,
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 16,
  },
  sectionTitle: {
    ...Typography.h3,
    marginBottom: 12,
  },
  loading: {
    padding: 40,
    alignItems: 'center',
  },
  empty: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    ...Typography.body,
    color: Colors.textSecondary,
  },
  listContent: {
    paddingBottom: 24,
  },
  seedButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primaryLight,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 16,
  },
  seedText: {
    color: Colors.primaryDark,
    fontSize: 13,
    fontWeight: '600',
    marginLeft: 8,
  },
  toggleBar: {
    position: 'absolute',
    bottom: 24,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 6,
    elevation: 2,
    shadowColor: Colors.shadowColor,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  toggleLabel: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginRight: 8,
  },
  toggleSwitch: {
    width: 40,
    height: 22,
    borderRadius: 11,
    backgroundColor: Colors.border,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  toggleSwitchOn: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
});