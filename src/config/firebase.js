/**
 * Firebase Configuration
 * Initialize Firebase services for the app
 */

import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Firebase configuration
// Values extracted from google-services.json
const firebaseConfig = {
  apiKey: "AIzaSyCOFvd0HnkCdfDAxBUiVZoiY8DiRqW87kg",
  authDomain: "calfit-7d1b8.firebaseapp.com",
  projectId: "calfit-7d1b8",
  storageBucket: "calfit-7d1b8.firebasestorage.app",
  messagingSenderId: "817072788076",
  appId: "1:817072788076:android:4d0fa3159410c224377e49"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Auth
// Auth state is automatically persisted by Firebase
export const auth = getAuth(app);

// Initialize Firestore
// Note: Offline persistence is enabled by default in React Native
export const db = getFirestore(app);

export default app;

