# AuraTech Store — M-Commerce Mobile App

A complete, Expo-Go-compatible Cross-Platform Mobile Commerce (M-Commerce) app for **Handheld Device Programming I**. Built with Expo SDK 58, React Navigation, Firebase Cloud Firestore, and AsyncStorage.

## 📱 App Concept & Branding
- **App Name:** AuraTech Store — Electronics & Gadgets M-Commerce Store
- **UI:** Clean, modern, pastel & light palette (soft white background, crisp cards, royal blue + mint accents)
- **Typography:** Consistent font scale & spacing across all screens

## 🛠 Technical Stack (100% Expo Go compatible)
| Package | Purpose |
|---|---|
| `expo` ~58.1.2 | Expo SDK |
| `react-native` 0.88.2 | Core framework |
| `@react-navigation/native` ^7.5.3 | Navigation core |
| `@react-navigation/bottom-tabs` ^7.22.1 | Bottom tab navigator |
| `@react-navigation/native-stack` ^7.21.2 | Native stack navigator |
| `react-native-screens` ~4.31.0 | Navigation peer (Expo Go bundled) |
| `react-native-safe-area-context` ~5.11.1 | Safe areas (Expo Go bundled) |
| `@react-native-async-storage/async-storage` 2.2.0 | Local cart + profile persistence |
| `firebase` ^13.5.0 | Cloud Firestore backend (JS SDK) |
| `@expo/vector-icons` ^15.0.2 | Icons |

> All packages installed via `npx expo install` — SDK-58 resolved, no custom native build needed. Runs in **Expo Go**.

## 📁 Project Structure
```
src/
├── app.json
├── config/
│   └── firebaseConfig.js      # Firebase config (paste your keys here)
├── services/
│   └── apiService.js          # CRUD for products & orders + seed
├── context/
│   └── CartContext.js         # Cart + AsyncStorage persistence
├── theme/
│   ├── colors.js              # Pastel/light color palette
│   └── typography.js          # Consistent typography
├── data/
│   └── sampleProducts.js      # Local fallback product data
├── components/
│   ├── Header.js
│   ├── ProductCard.js
│   ├── CategoryChip.js
│   ├── CustomButton.js
│   ├── CustomInput.js
│   └── LoadingSpinner.js
└── screens/
    ├── SplashScreen.js
    ├── WelcomeScreen.js
    ├── HomeScreen.js
    ├── ProductDetailsScreen.js
    ├── CartScreen.js
    ├── CheckoutScreen.js
    ├── OrderHistoryScreen.js
    ├── ManageStoreScreen.js
    └── ProfileScreen.js
```

## 🚀 How to Run

### 1. Install dependencies
```bash
cd AuraTechStore
npm install
# (or npx expo install <pkg> for any additions)
```

### 2. Add your Firebase keys
1. Go to [Firebase Console](https://console.firebase.google.com) → create a project.
2. Enable **Cloud Firestore** (start in test mode).
3. Project settings → General → Your apps → **Add app** → Web (`</>`).
4. Copy the config object and paste it into `src/config/firebaseConfig.js`, replacing the `YOUR_...` placeholders.

```js
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID",
};
```

### 3. Start the app (Expo Go)
```bash
npx expo start
```
Then scan the QR code with the **Expo Go** app (Android/iOS). No Xcode/Android Studio required.

### 4. Seed sample products (Firestore demo)
In the **Home** screen, toggle "Use Firestore" on, then tap **Seed Sample Products** to populate Firestore. In **Manage Store (CRUD)** you can Create, Read, Update and Delete products directly in the database.

## 🧩 Features
- Splash → Welcome → Home flow
- Home: promo banner, search, category filter chips, product grid
- Product Details: image, specs, stock, quantity selector, Add to Cart
- Cart: increment/decrement, remove, subtotal/tax/total, Proceed to Checkout
- Checkout: delivery details form, COD / Card sandbox demo, Place Order (saves to Firestore + clears cart)
- Order History: view orders, edit delivery notes/status (Update), cancel/delete (Delete)
- Manage Store (CRUD): full Create/Read/Update/Delete of products in Firestore
- Profile: account info, cart summary, recently viewed items
- Local storage: cart & recently viewed persist via AsyncStorage

## 📋 Marking Criteria Coverage
| Criterion | Where |
|---|---|
| App Concept & Branding | `src/theme/`, pastel UI, royal blue + mint |
| Technical Stack / Expo Go | `package.json`, `npx expo install` packages |
| Splash / Welcome / Profile | `src/screens/` |
| Home (banner, search, chips, grid) | `src/screens/HomeScreen.js` |
| Product Details | `src/screens/ProductDetailsScreen.js` |
| Cart (qty, remove, subtotal/tax/total) | `src/screens/CartScreen.js` |
| Checkout (form, COD/Card, Place Order) | `src/screens/CheckoutScreen.js` |
| Order History (Update/Delete) | `src/screens/OrderHistoryScreen.js` |
| Manage Store CRUD | `src/screens/ManageStoreScreen.js` |
| Firebase Config | `src/config/firebaseConfig.js` |
| CRUD Service | `src/services/apiService.js` |
| AsyncStorage (cart + profile) | `src/context/CartContext.js` |
| Code Organization | `src/` folders |
| README | this file |

## 📜 License
MIT