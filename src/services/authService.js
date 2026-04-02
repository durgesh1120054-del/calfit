/**
 * Authentication Service
 * Handles user authentication and profile management
 * Integrated with Firebase Auth + Firestore
 */

import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  signInWithCredential,
  GoogleAuthProvider
} from 'firebase/auth';
import { 
  doc, 
  getDoc, 
  setDoc, 
  updateDoc, 
  serverTimestamp 
} from 'firebase/firestore';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { auth, db } from '../config/firebase';
import User from '../models/User';
import { saveUserProfile, loadUserProfile } from '../utils/localStorage';

// Configure Google Sign-In (one-time setup)
GoogleSignin.configure({
  webClientId: '817072788076-gl4eqo7viildche9nf8katdm5utiorr3.apps.googleusercontent.com', // Web OAuth Client ID from Firebase Console
  offlineAccess: false,
});

/**
 * Login user with email and password
 */
export const loginUser = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);

    // Try to get user document from Firestore, but fallback to local storage
    let userData = null;
    try {
      const userDoc = await getDoc(doc(db, 'users', userCredential.user.uid));

      if (userDoc.exists()) {
        userData = { id: userDoc.id, ...userDoc.data() };
        // Save to local storage for offline access
        await saveUserProfile(userData);
      } else {
        // User document doesn't exist, create it
        const newUserData = {
          email: userCredential.user.email,
          name: userCredential.user.displayName || '',
          createdAt: serverTimestamp(),
        };
        await setDoc(doc(db, 'users', userCredential.user.uid), newUserData);
        userData = { id: userCredential.user.uid, ...newUserData };
        await saveUserProfile(userData);
      }
    } catch (firestoreError) {
      // If Firestore is offline, load from local storage
      console.warn('Firestore offline, loading from local storage:', firestoreError);
      userData = await loadUserProfile();
      if (!userData) {
        // No local data, use auth data
        userData = {
          id: userCredential.user.uid,
          email: userCredential.user.email || email,
          name: userCredential.user.displayName || '',
        };
        await saveUserProfile(userData);
      }
    }

    return { success: true, user: new User(userData) };
  } catch (error) {
    console.error('Login error:', error);
    return { success: false, error: error.message || 'Invalid email or password' };
  }
};

/**
 * Register new user
 */
export const registerUser = async (userData) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      userData.email,
      userData.password
    );

    const userProfile = {
      id: userCredential.user.uid,
      name: userData.name,
      email: userData.email,
      age: userData.age || 0,
      gender: userData.gender || '',
      height: userData.height || 0,
      weight: userData.weight || 0,
      createdAt: new Date().toISOString(),
    };

    // Save to local storage first (primary storage)
    await saveUserProfile(userProfile);

    // Try to sync to Firestore
    try {
      const firestoreData = { ...userProfile };
      delete firestoreData.id; // Firestore uses uid as document ID
      firestoreData.createdAt = serverTimestamp();
      await setDoc(doc(db, 'users', userCredential.user.uid), firestoreData);
    } catch (firestoreError) {
      console.warn('Firestore offline during registration, data saved locally:', firestoreError);
      // Data is saved locally, will sync when online
    }

    return {
      success: true,
      user: new User(userProfile)
    };
  } catch (error) {
    console.error('Registration error:', error);
    return { success: false, error: error.message || 'Failed to register user' };
  }
};

/**
 * Get current authenticated user
 */
export const getCurrentUser = async () => {
  try {
    const currentAuthUser = auth.currentUser;
    if (!currentAuthUser) {
      return null;
    }

    // Try to load from local storage first (primary source)
    let userData = await loadUserProfile();
    if (userData) {
      return new User(userData);
    }

    // Fallback to Firestore if no local data
    try {
      const userDoc = await getDoc(doc(db, 'users', currentAuthUser.uid));
      if (userDoc.exists()) {
        userData = { id: userDoc.id, ...userDoc.data() };
        // Save to local storage for future use
        await saveUserProfile(userData);
        return new User(userData);
      }
    } catch (firestoreError) {
      // If Firestore is offline, use auth data
      console.warn('Firestore offline, using auth user data:', firestoreError);
      userData = {
        id: currentAuthUser.uid,
        email: currentAuthUser.email || '',
        name: currentAuthUser.displayName || '',
      };
      await saveUserProfile(userData);
      return new User(userData);
    }

    return null;
  } catch (error) {
    console.error('Get current user error:', error);
    return null;
  }
};

/**
 * Logout user
 */
export const logoutUser = async () => {
  try {
    await firebaseSignOut(auth);
    return { success: true };
  } catch (error) {
    console.error('Logout error:', error);
    return { success: false, error: error.message || 'Failed to logout' };
  }
};

/**
 * Update user profile
 */
export const updateProfile = async (userId, profileData) => {
  try {
    await updateDoc(doc(db, 'users', userId), {
      ...profileData,
      updatedAt: serverTimestamp(),
    });
    
    const updatedDoc = await getDoc(doc(db, 'users', userId));
    if (updatedDoc.exists()) {
      return { 
        success: true, 
        user: new User({ id: updatedDoc.id, ...updatedDoc.data() }) 
      };
    }
    return { success: false, error: 'User not found' };
  } catch (error) {
    console.error('Update profile error:', error);
    return { success: false, error: error.message || 'Failed to update profile' };
  }
};

/**
 * Sign in with Google
 * Uses native Google Sign-In library for React Native
 */
export const signInWithGoogle = async () => {
  try {
    // Ensure Google Play Services are available (Android)
    await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });

    // Sign in with Google
    const { idToken } = await GoogleSignin.signIn();

    if (!idToken) {
      return { success: false, error: 'No ID token received from Google' };
    }

    // Create Firebase credential
    const credential = GoogleAuthProvider.credential(idToken);

    // Sign in with Firebase
    const userCredential = await signInWithCredential(auth, credential);
    const user = userCredential.user;

    // Try to get or create user document in Firestore
    try {
      const userRef = doc(db, 'users', user.uid);
      const userSnap = await getDoc(userRef);

      if (!userSnap.exists()) {
        // Create user profile in Firestore
        await setDoc(userRef, {
          name: user.displayName || '',
          email: user.email || '',
          photoURL: user.photoURL || '',
          createdAt: serverTimestamp(),
        });

        return {
          success: true,
          user: new User({
            id: user.uid,
            name: user.displayName || '',
            email: user.email || '',
            photoURL: user.photoURL || '',
            createdAt: new Date().toISOString(),
          }),
        };
      } else {
        // User document exists, return it
        const userData = { id: userSnap.id, ...userSnap.data() };
        return { success: true, user: new User(userData) };
      }
    } catch (firestoreError) {
      // If Firestore is offline, return user from auth
      console.warn('Firestore offline during Google sign-in:', firestoreError);
      return {
        success: true,
        user: new User({
          id: user.uid,
          email: user.email || '',
          name: user.displayName || '',
          photoURL: user.photoURL || '',
        }),
      };
    }
  } catch (error) {
    console.error('Google Sign-In error:', error);
    
    // Handle specific error cases
    if (error.code === 'SIGN_IN_CANCELLED') {
      return { success: false, error: 'Google sign-in was cancelled' };
    } else if (error.code === 'IN_PROGRESS') {
      return { success: false, error: 'Google sign-in is already in progress' };
    } else if (error.code === 'PLAY_SERVICES_NOT_AVAILABLE') {
      return { success: false, error: 'Google Play Services not available. Please update Google Play Services.' };
    }
    
    return {
      success: false,
      error: error.message || 'Google Sign-In failed. Please make sure Google Sign-In is enabled in Firebase Console and SHA-1 is configured for Android.',
    };
  }
};

/**
 * Subscribe to auth state changes
 * This automatically handles persistent login - user stays logged in across app restarts
 */
export const onAuthStateChange = (callback) => {
  return onAuthStateChanged(auth, async (firebaseUser) => {
    if (firebaseUser) {
      // Try to get user document from Firestore
      try {
        const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
        if (userDoc.exists()) {
          callback(new User({ id: userDoc.id, ...userDoc.data() }));
        } else {
          // User document doesn't exist, use auth data
          callback(new User({
            id: firebaseUser.uid,
            email: firebaseUser.email || '',
            name: firebaseUser.displayName || '',
          }));
        }
      } catch (firestoreError) {
        // If Firestore is offline, use auth data
        console.warn('Firestore offline, using auth user data:', firestoreError);
        callback(new User({
          id: firebaseUser.uid,
          email: firebaseUser.email || '',
          name: firebaseUser.displayName || '',
        }));
      }
    } else {
      callback(null);
    }
  });
};

