import React, { useState, useCallback } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  StatusBar,
  FlatList,
  Alert,
  Modal,
  TextInput,
  ActivityIndicator,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors, Typography } from '../theme';
import Header from '../components/Header';
import CustomButton from '../components/CustomButton';
import { getOrders, updateOrder, deleteOrder } from '../services/apiService';

export default function OrderHistoryScreen() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editModal, setEditModal] = useState(false);
  const [editingOrder, setEditingOrder] = useState(null);
  const [notes, setNotes] = useState('');
  const [status, setStatus] = useState('Pending');

  const load = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getOrders();
      setOrders(Array.isArray(data) ? data : []);
    } catch (e) {
      console.warn('Orders fetch failed', e);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load])
  );

  const openEdit = (o) => {
    setEditingOrder(o);
    setNotes(o.deliveryNotes || '');
    setStatus(o.status || 'Pending');
    setEditModal(true);
  };

  const saveEdit = async () => {
    if (!editingOrder) return;
    try {
      await updateOrder(editingOrder.id, { deliveryNotes: notes, status });
      setEditModal(false);
      Alert.alert('Updated', 'Order updated.');
      load();
    } catch {
      Alert.alert('Update failed', 'Check Firebase config.');
    }
  };

  const removeOrder = (id) => {
    Alert.alert('Delete Order', 'Remove this order?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteOrder(id);
            Alert.alert('Deleted', 'Order removed.');
            load();
          } catch {
            Alert.alert('Delete failed', 'Check Firebase config.');
          }
        },
      },
    ]);
  };

  const statuses = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
  const statusColor = (s) =>
    s === 'Delivered'
      ? Colors.accentLight
      : s === 'Cancelled'
      ? '#FEF2F2'
      : Colors.primaryLight;

  const formatDate = (createdAt) => {
    if (!createdAt) return 'Just now';
    const ms = createdAt?.seconds ? createdAt.seconds * 1000 : createdAt;
    const d = new Date(ms);
    return isNaN(d.getTime()) ? 'Just now' : d.toLocaleDateString();
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" backgroundColor={Colors.background} />
      <Header title="Order History" subtitle="Your past & current orders" />

      {loading ? (
        <View style={styles.loaderWrap}>
          <ActivityIndicator size="large" color={Colors.primary} />
        </View>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(i) => i.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.empty}>
              <MaterialCommunityIcons name="history" size={56} color={Colors.textMuted} />
              <Text style={styles.emptyTitle}>No orders yet</Text>
              <Text style={styles.emptySub}>Place your first order to see it here.</Text>
            </View>
          }
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View style={styles.hrow}>
                <Text style={styles.id}>Order #{item.id.slice(0, 6).toUpperCase()}</Text>
                <Text style={[styles.badge, { backgroundColor: statusColor(item.status) }]}>
                  {item.status || 'Pending'}
                </Text>
              </View>
              <Text style={styles.date}>Placed {formatDate(item.createdAt)}</Text>
              {!!item.customerName && (
                <Text style={styles.customer}>
                  {item.customerName} • {item.paymentMethod || 'Cash on Delivery'}
                </Text>
              )}
              <Text style={styles.total}>Total: Rs. {(item.total ?? 0).toFixed(2)}</Text>
              <Text style={styles.items}>{item.items?.length ?? 0} item(s)</Text>
              {!!item.deliveryNotes && (
                <Text style={styles.notes}>Note: {item.deliveryNotes}</Text>
              )}
              <View style={styles.actions}>
                <TouchableOpacity style={styles.editBtn} onPress={() => openEdit(item)}>
                  <MaterialCommunityIcons name="pencil" size={18} color={Colors.primary} />
                  <Text style={styles.editText}>Edit</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.delBtn} onPress={() => removeOrder(item.id)}>
                  <MaterialCommunityIcons name="delete" size={18} color={Colors.error} />
                </TouchableOpacity>
              </View>
            </View>
          )}
        />
      )}

      <Modal visible={editModal} transparent onRequestClose={() => setEditModal(false)}>
        <View style={styles.backdrop} onTouchEnd={() => setEditModal(false)}>
          <View style={styles.modal} onTouchEnd={(e) => e.stopPropagation()}>
            <Text style={styles.mtitle}>
              Edit Order #{editingOrder?.id.slice(0, 6).toUpperCase()}
            </Text>
            <Text style={styles.mlabel}>Delivery Notes</Text>
            <TextInput
              style={styles.minput}
              value={notes}
              onChangeText={setNotes}
              placeholder="Notes..."
              placeholderTextColor={Colors.textMuted}
            />
            <Text style={styles.mlabel}>Status</Text>
            <View style={styles.statusRow}>
              {statuses.map((s) => (
                <TouchableOpacity
                  key={s}
                  style={[styles.chip, status === s && styles.chipActive]}
                  onPress={() => setStatus(s)}
                >
                  <Text
                    style={[
                      styles.chipText,
                      status === s && { color: Colors.textOnPrimary, fontWeight: '700' },
                    ]}
                  >
                    {s}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            <View style={styles.mactions}>
              <CustomButton
                title="Cancel"
                variant="ghost"
                onPress={() => setEditModal(false)}
                style={styles.mbtn}
              />
              <CustomButton title="Save Changes" onPress={saveEdit} style={styles.mbtn} />
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  loaderWrap: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  empty: { alignItems: 'center', justifyContent: 'center', paddingTop: 60, paddingHorizontal: 32 },
  emptyTitle: { ...Typography.h3, marginTop: 16, marginBottom: 6 },
  emptySub: { ...Typography.body, color: Colors.textSecondary, textAlign: 'center' },
  card: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    elevation: 1,
    shadowColor: Colors.shadowColor,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  hrow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  id: { ...Typography.h4 },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    color: Colors.primary,
    overflow: 'hidden',
  },
  date: { ...Typography.caption, color: Colors.textSecondary, marginBottom: 2 },
  customer: { ...Typography.caption, color: Colors.textSecondary, marginBottom: 4 },
  total: { fontSize: 16, fontWeight: '700', color: Colors.primary, marginBottom: 2 },
  items: { ...Typography.bodySmall, color: Colors.textSecondary },
  notes: { ...Typography.caption, color: Colors.textMuted, marginTop: 4, fontStyle: 'italic' },
  actions: { flexDirection: 'row', marginTop: 10 },
  editBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: Colors.primaryLight,
  },
  editText: { color: Colors.primary, fontWeight: '700', marginLeft: 6, fontSize: 13 },
  delBtn: { padding: 8, marginLeft: 8 },
  listContent: { paddingHorizontal: 16, paddingBottom: 24 },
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
    maxWidth: 340,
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
    marginBottom: 14,
    color: Colors.textPrimary,
    minHeight: 50,
  },
  statusRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 },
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
  mactions: { flexDirection: 'row', gap: 10 },
  mbtn: { flex: 1 },
});