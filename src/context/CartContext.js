/**
 * AuraTech Store - Cart & Store Products Context
 *
 * Persists shopping cart, recently viewed items, and store products
 * in @react-native-async-storage/async-storage.
 */

import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SAMPLE_PRODUCTS } from '../data/sampleProducts';

const CART_STORAGE_KEY = '@auratech:cart';
const RECENT_VIEWED_KEY = '@auratech:recentlyViewed';
const PRODUCTS_STORAGE_KEY = '@auratech:products';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [recentlyViewed, setRecentlyViewed] = useState([]);
  const [storeProducts, setStoreProducts] = useState(SAMPLE_PRODUCTS);
  const [productsLoaded, setProductsLoaded] = useState(false);

  // Load cart, recently viewed, and store products from AsyncStorage on app start
  useEffect(() => {
    const loadAll = async () => {
      try {
        const storedCart = await AsyncStorage.getItem(CART_STORAGE_KEY);
        if (storedCart) setCartItems(JSON.parse(storedCart));
      } catch (e) {
        console.warn('Failed to load cart', e);
      } finally {
        setIsLoaded(true);
      }

      try {
        const storedRecent = await AsyncStorage.getItem(RECENT_VIEWED_KEY);
        if (storedRecent) setRecentlyViewed(JSON.parse(storedRecent));
      } catch (e) {
        console.warn('Failed to load recently viewed', e);
      }

      try {
        const storedProducts = await AsyncStorage.getItem(PRODUCTS_STORAGE_KEY);
        if (storedProducts) {
          const parsed = JSON.parse(storedProducts);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setStoreProducts(parsed);
          }
        }
      } catch (e) {
        console.warn('Failed to load products', e);
      } finally {
        setProductsLoaded(true);
      }
    };

    loadAll();
  }, []);

  // Persist cart whenever it changes
  useEffect(() => {
    if (!isLoaded) return;
    try {
      AsyncStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch (e) {
      console.warn('Failed to save cart', e);
    }
  }, [cartItems, isLoaded]);

  // Persist store products whenever they change
  useEffect(() => {
    if (!productsLoaded) return;
    try {
      AsyncStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(storeProducts));
    } catch (e) {
      console.warn('Failed to save products', e);
    }
  }, [storeProducts, productsLoaded]);

  const addStoreProduct = useCallback((product) => {
    setStoreProducts((prev) => [product, ...prev]);
  }, []);

  const updateStoreProduct = useCallback((id, updatedFields) => {
    setStoreProducts((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updatedFields } : item))
    );
  }, []);

  const deleteStoreProduct = useCallback((id) => {
    setStoreProducts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const resetStoreProducts = useCallback((list = SAMPLE_PRODUCTS) => {
    setStoreProducts(list);
  }, []);

  const addToCart = useCallback((product, quantity = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      const next = existing
        ? prev.map((item) =>
            item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
          )
        : [...prev, { ...product, quantity }];
      return next;
    });
  }, []);

  const removeFromCart = useCallback((productId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId));
  }, []);

  const updateQuantity = useCallback((productId, quantity) => {
    if (quantity < 1) return;
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  }, []);

  const clearCart = useCallback(() => setCartItems([]), []);

  const addRecentlyViewed = useCallback((product) => {
    setRecentlyViewed((prev) => {
      const filtered = prev.filter((p) => p.id !== product.id);
      const next = [product, ...filtered].slice(0, 10);
      try {
        AsyncStorage.setItem(RECENT_VIEWED_KEY, JSON.stringify(next));
      } catch (e) {
        console.warn('Failed to save recently viewed', e);
      }
      return next;
    });
  }, []);

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = Math.round(subtotal * 0.08 * 100) / 100; // 8% tax
  const total = subtotal + tax;
  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const value = {
    cartItems,
    isLoaded,
    itemCount,
    subtotal,
    tax,
    total,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    recentlyViewed,
    addRecentlyViewed,
    storeProducts,
    addStoreProduct,
    updateStoreProduct,
    deleteStoreProduct,
    resetStoreProducts,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within a CartProvider');
  return ctx;
};

export default CartContext;