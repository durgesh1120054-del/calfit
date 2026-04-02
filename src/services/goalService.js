/**
 * Goal Service
 * Handles fitness goals management
 * Integrated with Firestore
 */

import {
  collection,
  addDoc,
  query,
  where,
  getDocs,
  getDoc,
  updateDoc,
  doc,
  serverTimestamp
} from 'firebase/firestore';
import { auth, db } from '../config/firebase';
import Goal from '../models/Goal';
import {
  saveGoals,
  loadGoals,
  addGoal as addGoalLocal,
  updateGoal as updateGoalLocal,
  removeGoal as removeGoalLocal
} from '../utils/localStorage';

/**
 * Get current user ID from Firebase Auth
 */
const getCurrentUserId = () => {
  return auth.currentUser?.uid;
};

/**
 * Save or update goal
 */
export const saveGoal = async (goalData) => {
  try {
    const userId = getCurrentUserId();
    if (!userId) {
      return { success: false, error: 'User not authenticated' };
    }
    
    if (goalData.id) {
      // Update existing goal
      const goalUpdate = { ...goalData };
      delete goalUpdate.id; // Remove id from update data
      await updateDoc(doc(db, 'goals', goalData.id), {
        ...goalUpdate,
        updatedAt: serverTimestamp(),
      });
      
      // Fetch updated goal directly
      const goalDocRef = doc(db, 'goals', goalData.id);
      const goalDocSnap = await getDoc(goalDocRef);
      
      if (goalDocSnap.exists()) {
        const data = goalDocSnap.data();
        return { 
          success: true, 
          goal: new Goal({
            id: goalDocSnap.id,
            ...data,
            createdAt: data.createdAt?.toDate?.()?.toISOString() || data.createdAt,
          })
        };
      }
    } else {
      // Create new goal
      const goalDataToSave = {
        userId,
        ...goalData,
        createdAt: serverTimestamp(),
      };
      
      const docRef = await addDoc(collection(db, 'goals'), goalDataToSave);
      const newGoal = new Goal({
        id: docRef.id,
        ...goalDataToSave,
        createdAt: new Date().toISOString(),
      });
      
      return { success: true, goal: newGoal };
    }
    
    return { success: false, error: 'Failed to save goal' };
  } catch (error) {
    console.error('Save goal error:', error);
    return { success: false, error: error.message || 'Failed to save goal' };
  }
};

/**
 * Get active goal for current user
 */
export const getActiveGoal = async () => {
  try {
    const userId = getCurrentUserId();
    if (!userId) {
      return null;
    }
    
    const q = query(
      collection(db, 'goals'),
      where('userId', '==', userId),
      where('isActive', '==', true)
    );
    
    const querySnapshot = await getDocs(q);
    if (!querySnapshot.empty) {
      const docData = querySnapshot.docs[0];
      const data = docData.data();
      return new Goal({
        id: docData.id,
        ...data,
        createdAt: data.createdAt?.toDate?.()?.toISOString() || data.createdAt,
      });
    }
    return null;
  } catch (error) {
    console.error('Get active goal error:', error);
    return null;
  }
};

/**
 * Get all goals for current user
 */
export const getAllGoals = async () => {
  try {
    const userId = getCurrentUserId();
    if (!userId) {
      return [];
    }
    
    const q = query(
      collection(db, 'goals'),
      where('userId', '==', userId)
    );
    
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => {
      const data = doc.data();
      return new Goal({
        id: doc.id,
        ...data,
        createdAt: data.createdAt?.toDate?.()?.toISOString() || data.createdAt,
      });
    });
  } catch (error) {
    console.error('Get all goals error:', error);
    return [];
  }
};

/**
 * Deactivate a goal
 */
export const deactivateGoal = async (goalId) => {
  try {
    await updateDoc(doc(db, 'goals', goalId), { 
      isActive: false,
      updatedAt: serverTimestamp(),
    });
    return { success: true };
  } catch (error) {
    console.error('Deactivate goal error:', error);
    return { success: false, error: error.message || 'Failed to deactivate goal' };
  }
};

