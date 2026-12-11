import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  StatusBar,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors, Typography } from '../theme';
import Header from '../components/Header';
import CustomButton from '../components/CustomButton';
import { useCart } from '../context/CartContext';
import { getProductById } from '../services/apiService';

export default function ProductDetailsScreen({ route, navigation }) {
  const { cartItems, addToCart, addRecentlyViewed } = useCart();
  const productId = route.params?.productId;
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const load = async () => {
      try {
        let data = null;
        try {
          data = await getProductById(productId);
        } catch (e) {
          console.warn('Firestore unavailable, using local sample data', e);
        }
        if (!data) {
          const { SAMPLE_PRODUCTS } = require('../data/sampleProducts');
          data = SAMPLE_PRODUCTS.find((p) => p.id === productId) || null;
        }
        setProduct(data);
      } catch (e) {
        console.warn('Failed to load product', e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [productId]);

  const inCart = product ? cartItems.some((i) => i.id === product.id) : false;
  const cartItem = product ? cartItems.find((i) => i.id === product.id) : null;

  if (loading) {
    return (
      <View style={styles.container}>
        <StatusBar style="dark" backgroundColor={Colors.background} />
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  if (!product) {
    return (
      <View style={styles.container}>
        <StatusBar style="dark" backgroundColor={Colors.background} />
        <Header title="Product Details" />
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Text style={styles.errorText}>Product not found</Text>
          <CustomButton title="Back to Home" onPress={() => navigation.goBack()} />
        </ScrollView>
      </View>
    );
  }

  const isInStock = product.stock > 0;
  const canAdd = isInStock && quantity <= product.stock;

  return (
    <View style={styles.container}>
      <StatusBar style="dark" backgroundColor={Colors.background} />
      <Header title={product.name} subtitle={product.category} />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        style={styles.scrollView}
      >
        <Image
          style={styles.image}
          source={{ uri: product.image }}
          defaultSource={{ uri: 'https://via.placeholder.com/400' }}
        />

        <View style={styles.row}>
          <View style={styles.badgeContainer}>
            <Text style={styles.badge}>{product.category}</Text>
          </View>
          {product.stock === 0 ? (
            <View style={styles.stockBadge}>
              <Text style={styles.stockText}>Out of Stock</Text>
            </View>
          ) : (
            <View style={styles.stockBadge}>
              <Text style={styles.stockText}>In Stock ({product.stock})</Text>
            </View>
          )}
        </View>

        <Text style={styles.title}>{product.name}</Text>
        <Text style={styles.price}>Rs. {product.price.toLocaleString()}</Text>
        <Text style={styles.rating}>
          {'★ '}{product.rating} ({Math.floor(product.stock / 10)} reviews)
        </Text>

        <View style={styles.divider} />

        <Text style={styles.subheading}>Description</Text>
        <Text style={styles.description}>{product.description}</Text>

        <View style={styles.divider} />

        <Text style={styles.subheading}>Specifications</Text>
        {Object.entries(product.specifications || {}).map(([key, value]) => (
          <View key={key} style={styles.specRow}>
            <Text style={styles.specKey}>{key}:</Text>
            <Text style={styles.specValue}>{value}</Text>
          </View>
        ))}

        <View style={styles.divider} />

        <View style={styles.quantitySection}>
          <Text style={styles.subheading}>Quantity</Text>
          <View style={styles.quantityControls}>
            <TouchableOpacity
              style={[styles.qtyButton, !canAdd && styles.qtyDisabled]}
              onPress={() => {
                if (quantity > 1) setQuantity(quantity - 1);
              }}
              disabled={quantity <= 1}
            >
              <Text style={styles.qtyText}>−</Text>
            </TouchableOpacity>
            <Text style={styles.qtyValue}>{quantity}</Text>
            <TouchableOpacity
              style={[styles.qtyButton, !canAdd && styles.qtyDisabled]}
              onPress={() => {
                if (isInStock && quantity < product.stock) setQuantity(quantity + 1);
              }}
              disabled={quantity >= product.stock}
            >
              <Text style={styles.qtyText}>+</Text>
            </TouchableOpacity>
          </View>
          {!isInStock && <Text style={styles.outOfStock}>Out of stock</Text>}
        </View>

        <View style={styles.actionContainer}>
          <CustomButton
            title={inCart ? 'Added to Cart' : 'Add to Cart'}
            variant={inCart ? 'ghost' : 'primary'}
            loading={false}
            disabled={!canAdd || inCart}
            onPress={() => {
              addToCart(product, quantity);
              addRecentlyViewed(product);
              Alert.alert('Added to Cart', `{product.name} xRs.{quantity} added.`);
            }}
            style={styles.addButton}
          />
        </View>
      </ScrollView>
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
    paddingBottom: 100,
  },
  image: {
    width: '100%',
    height: 300,
    backgroundColor: Colors.borderLight,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 4,
  },
  badgeContainer: {
    flex: 1,
  },
  badge: {
    backgroundColor: Colors.primaryLight,
    color: Colors.primaryDark,
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
  },
  stockBadge: {
    alignSelf: 'flex-start',
  },
  stockText: {
    backgroundColor: Colors.accentLight,
    color: Colors.accentDark,
    fontSize: 12,
    fontWeight: '700',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
  },
  title: {
    ...Typography.h3,
    marginHorizontal: 16,
    marginTop: 12,
  },
  price: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.primary,
    marginHorizontal: 16,
    marginTop: 4,
  },
  rating: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginHorizontal: 16,
    marginTop: 4,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginVertical: 16,
    marginHorizontal: 16,
  },
  subheading: {
    ...Typography.h4,
    marginHorizontal: 16,
    marginBottom: 8,
  },
  description: {
    ...Typography.body,
    color: Colors.textSecondary,
    marginHorizontal: 16,
    lineHeight: 22,
  },
  specRow: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginVertical: 4,
  },
  specKey: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    width: 110,
  },
  specValue: {
    ...Typography.bodySmall,
    color: Colors.textPrimary,
  },
  quantitySection: {
    marginHorizontal: 16,
    marginBottom: 20,
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  qtyButton: {
    backgroundColor: Colors.primary,
    borderRadius: 10,
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
    shadowColor: Colors.shadowColor,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  qtyDisabled: {
    backgroundColor: Colors.borderLight,
  },
  qtyText: {
    color: Colors.textOnPrimary,
    fontSize: 20,
    fontWeight: 'bold',
  },
  qtyValue: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginHorizontal: 10,
  },
  outOfStock: {
    color: Colors.error,
    fontSize: 14,
    fontWeight: '600',
    marginTop: 6,
  },
  actionContainer: {
    marginHorizontal: 16,
    marginBottom: 24,
  },
  addButton: {
    width: '100%',
    paddingVertical: 16,
  },
});