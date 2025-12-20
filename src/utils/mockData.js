/**
 * Mock Data Utility
 * Provides mock data for development and testing
 * TODO: Replace with Firebase Firestore data once connected
 */

// Mock Users
export const mockUsers = [
  {
    id: 'user1',
    name: 'John Doe',
    email: 'john@example.com',
    age: 28,
    gender: 'male',
    height: 175,
    weight: 75,
    createdAt: new Date().toISOString(),
  },
];

// Mock Food Logs
export const mockFoodLogs = [
  {
    id: 'food1',
    userId: 'user1',
    foodName: 'Chicken Breast',
    quantity: 200,
    unit: 'g',
    calories: 330,
    date: new Date().toISOString().split('T')[0],
    createdAt: new Date().toISOString(),
  },
  {
    id: 'food2',
    userId: 'user1',
    foodName: 'Brown Rice',
    quantity: 150,
    unit: 'g',
    calories: 165,
    date: new Date().toISOString().split('T')[0],
    createdAt: new Date().toISOString(),
  },
  {
    id: 'food3',
    userId: 'user1',
    foodName: 'Apple',
    quantity: 1,
    unit: 'piece',
    calories: 95,
    date: new Date().toISOString().split('T')[0],
    createdAt: new Date().toISOString(),
  },
];

// Mock Exercise Logs
export const mockExerciseLogs = [
  {
    id: 'exercise1',
    userId: 'user1',
    exerciseType: 'Running',
    duration: 30,
    caloriesBurned: 300,
    date: new Date().toISOString().split('T')[0],
    createdAt: new Date().toISOString(),
  },
  {
    id: 'exercise2',
    userId: 'user1',
    exerciseType: 'Weight Training',
    duration: 45,
    caloriesBurned: 250,
    date: new Date().toISOString().split('T')[0],
    createdAt: new Date().toISOString(),
  },
];

// Mock Goals
export const mockGoals = [
  {
    id: 'goal1',
    userId: 'user1',
    goalType: 'loss',
    targetCalories: 1800,
    targetWeight: 70,
    currentWeight: 75,
    startDate: new Date().toISOString().split('T')[0],
    targetDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    isActive: true,
    createdAt: new Date().toISOString(),
  },
];

// Mock Analytics Data (Weekly)
export const mockWeeklyAnalytics = [
  { date: '2024-01-01', caloriesConsumed: 2100, caloriesBurned: 400, netCalories: 1700 },
  { date: '2024-01-02', caloriesConsumed: 1950, caloriesBurned: 350, netCalories: 1600 },
  { date: '2024-01-03', caloriesConsumed: 2200, caloriesBurned: 500, netCalories: 1700 },
  { date: '2024-01-04', caloriesConsumed: 1800, caloriesBurned: 300, netCalories: 1500 },
  { date: '2024-01-05', caloriesConsumed: 2000, caloriesBurned: 450, netCalories: 1550 },
  { date: '2024-01-06', caloriesConsumed: 1900, caloriesBurned: 400, netCalories: 1500 },
  { date: '2024-01-07', caloriesConsumed: 2050, caloriesBurned: 380, netCalories: 1670 },
];

// Helper function to get current user (mock)
export const getCurrentUserId = () => {
  return 'user1'; // TODO: Replace with actual authenticated user ID from Firebase Auth
};

// Helper function to generate ID
export const generateId = () => {
  return `id_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

