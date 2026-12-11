/**
 * AuraTech Store - API Service
 *
 * Full CRUD layer for Firestore collections: `products` and `orders`.
 * Uses the Firebase JS SDK (modular) so it works in Expo Go.
 *
 * Collections:
 *   products { id, name, category, price, description, specifications, stock, rating, image, createdAt }
 *   orders   { id, customerName, address, phone, paymentMethod, items, subtotal, tax, total, status, deliveryNotes, createdAt }
 */

import {
  collection,
  getDocs,
  addDoc,
  doc,
  updateDoc,
  deleteDoc,
  getDoc,
  query,
  orderBy,
  serverTimestamp,
  writeBatch,
} from 'firebase/firestore';
import { db } from '../config/firebaseConfig';

const PRODUCTS_COLLECTION = 'products';
const ORDERS_COLLECTION = 'orders';

// ---------------------------------------------------------------------------
// Sample products used to seed Firestore when the database is empty
// ---------------------------------------------------------------------------
const SAMPLE_PRODUCTS = [
  {
    name: 'NovaPhone X1',
    category: 'Smartphones',
    price: 799,
    description: 'Latest flagship smartphone with royal-blue finish, 6.7" AMOLED display and pro camera system.',
    specifications: { display: '6.7" AMOLED', storage: '256 GB', camera: '50 MP + 12 MP', battery: '4500 mAh' },
    stock: 42,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&q=80',
  },
  {
    name: 'AuraBook Pro 14',
    category: 'Laptops',
    price: 1299,
    description: 'Thin and light laptop with M3 chip, stunning Retina display and all-day battery life.',
    specifications: { chip: 'Apple M3', memory: '16 GB', storage: '512 GB SSD', display: '14.2" Liquid Retina' },
    stock: 18,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80',
  },
  {
    name: 'SonicBuds Air',
    category: 'Audio',
    price: 149,
    description: 'Wireless earbuds with active noise cancellation and mint accent details.',
    specifications: { type: 'In-ear', connectivity: 'Bluetooth 5.3', battery: '6 hrs (30 hrs with case)', noiseCancellation: 'Active' },
    stock: 110,
    rating: 4.6,
    image: 'assets/images/sonic buds.jpg',
  },
  {
    name: 'TechPouch Deluxe',
    category: 'Accessories',
    price: 39,
    description: 'Organiser pouch for cables, chargers and small gadgets. Soft pastel lining.',
    specifications: { material: 'Recycled nylon', compartments: '4', size: '24 x 16 x 5 cm', colors: 'Pastel mint / Royal blue' },
    stock: 200,
    rating: 4.5,
    image: 'assets/images/tech pouch.jpg',
  },
];

/**
 * Seed Sample Products
 * Creates all sample products in Firestore. Safe to re-run (adds new docs each time).
 */
export const seedSampleProducts = async () => {
  const productsRef = collection(db, PRODUCTS_COLLECTION);
  const batch = writeBatch(db);
  SAMPLE_PRODUCTS.forEach((product) => {
    const newDocRef = doc(productsRef);
    batch.set(newDocRef, {
      ...product,
      createdAt: serverTimestamp(),
    });
  });
  await batch.commit();
  return SAMPLE_PRODUCTS.length;
};

// ---------------------------------------------------------------------------
// Products CRUD
// ---------------------------------------------------------------------------

/** Read all products (ordered by createdAt desc) */
export const getProducts = async () => {
  const productsRef = collection(db, PRODUCTS_COLLECTION);
  const q = query(productsRef, orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((docSnap) => ({
    id: docSnap.id,
    ...docSnap.data(),
  }));
};

/** Create a new product */
export const addProduct = async (product) => {
  const docRef = await addDoc(collection(db, PRODUCTS_COLLECTION), {
    ...product,
    createdAt: serverTimestamp(),
  });
  return { id: docRef.id, ...product };
};

/** Update a product (e.g. price / stock) */
export const updateProduct = async (id, updates) => {
  const productRef = doc(db, PRODUCTS_COLLECTION, id);
  await updateDoc(productRef, { ...updates, updatedAt: serverTimestamp() });
  return { id, ...updates };
};

/** Delete a product */
export const deleteProduct = async (id) => {
  const productRef = doc(db, PRODUCTS_COLLECTION, id);
  await deleteDoc(productRef);
  return id;
};

/** Get a single product by id */
export const getProductById = async (id) => {
  const productRef = doc(db, PRODUCTS_COLLECTION, id);
  const snap = await getDoc(productRef);
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() };
};

// ---------------------------------------------------------------------------
// Orders CRUD
// ---------------------------------------------------------------------------

/** Read all orders (ordered by createdAt desc) */
export const getOrders = async () => {
  const ordersRef = collection(db, ORDERS_COLLECTION);
  const q = query(ordersRef, orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((docSnap) => ({
    id: docSnap.id,
    ...docSnap.data(),
  }));
};

/** Create a new order (called on "Place Order") */
export const addOrder = async (order) => {
  const docRef = await addDoc(collection(db, ORDERS_COLLECTION), {
    ...order,
    createdAt: serverTimestamp(),
  });
  return { id: docRef.id, ...order };
};

/** Update an order (e.g. delivery notes / status) */
export const updateOrder = async (id, updates) => {
  const orderRef = doc(db, ORDERS_COLLECTION, id);
  await updateDoc(orderRef, { ...updates, updatedAt: serverTimestamp() });
  return { id, ...updates };
};

/** Cancel / delete an order */
export const deleteOrder = async (id) => {
  const orderRef = doc(db, ORDERS_COLLECTION, id);
  await deleteDoc(orderRef);
  return id;
};