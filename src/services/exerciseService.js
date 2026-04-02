/**
 * Exercise Service
 * Handles exercise logging and retrieval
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
import ExerciseLog from '../models/ExerciseLog';

/**
 * Get current user ID from Firebase Auth
 */
const getCurrentUserId = () => {
  return auth.currentUser?.uid;
};

/**
 * Add exercise entry
 */
export const addExercise = async (exerciseData) => {
  try {
    const userId = getCurrentUserId();
    if (!userId) {
      return { success: false, error: 'User not authenticated' };
    }
    
    const targetDate = exerciseData.date || new Date().toISOString().split('T')[0];
    const exerciseLogData = {
      userId,
      ...exerciseData,
      date: targetDate,
      createdAt: serverTimestamp(),
    };
    
    const docRef = await addDoc(collection(db, 'exerciseLogs'), exerciseLogData);
    const newExerciseLog = new ExerciseLog({
      id: docRef.id,
      ...exerciseLogData,
      createdAt: new Date().toISOString(),
    });
    
    return { success: true, exerciseLog: newExerciseLog };
  } catch (error) {
    console.error('Add exercise error:', error);
    return { success: false, error: error.message || 'Failed to add exercise' };
  }
};

/**
 * Get exercise logs for a specific date
 */
export const getExerciseLogsByDate = async (date) => {
  try {
    const userId = getCurrentUserId();
    if (!userId) {
      return [];
    }
    
    const targetDate = date || new Date().toISOString().split('T')[0];
    const q = query(
      collection(db, 'exerciseLogs'),
      where('userId', '==', userId),
      where('date', '==', targetDate)
    );
    
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => {
      const data = doc.data();
      return new ExerciseLog({
        id: doc.id,
        ...data,
        createdAt: data.createdAt?.toDate?.()?.toISOString() || data.createdAt,
      });
    });
  } catch (error) {
    console.error('Get exercise logs by date error:', error);
    return [];
  }
};

/**
 * Get all exercise logs
 */
export const getAllExerciseLogs = async () => {
  try {
    const userId = getCurrentUserId();
    if (!userId) {
      return [];
    }
    
    const q = query(
      collection(db, 'exerciseLogs'),
      where('userId', '==', userId)
    );
    
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => {
      const data = doc.data();
      return new ExerciseLog({
        id: doc.id,
        ...data,
        createdAt: data.createdAt?.toDate?.()?.toISOString() || data.createdAt,
      });
    });
  } catch (error) {
    console.error('Get all exercise logs error:', error);
    return [];
  }
};

/**
 * Delete exercise entry
 */
export const deleteExercise = async (exerciseId) => {
  try {
    await deleteDoc(doc(db, 'exerciseLogs', exerciseId));
    return { success: true };
  } catch (error) {
    console.error('Delete exercise error:', error);
    return { success: false, error: error.message || 'Failed to delete exercise' };
  }
};

/**
 * Get total calories burned for a date
 */
export const getTotalCaloriesBurnedByDate = async (date) => {
  try {
    const logs = await getExerciseLogsByDate(date);
    return logs.reduce((sum, log) => sum + (log.caloriesBurned || 0), 0);
  } catch (error) {
    console.error('Get total calories burned error:', error);
    return 0;
  }
};

