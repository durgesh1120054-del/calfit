/**
 * Simple Auth State Manager
 * TODO: Replace with Firebase Auth onAuthStateChanged in production
 * This is a temporary solution for mock authentication
 */

let authStateListeners = [];

export const setAuthState = (isAuthenticated) => {
  // Notify all listeners
  authStateListeners.forEach(listener => listener(isAuthenticated));
};

export const subscribeToAuthState = (listener) => {
  authStateListeners.push(listener);
  return () => {
    authStateListeners = authStateListeners.filter(l => l !== listener);
  };
};

