/**
 * Exercise Service
 * Handles exercise logging and retrieval
 * TODO: Replace all functions with Firestore integration
 */

import { mockExerciseLogs, getCurrentUserId, generateId } from '../utils/mockData';
import ExerciseLog from '../models/ExerciseLog';

// In-memory storage (mock)
let exerciseLogs = [...mockExerciseLogs];

/**
 * Add exercise entry
 * TODO: Replace with Firestore addDoc() or setDoc()
 */
export const addExercise = async (exerciseData) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 300));
  
  // TODO: Replace with Firestore
  // const docRef = await addDoc(collection(db, 'exerciseLogs'), {
  //   userId: getCurrentUserId(),
  //   ...exerciseData,
  //   date: new Date().toISOString().split('T')[0],
  //   createdAt: serverTimestamp(),
  // });
  // return docRef.id;
  
  // Mock implementation
  const newExerciseLog = new ExerciseLog({
    id: generateId(),
    userId: getCurrentUserId(),
    ...exerciseData,
    date: new Date().toISOString().split('T')[0],
    createdAt: new Date().toISOString(),
  });
  exerciseLogs.push(newExerciseLog);
  return { success: true, exerciseLog: newExerciseLog };
};

/**
 * Get exercise logs for a specific date
 * TODO: Replace with Firestore query where('date', '==', date)
 */
export const getExerciseLogsByDate = async (date) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 200));
  
  // TODO: Replace with Firestore
  // const q = query(
  //   collection(db, 'exerciseLogs'),
  //   where('userId', '==', getCurrentUserId()),
  //   where('date', '==', date)
  // );
  // const querySnapshot = await getDocs(q);
  // return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  
  // Mock implementation
  const targetDate = date || new Date().toISOString().split('T')[0];
  return exerciseLogs.filter(log => log.userId === getCurrentUserId() && log.date === targetDate);
};

/**
 * Get all exercise logs
 * TODO: Replace with Firestore query where('userId', '==', userId)
 */
export const getAllExerciseLogs = async () => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 200));
  
  // TODO: Replace with Firestore
  // const q = query(collection(db, 'exerciseLogs'), where('userId', '==', getCurrentUserId()));
  // const querySnapshot = await getDocs(q);
  // return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  
  // Mock implementation
  return exerciseLogs.filter(log => log.userId === getCurrentUserId());
};

/**
 * Delete exercise entry
 * TODO: Replace with Firestore deleteDoc()
 */
export const deleteExercise = async (exerciseId) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 200));
  
  // TODO: Replace with Firestore
  // await deleteDoc(doc(db, 'exerciseLogs', exerciseId));
  
  // Mock implementation
  const index = exerciseLogs.findIndex(log => log.id === exerciseId);
  if (index !== -1) {
    exerciseLogs.splice(index, 1);
    return { success: true };
  }
  return { success: false, error: 'Exercise log not found' };
};

/**
 * Get total calories burned for a date
 * TODO: Replace with Firestore aggregation query
 */
export const getTotalCaloriesBurnedByDate = async (date) => {
  // TODO: Replace with Firestore aggregation
  // const q = query(
  //   collection(db, 'exerciseLogs'),
  //   where('userId', '==', getCurrentUserId()),
  //   where('date', '==', date)
  // );
  // const querySnapshot = await getDocs(q);
  // return querySnapshot.docs.reduce((sum, doc) => sum + doc.data().caloriesBurned, 0);
  
  // Mock implementation
  const logs = await getExerciseLogsByDate(date);
  return logs.reduce((sum, log) => sum + log.caloriesBurned, 0);
};

