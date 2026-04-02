/**
 * Local Storage Utility
 * Handles local data persistence using AsyncStorage
 * Primary storage for offline functionality, with Firestore sync
 */

import AsyncStorage from '@react-native-async-storage/async-storage';

// Storage keys
const STORAGE_KEYS = {
  USER_PROFILE: 'user_profile',
  GOALS: 'goals',
  FOOD_LOGS: 'food_logs',
  EXERCISE_LOGS: 'exercise_logs',
  LAST_SYNC: 'last_sync',
};

/**
 * Save data to AsyncStorage
 */
const saveData = async (key, data) => {
  try {
    const jsonValue = JSON.stringify(data);
    await AsyncStorage.setItem(key, jsonValue);
    return { success: true };
  } catch (error) {
    console.error(`Error saving ${key}:`, error);
    return { success: false, error: error.message };
  }
};

/**
 * Load data from AsyncStorage
 */
const loadData = async (key) => {
  try {
    const jsonValue = await AsyncStorage.getItem(key);
    return jsonValue != null ? JSON.parse(jsonValue) : null;
  } catch (error) {
    console.error(`Error loading ${key}:`, error);
    return null;
  }
};

/**
 * Remove data from AsyncStorage
 */
const removeData = async (key) => {
  try {
    await AsyncStorage.removeItem(key);
    return { success: true };
  } catch (error) {
    console.error(`Error removing ${key}:`, error);
    return { success: false, error: error.message };
  }
};

// User Profile Storage
export const saveUserProfile = async (userData) => {
  return await saveData(STORAGE_KEYS.USER_PROFILE, userData);
};

export const loadUserProfile = async () => {
  return await loadData(STORAGE_KEYS.USER_PROFILE);
};

export const removeUserProfile = async () => {
  return await removeData(STORAGE_KEYS.USER_PROFILE);
};

// Goals Storage
export const saveGoals = async (goals) => {
  return await saveData(STORAGE_KEYS.GOALS, goals);
};

export const loadGoals = async () => {
  const goals = await loadData(STORAGE_KEYS.GOALS);
  return goals || [];
};

export const addGoal = async (goal) => {
  const goals = await loadGoals();
  goals.push(goal);
  return await saveGoals(goals);
};

export const updateGoal = async (goalId, updatedGoal) => {
  const goals = await loadGoals();
  const index = goals.findIndex(g => g.id === goalId);
  if (index !== -1) {
    goals[index] = { ...goals[index], ...updatedGoal };
    return await saveGoals(goals);
  }
  return { success: false, error: 'Goal not found' };
};

export const removeGoal = async (goalId) => {
  const goals = await loadGoals();
  const filteredGoals = goals.filter(g => g.id !== goalId);
  return await saveGoals(filteredGoals);
};

// Food Logs Storage
export const saveFoodLogs = async (foodLogs) => {
  return await saveData(STORAGE_KEYS.FOOD_LOGS, foodLogs);
};

export const loadFoodLogs = async () => {
  const foodLogs = await loadData(STORAGE_KEYS.FOOD_LOGS);
  return foodLogs || [];
};

export const addFoodLog = async (foodLog) => {
  const foodLogs = await loadFoodLogs();
  foodLogs.push(foodLog);
  return await saveFoodLogs(foodLogs);
};

// Exercise Logs Storage
export const saveExerciseLogs = async (exerciseLogs) => {
  return await saveData(STORAGE_KEYS.EXERCISE_LOGS, exerciseLogs);
};

export const loadExerciseLogs = async () => {
  const exerciseLogs = await loadData(STORAGE_KEYS.EXERCISE_LOGS);
  return exerciseLogs || [];
};

export const addExerciseLog = async (exerciseLog) => {
  const exerciseLogs = await loadExerciseLogs();
  exerciseLogs.push(exerciseLog);
  return await saveExerciseLogs(exerciseLogs);
};

// Sync Status
export const saveLastSync = async (timestamp) => {
  return await saveData(STORAGE_KEYS.LAST_SYNC, { timestamp });
};

export const loadLastSync = async () => {
  const syncData = await loadData(STORAGE_KEYS.LAST_SYNC);
  return syncData?.timestamp || null;
};

// Clear all data (for logout or reset)
export const clearAllData = async () => {
  try {
    const keys = Object.values(STORAGE_KEYS);
    await AsyncStorage.multiRemove(keys);
    return { success: true };
  } catch (error) {
    console.error('Error clearing data:', error);
    return { success: false, error: error.message };
  }
};

export { STORAGE_KEYS };
