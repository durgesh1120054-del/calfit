/**
 * Food Service
 * Handles food logging and retrieval
 * Integrated with Firestore
 */

import { 
  collection, 
  addDoc, 
  query, 
  where, 
  getDocs, 
  deleteDoc, 
  doc,
  serverTimestamp 
} from 'firebase/firestore';
import { auth, db } from '../config/firebase';
import FoodLog from '../models/FoodLog';

/**
 * Get current user ID from Firebase Auth
 */
const getCurrentUserId = () => {
  return auth.currentUser?.uid;
};

/**
 * Add food entry
 */
export const addFood = async (foodData) => {
  try {
    const userId = getCurrentUserId();
    if (!userId) {
      return { success: false, error: 'User not authenticated' };
    }
    
    const targetDate = foodData.date || new Date().toISOString().split('T')[0];
    const foodLogData = {
      userId,
      ...foodData,
      date: targetDate,
      createdAt: serverTimestamp(),
    };
    
    const docRef = await addDoc(collection(db, 'foodLogs'), foodLogData);
    const newFoodLog = new FoodLog({
      id: docRef.id,
      ...foodLogData,
      createdAt: new Date().toISOString(),
    });
    
    return { success: true, foodLog: newFoodLog };
  } catch (error) {
    console.error('Add food error:', error);
    return { success: false, error: error.message || 'Failed to add food' };
  }
};

/**
 * Get food logs for a specific date
 */
export const getFoodLogsByDate = async (date) => {
  try {
    const userId = getCurrentUserId();
    if (!userId) {
      return [];
    }
    
    const targetDate = date || new Date().toISOString().split('T')[0];
    const q = query(
      collection(db, 'foodLogs'),
      where('userId', '==', userId),
      where('date', '==', targetDate)
    );
    
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => {
      const data = doc.data();
      return new FoodLog({
        id: doc.id,
        ...data,
        createdAt: data.createdAt?.toDate?.()?.toISOString() || data.createdAt,
      });
    });
  } catch (error) {
    console.error('Get food logs by date error:', error);
    return [];
  }
};

/**
 * Get all food logs
 */
export const getAllFoodLogs = async () => {
  try {
    const userId = getCurrentUserId();
    if (!userId) {
      return [];
    }
    
    const q = query(
      collection(db, 'foodLogs'),
      where('userId', '==', userId)
    );
    
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => {
      const data = doc.data();
      return new FoodLog({
        id: doc.id,
        ...data,
        createdAt: data.createdAt?.toDate?.()?.toISOString() || data.createdAt,
      });
    });
  } catch (error) {
    console.error('Get all food logs error:', error);
    return [];
  }
};

/**
 * Delete food entry
 */
export const deleteFood = async (foodId) => {
  try {
    await deleteDoc(doc(db, 'foodLogs', foodId));
    return { success: true };
  } catch (error) {
    console.error('Delete food error:', error);
    return { success: false, error: error.message || 'Failed to delete food' };
  }
};

/**
 * Get total calories consumed for a date
 */
export const getTotalCaloriesByDate = async (date) => {
  try {
    const logs = await getFoodLogsByDate(date);
    return logs.reduce((sum, log) => sum + (log.calories || 0), 0);
  } catch (error) {
    console.error('Get total calories error:', error);
    return 0;
  }
};

