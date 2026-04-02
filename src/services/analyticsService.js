/**
 * Analytics Service
 * Handles analytics and progress calculations
 * Integrated with Firestore via food and exercise services
 */

import { getTotalCaloriesByDate } from './foodService';
import { getTotalCaloriesBurnedByDate } from './exerciseService';
import { getActiveGoal } from './goalService';

/**
 * Get daily statistics for a specific date
 */
export const getDailyStats = async (date) => {
  try {
    const targetDate = date || new Date().toISOString().split('T')[0];
    const caloriesConsumed = await getTotalCaloriesByDate(targetDate);
    const caloriesBurned = await getTotalCaloriesBurnedByDate(targetDate);
    const netCalories = caloriesConsumed - caloriesBurned;
    
    return {
      date: targetDate,
      caloriesConsumed,
      caloriesBurned,
      netCalories,
    };
  } catch (error) {
    console.error('Get daily stats error:', error);
    return {
      date: date || new Date().toISOString().split('T')[0],
      caloriesConsumed: 0,
      caloriesBurned: 0,
      netCalories: 0,
    };
  }
};

/**
 * Get weekly analytics for last 7 days
 */
export const getWeeklyAnalytics = async () => {
  try {
    const endDate = new Date();
    const startDate = new Date(endDate.getTime() - 6 * 24 * 60 * 60 * 1000); // Last 7 days including today
    
    const dates = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date(startDate.getTime() + i * 24 * 60 * 60 * 1000);
      dates.push(date.toISOString().split('T')[0]);
    }
    
    const weeklyData = await Promise.all(
      dates.map(date => getDailyStats(date))
    );
    
    return weeklyData;
  } catch (error) {
    console.error('Get weekly analytics error:', error);
    return [];
  }
};

/**
 * Get monthly analytics for last 30 days
 */
export const getMonthlyAnalytics = async () => {
  try {
    const endDate = new Date();
    const startDate = new Date(endDate.getTime() - 29 * 24 * 60 * 60 * 1000); // Last 30 days including today
    
    const dates = [];
    for (let i = 0; i < 30; i++) {
      const date = new Date(startDate.getTime() + i * 24 * 60 * 60 * 1000);
      dates.push(date.toISOString().split('T')[0]);
    }
    
    const monthlyData = await Promise.all(
      dates.map(date => getDailyStats(date))
    );
    
    return monthlyData;
  } catch (error) {
    console.error('Get monthly analytics error:', error);
    return [];
  }
};

/**
 * Calculate progress towards goal
 */
export const getGoalProgress = async () => {
  try {
    const activeGoal = await getActiveGoal();
    const dailyStats = await getDailyStats();
    
    if (activeGoal && activeGoal.targetCalories) {
      const progress = Math.min(
        Math.max((dailyStats.netCalories / activeGoal.targetCalories) * 100, 0),
        100
      );
      
      return {
        goalType: activeGoal.goalType,
        targetCalories: activeGoal.targetCalories,
        currentCalories: dailyStats.netCalories,
        progress,
      };
    }
    
    // No active goal
    return {
      goalType: null,
      targetCalories: 0,
      currentCalories: dailyStats.netCalories,
      progress: 0,
    };
  } catch (error) {
    console.error('Get goal progress error:', error);
    return {
      goalType: null,
      targetCalories: 0,
      currentCalories: 0,
      progress: 0,
    };
  }
};

