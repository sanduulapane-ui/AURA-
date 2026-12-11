import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  StatusBar,
  Alert,
  Modal,
  TextInput,
  TouchableOpacity,
  Pressable,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors, Typography } from '../theme';
import Header from '../components/Header';
import CustomButton from '../components/CustomButton';
import { useCart } from '../context/CartContext';
import { addProduct, updateProduct, deleteProduct, seedSampleProducts } from '../services/apiService';
import { SAMPLE_PRODUCTS } from '../data/sampleProducts';

export default function ManageStoreScreen() {
  const {
    storeProducts,
    addStoreProduct,
    updateStoreProduct,
    deleteStoreProduct,
    resetStoreProducts,
  } = useCart();

  const [formModal, setFormModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    name: '',
    category: 'Smartphones',
    price: '',
    stock: '',
    description: '',
    image: '',
  });
  const [seedLoading, setSeedLoading] = useState(false);
  const CATEGORIES = ['Smartphones', 'Laptops', 'Audio', 'Accessories'];

  const openForm = (p = null) => {
    setEditing(p);
    setForm(
      p
        ? {
            name: p.name,
            category: p.category,
            price: String(p.price ?? ''),
            stock: String(p.stock ?? ''),
            description: p.description || '',
            image: typeof p.image === 'string' ? p.image : '',
          }
        : {
            name: '',
            category: 'Smartphones',
            price: '',
            stock: '',
            description: '',
            image: '',
          }
    );
    setFormModal(true);
  };

  const saveProduct = async () => {
    if (!form.name.trim() || !form.price.trim() || !form.stock.trim()) {
      Alert.alert('Missing Fields', 'Please fill product name, price, and stock.');
      return;
    }

    const imageValue =
      form.image.trim() ||
      (editing?.image && typeof editing.image !== 'string' ? editing.image : '') ||
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600';

    const payload = {
      name: form.name.trim(),
      category: form.category,
      price: Number(form.price) || 0,
      stock: Number(form.stock) || 0,
      description: form.description.trim(),
      specifications: editing?.specifications || {},
      rating: editing?.rating || 4.5,
      image: imageValue,
    };

    if (editing) {
      updateStoreProduct(editing.id, payload);
      setFormModal(false);
      Alert.alert('Updated', 'Product updated.');

      if (!String(editing.id).startsWith('local_')) {
        try {
          await updateProduct(editing.id, payload);
        } catch (e) {
          console.warn('Firestore update skipped:', e);
        }
      }
    } else {
      setFormModal(false);
      try {
        const created = await addProduct(payload);
        addStoreProduct(created);
        Alert.alert('Created', 'Product added to Firestore!');
      } catch (e) {
        console.warn('Firestore add skipped:', e);
        const newProduct = { id: `local_${Date.now()}`, ...payload };
        addStoreProduct(newProduct);
        Alert.alert('Created', 'Product added to local store!');
      }
    }
  };

  const removeProduct = (id) => {
    Alert.alert('Delete Product', 'Are you sure you want to remove this product?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          deleteStoreProduct(id);
          if (!String(id).startsWith('local_')) {
            try {
              await deleteProduct(id);
            } catch (e) {
              console.warn('Firestore delete skipped:', e);
            }
          }
          Alert.alert('Deleted', 'Product removed.');
        },
      },
    ]);
  };

  const handleSeed = async () => {
    setSeedLoading(true);
    try {
      const n = await seedSampleProducts();
      resetStoreProducts(SAMPLE_PRODUCTS);
      Alert.alert('Seeded', `${n} sample products added.`);
    } catch {
      resetStoreProducts(SAMPLE_PRODUCTS);
      Alert.alert('Loaded', 'Sample products restored.');
    } finally {
      setSeedLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
      <Header title="Manage Store" subtitle="You can manage your store's products here" />
      <View style={styles.toolbar}>
        <TouchableOpacity
          style={[styles.seedBtn, seedLoading && styles.seedLoading]}
          onPress={handleSeed}
          disabled={seedLoading}
        >
          <MaterialCommunityIcons
            name="database"
            size={18}
            color={seedLoading ? '#FFFFFF' : Colors.primary}
          />
          <Text style={[styles.seedText, seedLoading && { color: '#FFFFFF' }]}>
            {seedLoading ? 'Seeding...' : 'Seed Sample Products'}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.addBtn} onPress={() => openForm()}>
          <MaterialCommunityIcons name="plus" size={20} color={Colors.textOnPrimary} />
          <Text style={styles.addText}>Add Product</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        style={styles.flex1}
      >
        {storeProducts.length === 0 ? (
          <View style={styles.empty}>
            <MaterialCommunityIcons name="package-remove" size={56} color={Colors.textMuted} />
            <Text style={styles.emptyTitle}>No products in store</Text>
            <Text style={styles.emptySub}>
              Tap "Add Product" to create one, or seed sample products.
            </Text>
          </View>
        ) : (
          storeProducts.map((item) => (
            <View key={item.id} style={styles.card}>
              <View style={styles.cardRow}>
                <View style={styles.cardInfo}>
                  <Text style={styles.cardName}>{item.name}</Text>
                  <Text style={styles.cardCat}>{item.category}</Text>
                </View>
                <Text style={styles.cardPrice}>
                  Rs. {Number(item.price ?? 0).toLocaleString()}
                </Text>
              </View>
              <Text style={styles.cardStock}>Stock: {item.stock ?? 0}</Text>
              {!!item.description && <Text style={styles.cardDesc}>{item.description}</Text>}
              <View style={styles.cardActions}>
                <TouchableOpacity style={styles.editBtn} onPress={() => openForm(item)}>
                  <MaterialCommunityIcons name="pencil" size={16} color={Colors.primary} />
                  <Text style={styles.editText}>Edit</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.delBtn} onPress={() => removeProduct(item.id)}>
                  <MaterialCommunityIcons name="delete" size={16} color={Colors.error} />
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}
      </ScrollView>

      <Modal
        visible={formModal}
        transparent
        animationType="fade"
        onRequestClose={() => setFormModal(false)}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.backdrop}
        >
          <Pressable style={StyleSheet.absoluteFill} onPress={() => setFormModal(false)} />
          <View style={styles.modal}>
            <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
              <Text style={styles.mtitle}>{editing ? 'Update Product' : 'Add New Product'}</Text>

              <Text style={styles.mlabel}>Product Name</Text>
              <TextInput
                style={styles.minput}
                value={form.name}
                onChangeText={(v) => setForm({ ...form, name: v })}
                placeholder="e.g. Headphone"
                placeholderTextColor={Colors.textMuted}
              />

              <Text style={styles.mlabel}>Category</Text>
              <View style={styles.catRow}>
                {CATEGORIES.map((c) => (
                  <TouchableOpacity
                    key={c}
                    style={[styles.chip, form.category === c && styles.chipActive]}
                    onPress={() => setForm({ ...form, category: c })}
                  >
                    <Text
                      style={[
                        styles.chipText,
                        form.category === c && { color: Colors.textOnPrimary, fontWeight: '700' },
                      ]}
                    >
                      {c}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.mlabel}>Price (Rs.)</Text>
              <TextInput
                style={styles.minput}
                value={form.price}
                onChangeText={(v) => setForm({ ...form, price: v })}
                keyboardType="numeric"
                placeholder="e.g. 5500"
                placeholderTextColor={Colors.textMuted}
              />

              <Text style={styles.mlabel}>Stock</Text>
              <TextInput
                style={styles.minput}
                value={form.stock}
                onChangeText={(v) => setForm({ ...form, stock: v })}
                keyboardType="numeric"
                placeholder="e.g. 40"
                placeholderTextColor={Colors.textMuted}
              />

              <Text style={styles.mlabel}>Image URL</Text>
              <TextInput
                style={styles.minput}
                value={form.image}
                onChangeText={(v) => setForm({ ...form, image: v })}
                placeholder="https://images.unsplash.com/..."
                placeholderTextColor={Colors.textMuted}
                autoCapitalize="none"
              />

              <Text style={styles.mlabel}>Description</Text>
              <TextInput
                style={styles.minput}
                value={form.description}
                onChangeText={(v) => setForm({ ...form, description: v })}
                placeholder="Short description..."
                placeholderTextColor={Colors.textMuted}
              />

              <View style={styles.mactions}>
                <CustomButton
                  title="Cancel"
                  variant="ghost"
                  onPress={() => setFormModal(false)}
                  style={styles.mbtn}
                />
                <CustomButton
                  title={editing ? 'Update' : 'Create'}
                  onPress={saveProduct}
                  style={styles.mbtn}
                />
              </View>
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  flex1: { flex: 1 },
  toolbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  seedBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
  },
  seedLoading: { backgroundColor: Colors.textMuted },
  seedText: { color: Colors.primaryDark, fontWeight: '700', marginLeft: 6, fontSize: 13 },
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
  },
  addText: { color: Colors.textOnPrimary, fontWeight: '700', marginLeft: 6, fontSize: 13 },
  scrollContent: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 24 },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 60,
    paddingHorizontal: 32,
  },
  emptyTitle: { ...Typography.h3, marginTop: 16, marginBottom: 6 },
  emptySub: { ...Typography.body, color: Colors.textSecondary, textAlign: 'center' },
  card: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    elevation: 1,
    shadowColor: Colors.shadowColor,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 6,
  },
  cardInfo: { flex: 1 },
  cardName: { ...Typography.bodySmall, fontWeight: '700', marginBottom: 2 },
  cardCat: {
    ...Typography.caption,
    color: Colors.textSecondary,
    textTransform: 'uppercase',
    fontSize: 11,
  },
  cardPrice: { fontSize: 16, fontWeight: '700', color: Colors.primary },
  cardStock: { ...Typography.bodySmall, color: Colors.textSecondary, marginBottom: 4 },
  cardDesc: { ...Typography.bodySmall, color: Colors.textMuted, marginBottom: 8 },
  cardActions: { flexDirection: 'row', alignItems: 'center' },
  editBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: Colors.primaryLight,
    marginRight: 8,
  },
  editText: { color: Colors.primaryDark, fontWeight: '700', marginLeft: 5, fontSize: 12 },
  delBtn: { padding: 6 },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modal: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 20,
    width: '100%',
    maxWidth: 360,
    maxHeight: '85%',
    elevation: 5,
    shadowColor: Colors.shadowColor,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  mtitle: { ...Typography.h3, marginBottom: 16 },
  mlabel: { ...Typography.label, marginBottom: 6 },
  minput: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    color: Colors.textPrimary,
  },
  catRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 },
  chip: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  chipActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  chipText: { color: Colors.textSecondary, fontSize: 13 },
  mactions: { flexDirection: 'row', gap: 10, marginTop: 16 },
  mbtn: { flex: 1 },
});