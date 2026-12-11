/**
 * AuraTech Store - Firebase Configuration
 *
 * STEP 1: Create a Firebase project at https://console.firebase.google.com
 * STEP 2: Enable Cloud Firestore (start in test mode / locked mode - you can set rules later)
 * STEP 3: Click the gear icon (Project settings) > General > Your apps > Add app > Web (</>)
 * STEP 4: Copy the firebaseConfig object below and PASTE your real values here.
 *
 * This file uses the standard Firebase JS SDK (v9+ modular), which works
 * seamlessly in Expo Go - no custom native build required.
 */

import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// TODO: Replace these placeholder values with your own Firebase project config
// Import the functions you need from the SDKs you need


// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAtqL48pbKTMky7pe55DR7JmkrBgdhsR-0",
  authDomain: "auratechstore-6f8fc.firebaseapp.com",
  projectId: "auratechstore-6f8fc",
  storageBucket: "auratechstore-6f8fc.firebasestorage.app",
  messagingSenderId: "410435456134",
  appId: "1:410435456134:web:ab84d6a9d9ab64ccac1507",
  measurementId: "G-GKDYL0K7WE"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase


// Initialize Cloud Firestore and export for use in apiService.js
export const db = getFirestore(app);

export default app;