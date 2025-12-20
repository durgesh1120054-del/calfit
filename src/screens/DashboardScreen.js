import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, RefreshControl, Dimensions, Keyboard } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import StatCard from '../components/StatCard';
import { getDailyStats, getGoalProgress } from '../services/analyticsService';

const { width } = Dimensions.get('window');

const DashboardScreen = () => {
  const [stats, setStats] = useState({
    caloriesConsumed: 0,
    caloriesBurned: 0,
    netCalories: 0,
  });
  const [goalProgress, setGoalProgress] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadStats = async () => {
    try {
      const dailyStats = await getDailyStats();
      setStats(dailyStats);
      
      const progress = await getGoalProgress();
      setGoalProgress(progress);
    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadStats();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    loadStats();
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  const getNetCaloriesStatus = () => {
    if (stats.netCalories > 0) return { text: 'Surplus', color: '#FF9800', icon: 'arrow-up' };
    if (stats.netCalories < 0) return { text: 'Deficit', color: '#4CAF50', icon: 'arrow-down' };
    return { text: 'Balanced', color: '#2196F3', icon: 'checkmark-circle' };
  };

  const status = getNetCaloriesStatus();

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#4CAF50" />
      }
      keyboardShouldPersistTaps="handled"
    >
      {/* Header with Gradient */}
      <LinearGradient
        colors={['#4CAF50', '#45a049']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <Text style={styles.greeting}>{getGreeting()}! 👋</Text>
        <Text style={styles.headerTitle}>Today's Overview</Text>
        <Text style={styles.headerSubtitle}>
          {new Date().toLocaleDateString('en-US', {
            weekday: 'long',
            month: 'long',
            day: 'numeric',
          })}
        </Text>
      </LinearGradient>

      {/* Main Stats Cards */}
      <View style={styles.statsContainer}>
        <StatCard
          title="Calories Consumed"
          value={stats.caloriesConsumed}
          unit="kcal"
          subtitle="From food intake"
          gradient={['#FF6B6B', '#EE5A6F']}
          icon={<Ionicons name="restaurant" size={32} color="rgba(255,255,255,0.3)" />}
          progress={stats.caloriesConsumed}
          maxValue={goalProgress?.targetCalories || 2000}
        />
        <StatCard
          title="Calories Burned"
          value={stats.caloriesBurned}
          unit="kcal"
          subtitle="From exercises"
          gradient={['#4ECDC4', '#44A08D']}
          icon={<Ionicons name="flame" size={32} color="rgba(255,255,255,0.3)" />}
        />
      </View>

      {/* Net Calories Card */}
      <View style={styles.netContainer}>
        <LinearGradient
          colors={status.color === '#4CAF50' ? ['#4CAF50', '#45a049'] : status.color === '#FF9800' ? ['#FF9800', '#F57C00'] : ['#2196F3', '#1976D2']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.netCard}
        >
          <View style={styles.netCardHeader}>
            <Ionicons name={status.icon} size={24} color="#fff" />
            <Text style={styles.netCardTitle}>Net Calories</Text>
          </View>
          <Text style={styles.netValue}>{Math.abs(stats.netCalories).toLocaleString()}</Text>
          <Text style={styles.netUnit}>kcal {status.text}</Text>
          <View style={styles.netProgressBar}>
            <View 
              style={[
                styles.netProgressFill, 
                { 
                  width: `${Math.min(Math.abs(stats.netCalories) / (goalProgress?.targetCalories || 2000) * 100, 100)}%`,
                  backgroundColor: '#fff',
                }
              ]} 
            />
          </View>
        </LinearGradient>
      </View>

      {/* Goal Progress */}
      {goalProgress && (
        <View style={styles.goalCard}>
          <View style={styles.goalCardHeader}>
            <Ionicons name="flag" size={20} color="#4CAF50" />
            <Text style={styles.goalCardTitle}>Goal Progress</Text>
          </View>
          <View style={styles.goalInfo}>
            <View style={styles.goalInfoItem}>
              <Text style={styles.goalLabel}>Target</Text>
              <Text style={styles.goalValue}>{goalProgress.targetCalories} kcal</Text>
            </View>
            <View style={styles.goalInfoItem}>
              <Text style={styles.goalLabel}>Current</Text>
              <Text style={styles.goalValue}>{goalProgress.currentCalories} kcal</Text>
            </View>
            <View style={styles.goalInfoItem}>
              <Text style={styles.goalLabel}>Progress</Text>
              <Text style={[styles.goalValue, { color: '#4CAF50' }]}>
                {Math.round(goalProgress.progress)}%
              </Text>
            </View>
          </View>
          <View style={styles.goalProgressBar}>
            <View 
              style={[
                styles.goalProgressFill, 
                { width: `${Math.min(goalProgress.progress, 100)}%` }
              ]} 
            />
          </View>
        </View>
      )}

      {/* Quick Actions */}
      <View style={styles.quickActions}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionButtons}>
          <View style={styles.actionButton}>
            <Ionicons name="add-circle" size={28} color="#4CAF50" />
            <Text style={styles.actionButtonText}>Add Food</Text>
          </View>
          <View style={styles.actionButton}>
            <Ionicons name="fitness" size={28} color="#2196F3" />
            <Text style={styles.actionButtonText}>Log Exercise</Text>
          </View>
          <View style={styles.actionButton}>
            <Ionicons name="analytics" size={28} color="#FF9800" />
            <Text style={styles.actionButtonText}>View Analytics</Text>
          </View>
        </View>
      </View>

      {/* Tips Card */}
      <View style={styles.tipsCard}>
        <View style={styles.tipsHeader}>
          <Ionicons name="bulb" size={20} color="#FF9800" />
          <Text style={styles.tipsTitle}>Daily Tip</Text>
        </View>
        <Text style={styles.tipsText}>
          {stats.netCalories < 0 
            ? 'Great job! You\'re in a calorie deficit. Keep tracking your meals and exercises consistently.'
            : stats.netCalories > 0
            ? 'You\'re above your target. Consider adding a workout or adjusting your meals for the rest of the day.'
            : 'Perfect balance! You\'re right on track with your calorie goals.'}
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  content: {
    paddingBottom: 20,
  },
  header: {
    padding: 24,
    paddingTop: 40,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    marginBottom: 20,
  },
  greeting: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: 4,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  netContainer: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  netCard: {
    borderRadius: 20,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  netCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  netCardTitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    marginLeft: 8,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  netValue: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  netUnit: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 16,
  },
  netProgressBar: {
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  netProgressFill: {
    height: '100%',
    borderRadius: 4,
  },
  goalCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  goalCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  goalCardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginLeft: 8,
  },
  goalInfo: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 16,
  },
  goalInfoItem: {
    alignItems: 'center',
  },
  goalLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  goalValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  goalProgressBar: {
    height: 10,
    backgroundColor: '#e0e0e0',
    borderRadius: 5,
    overflow: 'hidden',
  },
  goalProgressFill: {
    height: '100%',
    backgroundColor: '#4CAF50',
    borderRadius: 5,
  },
  quickActions: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginHorizontal: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  actionButtonText: {
    fontSize: 12,
    color: '#666',
    marginTop: 8,
    fontWeight: '600',
  },
  tipsCard: {
    backgroundColor: '#FFF9E6',
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#FF9800',
  },
  tipsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginLeft: 8,
  },
  tipsText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
});

export default DashboardScreen;
