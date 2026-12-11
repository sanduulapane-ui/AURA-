import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Image, Platform } from 'react-native';
import { Colors, Typography } from '../theme';

export default function ProductCard({ product, onPress, onAddToCart }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.imageContainer}>
        <Image
          style={styles.image}
          source={{ uri: product.image }}
          defaultSource={{ uri: 'https://via.placeholder.com/150' }}
        />
        {product.stock === 0 && (
          <View style={styles.soldOutBadge}>
            <Text style={styles.soldOutText}>Out of Stock</Text>
          </View>
        )}
      </View>

      <View style={styles.content}>
        <View style={styles.row}>
          <Text style={styles.category} color={Colors.textSecondary}>
            {product.category}
          </Text>
          <Text style={styles.ratingRow}>
            {'★'} {product.rating}
          </Text>
        </View>
        <Text style={styles.title} numberOfLines={1}>
          {product.name}
        </Text>
        <Text style={styles.price}>Rs.{product.price.toLocaleString()}</Text>
      </View>

      {onAddToCart && product.stock > 0 && (
        <TouchableOpacity style={styles.addButton} onPress={(e) => {
          e.stopPropagation();
          onAddToCart(product);
        }}>
          <Text style={styles.addText}>+</Text>
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 16,
    elevation: 2,
    shadowColor: Colors.shadowColor,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
  },
  imageContainer: {
    width: '100%',
    height: 160,
    backgroundColor: Colors.borderLight,
  },
  image: {
    width: '100%',
    height: '100%',
    ...Platform.select({
      ios: { contentFit: 'cover' },
    }),
    resizeMode: 'cover',
  },
  soldOutBadge: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: 'rgba(30, 41, 59, 0.85)',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  soldOutText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  content: {
    padding: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  category: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    ...Typography.h4,
    marginBottom: 4,
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  addButton: {
    position: 'absolute',
    bottom: 12,
    right: 12,
    backgroundColor: Colors.primary,
    borderRadius: 10,
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
    shadowColor: Colors.shadowColor,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  addText: {
    color: Colors.textOnPrimary,
    fontSize: 20,
    fontWeight: 'bold',
    lineHeight: 30,
  },
});