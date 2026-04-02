/**
 * Auth State Manager
 * Wrapper around Firebase Auth state changes for backward compatibility
 * Note: App.js now uses Firebase Auth directly via authService.onAuthStateChange()
 */

import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../config/firebase';

let authStateListeners = [];

// Initialize Firebase Auth listener
onAuthStateChanged(auth, (user) => {
  const isAuthenticated = !!user;
  // Notify all listeners
  authStateListeners.forEach(listener => listener(isAuthenticated));
});

export const setAuthState = (isAuthenticated) => {
  // This function is kept for backward compatibility
  // Firebase Auth state changes are handled automatically
  authStateListeners.forEach(listener => listener(isAuthenticated));
};

export const subscribeToAuthState = (listener) => {
  authStateListeners.push(listener);
  
  // Immediately call with current auth state
  const currentUser = auth.currentUser;
  listener(!!currentUser);
  
  return () => {
    authStateListeners = authStateListeners.filter(l => l !== listener);
  };
};

