/**
 * Goal Service
 * Handles fitness goals management
 * TODO: Replace all functions with Firestore integration
 */

import { mockGoals, getCurrentUserId, generateId } from '../utils/mockData';
import Goal from '../models/Goal';

// In-memory storage (mock)
let goals = [...mockGoals];

/**
 * Save or update goal
 * TODO: Replace with Firestore setDoc() or updateDoc()
 */
export const saveGoal = async (goalData) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 300));
  
  // TODO: Replace with Firestore
  // if (goalData.id) {
  //   await updateDoc(doc(db, 'goals', goalData.id), goalData);
  // } else {
  //   const docRef = await addDoc(collection(db, 'goals'), {
  //     userId: getCurrentUserId(),
  //     ...goalData,
  //     createdAt: serverTimestamp(),
  //   });
  //   return docRef.id;
  // }
  
  // Mock implementation
  if (goalData.id) {
    const index = goals.findIndex(g => g.id === goalData.id);
    if (index !== -1) {
      goals[index] = { ...goals[index], ...goalData };
      return { success: true, goal: new Goal(goals[index]) };
    }
  } else {
    const newGoal = new Goal({
      id: generateId(),
      userId: getCurrentUserId(),
      ...goalData,
      createdAt: new Date().toISOString(),
    });
    goals.push(newGoal);
    return { success: true, goal: newGoal };
  }
  return { success: false, error: 'Failed to save goal' };
};

/**
 * Get active goal for current user
 * TODO: Replace with Firestore query where('isActive', '==', true)
 */
export const getActiveGoal = async () => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 200));
  
  // TODO: Replace with Firestore
  // const q = query(
  //   collection(db, 'goals'),
  //   where('userId', '==', getCurrentUserId()),
  //   where('isActive', '==', true)
  // );
  // const querySnapshot = await getDocs(q);
  // if (!querySnapshot.empty) {
  //   return { id: querySnapshot.docs[0].id, ...querySnapshot.docs[0].data() };
  // }
  // return null;
  
  // Mock implementation
  const activeGoal = goals.find(
    g => g.userId === getCurrentUserId() && g.isActive === true
  );
  return activeGoal ? new Goal(activeGoal) : null;
};

/**
 * Get all goals for current user
 * TODO: Replace with Firestore query where('userId', '==', userId)
 */
export const getAllGoals = async () => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 200));
  
  // TODO: Replace with Firestore
  // const q = query(collection(db, 'goals'), where('userId', '==', getCurrentUserId()));
  // const querySnapshot = await getDocs(q);
  // return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  
  // Mock implementation
  return goals
    .filter(g => g.userId === getCurrentUserId())
    .map(g => new Goal(g));
};

/**
 * Deactivate a goal
 * TODO: Replace with Firestore updateDoc() set isActive to false
 */
export const deactivateGoal = async (goalId) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 200));
  
  // TODO: Replace with Firestore
  // await updateDoc(doc(db, 'goals', goalId), { isActive: false });
  
  // Mock implementation
  const index = goals.findIndex(g => g.id === goalId);
  if (index !== -1) {
    goals[index].isActive = false;
    return { success: true };
  }
  return { success: false, error: 'Goal not found' };
};

