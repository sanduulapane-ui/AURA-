import React, { useState, useCallback } from 'react';
import { StyleSheet, Text, View, ScrollView, StatusBar, TouchableOpacity, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors, Typography } from '../theme';
import Header from '../components/Header';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import { useCart } from '../context/CartContext';
import { addOrder } from '../services/apiService';

export default function CheckoutScreen({ navigation }) {
  const { cartItems, subtotal, tax, total, clearCart } = useCart();
  const [form, setForm] = useState({ name: '', address: '', phone: '' });
  const [paymentMethod, setPaymentMethod] = useState('COD');
  const [cardDetails, setCardDetails] = useState({ cardNumber: '', expiry: '', cvv: '' });
  const [loading, setLoading] = useState(false);

  const err = { name: !form.name && 'Name required', address: !form.address && 'Address required', phone: !form.phone && 'Phone required' };
  const formValid = !Object.values(err).some(Boolean);
  const cardErr = paymentMethod === 'CARD' ? { cardNumber: !cardDetails.cardNumber && 'Card required', expiry: !cardDetails.expiry && 'Expiry required', cvv: !cardDetails.cvv && 'CVV required' } : {};
  const cardValid = !Object.values(cardErr).some(Boolean);

  const placeOrder = useCallback(async () => {
    if (!formValid) return Alert.alert('Complete all delivery details');
    if (paymentMethod === 'CARD' && !cardValid) return Alert.alert('Complete card details');
    if (!cartItems.length) return Alert.alert('Your cart is empty');
    setLoading(true);
    try {
      await addOrder({
        customerName: form.name, address: form.address, phone: form.phone,
        paymentMethod: paymentMethod === 'COD' ? 'Cash on Delivery' : 'Card (Sandbox Demo)',
        items: cartItems.map((i) => ({ id: i.id, name: i.name, price: i.price, quantity: i.quantity, image: i.image })),
        subtotal, tax, total, status: 'Pending', deliveryNotes: '',
      });
      clearCart();
      Alert.alert('Order Placed!', 'Thank you for shopping at Aura Market.', [
        {
          text: 'View Orders',
          onPress: () => {
            navigation.popToTop();
            navigation.getParent()?.navigate('Orders');
          },
        },
      ]);
    } catch (e) {
      Alert.alert('Order failed', 'Configure Firebase keys in src/config/firebaseConfig.js');
    } finally { setLoading(false); }
  }, [cartItems, form, formValid, paymentMethod, cardValid, subtotal, tax, total, clearCart, navigation]);

  return (
    <View style={styles.container}>
      <StatusBar style="dark" backgroundColor={Colors.background} />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.kav}>
        <Header title="Checkout" subtitle="Review &amp; place order" />
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Delivery Details</Text>
            <CustomInput label="Full Name" value={form.name} onChangeText={(v) => setForm({ ...form, name: v })} placeholder="Aura Customer" error={err.name} />
            <CustomInput label="Delivery Address" value={form.address} onChangeText={(v) => setForm({ ...form, address: v })} placeholder="123 Tech Lane" error={err.address} />
            <CustomInput label="Phone Number" value={form.phone} onChangeText={(v) => setForm({ ...form, phone: v })} keyboardType="numeric" placeholder="+1 234 567 8900" error={err.phone} />
          </View>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Payment Method</Text>
            <TouchableOpacity style={[styles.payOpt, paymentMethod === 'COD' && styles.selected]} onPress={() => setPaymentMethod('COD')}>
              <MaterialCommunityIcons name="cash" size={22} color={Colors.primary} />
              <Text style={styles.payLabel}>Cash on Delivery</Text>
              <Text style={styles.paySub}>Pay on arrival</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.payOpt, paymentMethod === 'CARD' && styles.selected]} onPress={() => setPaymentMethod('CARD')}>
              <MaterialCommunityIcons name="credit-card" size={22} color={Colors.primary} />
              <Text style={styles.payLabel}>Card (Sandbox Demo)</Text>
              <Text style={styles.paySub}>Test card — not stored</Text>
            </TouchableOpacity>
            {paymentMethod === 'CARD' && (
              <View style={styles.cardForm}>
                <CustomInput label="Card Number" value={cardDetails.cardNumber} onChangeText={(v) => setCardDetails({ ...cardDetails, cardNumber: v })} placeholder="•••• •••• •••• ••••" error={cardErr.cardNumber} maxLength={19} />
                <View style={styles.cardRow}>
                  <CustomInput label="Expiry (MM/YY)" value={cardDetails.expiry} onChangeText={(v) => setCardDetails({ ...cardDetails, expiry: v })} placeholder="12/30" error={cardErr.expiry} style={styles.half} />
                  <CustomInput label="CVV" value={cardDetails.cvv} onChangeText={(v) => setCardDetails({ ...cardDetails, cvv: v })} placeholder="•••" error={cardErr.cvv} keyboardType="numeric" maxLength={4} style={styles.half} />
                </View>
                <Text style={styles.cardNote}>⚠ Sandbox demo only — never stored.</Text>
              </View>
            )}
          </View>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Order Summary</Text>
            {cartItems.map((item) => (
              <View key={item.id} style={styles.summaryItem}>
                <OrderImage uri={item.image} style={styles.summaryImage} />
                <View style={styles.summaryInfo}>
                  <Text style={styles.summaryName}>{item.name}</Text>
                  <Text style={styles.summaryQty}>x{item.quantity}</Text>
                </View>
                <Text style={styles.summaryPrice}>Rs. {(item.price * item.quantity).toFixed(2)}</Text>
              </View>
            ))}
            <View style={styles.totals}>
              <View style={styles.tr}><Text style={styles.tl}>Subtotal</Text><Text style={styles.tv}>Rs. {subtotal.toFixed(2)}</Text></View>
              <View style={styles.tr}><Text style={styles.tl}>Tax</Text><Text style={styles.tv}>Rs. {tax.toFixed(2)}</Text></View>
              <View style={styles.trTotal}><Text style={styles.tlBold}>Total</Text><Text style={styles.tvBold}>Rs. {total.toFixed(2)}</Text></View>
            </View>
          </View>
          <View style={styles.placeOrderWrap}>
            <CustomButton title="Place Order" loading={loading} onPress={placeOrder} disabled={!formValid || (paymentMethod === 'CARD' && !cardValid)} style={styles.placeOrderBtn} />
            <Text style={styles.placeOrderNote}>Order saved to Firestore &amp; cart cleared.</Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const OrderImage = ({ uri, style }) => {
  const Image = require('react-native').Image;
  return <Image style={style} source={{ uri }} defaultSource={{ uri: 'https://via.placeholder.com/60' }} />;
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  kav: { flex: 1 },
  scrollContent: { paddingHorizontal: 16, paddingBottom: 40 },
  section: { marginBottom: 18 },
  sectionTitle: { ...Typography.h4, marginBottom: 10 },
  payOpt: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border, borderRadius: 12, padding: 12, marginBottom: 10 },
  selected: { borderColor: Colors.primary, backgroundColor: Colors.primaryLight },
  payLabel: { fontSize: 15, fontWeight: '700', color: Colors.textPrimary, marginLeft: 10, flex: 1 },
  paySub: { ...Typography.caption, color: Colors.textSecondary, marginLeft: 10 },
  cardForm: { marginTop: 10 },
  cardRow: { flexDirection: 'row', gap: 10, marginTop: 8 },
  half: { flex: 1 },
  cardNote: { ...Typography.caption, color: Colors.textMuted, marginTop: 6 },
  summaryItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: Colors.borderLight },
  summaryImage: { width: 50, height: 50, borderRadius: 8, backgroundColor: Colors.borderLight },
  summaryInfo: { flex: 1, marginHorizontal: 12 },
  summaryName: { ...Typography.bodySmall, fontWeight: '700' },
  summaryQty: { ...Typography.caption, color: Colors.textSecondary },
  summaryPrice: { fontWeight: '700', color: Colors.primary },
  totals: { marginTop: 14 },
  tr: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  tl: { ...Typography.body, color: Colors.textSecondary },
  tv: { ...Typography.body, fontWeight: '700' },
  trTotal: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8, paddingTop: 8, borderTopWidth: 1, borderTopColor: Colors.borderLight },
  tlBold: { ...Typography.h4, color: Colors.textPrimary },
  tvBold: { ...Typography.h4, color: Colors.primary },
  placeOrderWrap: { marginTop: 20, alignItems: 'center' },
  placeOrderBtn: { width: '80%' },
  placeOrderNote: { ...Typography.caption, color: Colors.textMuted, marginTop: 8, textAlign: 'center' },
});