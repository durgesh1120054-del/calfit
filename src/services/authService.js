/**
 * Authentication Service
 * Handles user authentication and profile management
 * TODO: Replace all functions with Firebase Auth + Firestore integration
 */

import { mockUsers, getCurrentUserId, generateId } from '../utils/mockData';
import User from '../models/User';
import { setAuthState } from '../utils/authState';

// Mock current user state
let currentUser = null;

/**
 * Login user with email and password
 * TODO: Replace with Firebase Auth signInWithEmailAndPassword()
 */
export const loginUser = async (email, password) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // TODO: Replace with Firebase Auth
  // const userCredential = await signInWithEmailAndPassword(auth, email, password);
  // const userDoc = await getDoc(doc(db, 'users', userCredential.user.uid));
  // return userDoc.data();
  
  // Mock implementation
  const user = mockUsers.find(u => u.email === email);
  if (user && password === 'password123') { // Mock password check
    currentUser = new User(user);
    setAuthState(true); // Update auth state
    return { success: true, user: currentUser };
  }
  return { success: false, error: 'Invalid email or password' };
};

/**
 * Register new user
 * TODO: Replace with Firebase Auth createUserWithEmailAndPassword() + Firestore setDoc()
 */
export const registerUser = async (userData) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // TODO: Replace with Firebase Auth + Firestore
  // const userCredential = await createUserWithEmailAndPassword(auth, userData.email, userData.password);
  // await setDoc(doc(db, 'users', userCredential.user.uid), {
  //   name: userData.name,
  //   email: userData.email,
  //   age: userData.age,
  //   gender: userData.gender,
  //   height: userData.height,
  //   weight: userData.weight,
  //   createdAt: serverTimestamp(),
  // });
  
  // Mock implementation
  const newUser = {
    id: generateId(),
    ...userData,
    createdAt: new Date().toISOString(),
  };
  mockUsers.push(newUser);
  currentUser = new User(newUser);
  setAuthState(true); // Update auth state
  return { success: true, user: currentUser };
};

/**
 * Get current authenticated user
 * TODO: Replace with Firebase Auth onAuthStateChanged() or getCurrentUser()
 */
export const getCurrentUser = async () => {
  // TODO: Replace with Firebase Auth
  // return auth.currentUser;
  
  // Mock implementation
  return currentUser;
};

/**
 * Logout user
 * TODO: Replace with Firebase Auth signOut()
 */
export const logoutUser = async () => {
  // TODO: Replace with Firebase Auth
  // await signOut(auth);
  
  // Mock implementation
  currentUser = null;
  setAuthState(false); // Update auth state
  return { success: true };
};

/**
 * Update user profile
 * TODO: Replace with Firestore updateDoc()
 */
export const updateProfile = async (userId, profileData) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // TODO: Replace with Firestore
  // await updateDoc(doc(db, 'users', userId), profileData);
  
  // Mock implementation
  const userIndex = mockUsers.findIndex(u => u.id === userId);
  if (userIndex !== -1) {
    mockUsers[userIndex] = { ...mockUsers[userIndex], ...profileData };
    if (currentUser && currentUser.id === userId) {
      currentUser = new User(mockUsers[userIndex]);
    }
    return { success: true, user: new User(mockUsers[userIndex]) };
  }
  return { success: false, error: 'User not found' };
};

