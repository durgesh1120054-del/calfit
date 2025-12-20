/**
 * Food Service
 * Handles food logging and retrieval
 * TODO: Replace all functions with Firestore integration
 */

import { mockFoodLogs, getCurrentUserId, generateId } from '../utils/mockData';
import FoodLog from '../models/FoodLog';

// In-memory storage (mock)
let foodLogs = [...mockFoodLogs];

/**
 * Add food entry
 * TODO: Replace with Firestore addDoc() or setDoc()
 */
export const addFood = async (foodData) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 300));
  
  // TODO: Replace with Firestore
  // const docRef = await addDoc(collection(db, 'foodLogs'), {
  //   userId: getCurrentUserId(),
  //   ...foodData,
  //   date: new Date().toISOString().split('T')[0],
  //   createdAt: serverTimestamp(),
  // });
  // return docRef.id;
  
  // Mock implementation
  const newFoodLog = new FoodLog({
    id: generateId(),
    userId: getCurrentUserId(),
    ...foodData,
    date: new Date().toISOString().split('T')[0],
    createdAt: new Date().toISOString(),
  });
  foodLogs.push(newFoodLog);
  return { success: true, foodLog: newFoodLog };
};

/**
 * Get food logs for a specific date
 * TODO: Replace with Firestore query where('date', '==', date)
 */
export const getFoodLogsByDate = async (date) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 200));
  
  // TODO: Replace with Firestore
  // const q = query(
  //   collection(db, 'foodLogs'),
  //   where('userId', '==', getCurrentUserId()),
  //   where('date', '==', date)
  // );
  // const querySnapshot = await getDocs(q);
  // return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  
  // Mock implementation
  const targetDate = date || new Date().toISOString().split('T')[0];
  return foodLogs.filter(log => log.userId === getCurrentUserId() && log.date === targetDate);
};

/**
 * Get all food logs
 * TODO: Replace with Firestore query where('userId', '==', userId)
 */
export const getAllFoodLogs = async () => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 200));
  
  // TODO: Replace with Firestore
  // const q = query(collection(db, 'foodLogs'), where('userId', '==', getCurrentUserId()));
  // const querySnapshot = await getDocs(q);
  // return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  
  // Mock implementation
  return foodLogs.filter(log => log.userId === getCurrentUserId());
};

/**
 * Delete food entry
 * TODO: Replace with Firestore deleteDoc()
 */
export const deleteFood = async (foodId) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 200));
  
  // TODO: Replace with Firestore
  // await deleteDoc(doc(db, 'foodLogs', foodId));
  
  // Mock implementation
  const index = foodLogs.findIndex(log => log.id === foodId);
  if (index !== -1) {
    foodLogs.splice(index, 1);
    return { success: true };
  }
  return { success: false, error: 'Food log not found' };
};

/**
 * Get total calories consumed for a date
 * TODO: Replace with Firestore aggregation query
 */
export const getTotalCaloriesByDate = async (date) => {
  // TODO: Replace with Firestore aggregation
  // const q = query(
  //   collection(db, 'foodLogs'),
  //   where('userId', '==', getCurrentUserId()),
  //   where('date', '==', date)
  // );
  // const querySnapshot = await getDocs(q);
  // return querySnapshot.docs.reduce((sum, doc) => sum + doc.data().calories, 0);
  
  // Mock implementation
  const logs = await getFoodLogsByDate(date);
  return logs.reduce((sum, log) => sum + log.calories, 0);
};

