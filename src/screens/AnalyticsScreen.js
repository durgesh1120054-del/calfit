import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, RefreshControl, Dimensions, TouchableOpacity, Keyboard } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { getWeeklyAnalytics, getGoalProgress } from '../services/analyticsService';
import StatCard from '../components/StatCard';

const { width } = Dimensions.get('window');

const AnalyticsScreen = () => {
  const [weeklyData, setWeeklyData] = useState([]);
  const [goalProgress, setGoalProgress] = useState(null);
  const [selectedPeriod, setSelectedPeriod] = useState('week');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadAnalytics = async () => {
    try {
      const data = await getWeeklyAnalytics();
      setWeeklyData(data);
      
      const progress = await getGoalProgress();
      setGoalProgress(progress);
    } catch (error) {
      console.error('Error loading analytics:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadAnalytics();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    loadAnalytics();
  };

  // Calculate statistics
  const avgConsumed = weeklyData.length > 0
    ? Math.round(weeklyData.reduce((sum, d) => sum + d.caloriesConsumed, 0) / weeklyData.length)
    : 0;
  const avgBurned = weeklyData.length > 0
    ? Math.round(weeklyData.reduce((sum, d) => sum + d.caloriesBurned, 0) / weeklyData.length)
    : 0;
  const avgNet = weeklyData.length > 0
    ? Math.round(weeklyData.reduce((sum, d) => sum + d.netCalories, 0) / weeklyData.length)
    : 0;
  
  const maxConsumed = weeklyData.length > 0
    ? Math.max(...weeklyData.map(d => d.caloriesConsumed))
    : 0;
  const maxBurned = weeklyData.length > 0
    ? Math.max(...weeklyData.map(d => d.caloriesBurned))
    : 0;

  const getInsights = () => {
    const insights = [];
    if (avgNet < 0) {
      insights.push({
        type: 'success',
        icon: 'checkmark-circle',
        text: 'Great job! You\'re maintaining a calorie deficit.',
      });
    }
    if (avgBurned > avgConsumed * 0.3) {
      insights.push({
        type: 'info',
        icon: 'flame',
        text: 'You\'re burning a good amount of calories through exercise.',
      });
    }
    if (weeklyData.length > 0) {
      const consistency = weeklyData.filter(d => d.caloriesConsumed > 0).length / weeklyData.length;
      if (consistency > 0.8) {
        insights.push({
          type: 'success',
          icon: 'trophy',
          text: 'Excellent tracking consistency!',
        });
      }
    }
    return insights;
  };

  const insights = getInsights();

  const renderBarChart = () => {
    const maxValue = Math.max(maxConsumed, maxBurned, 2000);
    const barWidth = (width - 64) / weeklyData.length - 8;

    return (
      <View style={styles.chartContainer}>
        <View style={styles.chartHeader}>
          <Text style={styles.chartTitle}>Weekly Comparison</Text>
          <View style={styles.legend}>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: '#FF6B6B' }]} />
              <Text style={styles.legendText}>Consumed</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: '#4ECDC4' }]} />
              <Text style={styles.legendText}>Burned</Text>
            </View>
          </View>
        </View>
        <View style={styles.barChart}>
          {weeklyData.map((day, index) => {
            const consumedHeight = (day.caloriesConsumed / maxValue) * 150;
            const burnedHeight = (day.caloriesBurned / maxValue) * 150;
            return (
              <View key={index} style={styles.barGroup}>
                <View style={styles.barsContainer}>
                  <View style={[styles.bar, styles.barConsumed, { height: consumedHeight }]} />
                  <View style={[styles.bar, styles.barBurned, { height: burnedHeight }]} />
                </View>
                <Text style={styles.barLabel}>
                  {new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' })}
                </Text>
              </View>
            );
          })}
        </View>
      </View>
    );
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#4CAF50" />
      }
      keyboardShouldPersistTaps="handled"
    >
      {/* Header */}
      <LinearGradient
        colors={['#FF9800', '#F57C00']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Analytics</Text>
        <Text style={styles.headerSubtitle}>Track your progress and insights</Text>
      </LinearGradient>

      {/* Period Selector */}
      <View style={styles.periodSelector}>
        {['week', 'month'].map((period) => (
          <TouchableOpacity
            key={period}
            style={[
              styles.periodButton,
              selectedPeriod === period && styles.periodButtonActive,
            ]}
            onPress={() => setSelectedPeriod(period)}
          >
            <Text
              style={[
                styles.periodButtonText,
                selectedPeriod === period && styles.periodButtonTextActive,
              ]}
            >
              {period.charAt(0).toUpperCase() + period.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Summary Cards */}
      <View style={styles.summaryContainer}>
        <StatCard
          title="Avg. Consumed"
          value={avgConsumed}
          unit="kcal"
          subtitle="Per day"
          gradient={['#FF6B6B', '#EE5A6F']}
          icon={<Ionicons name="restaurant" size={28} color="rgba(255,255,255,0.3)" />}
        />
        <StatCard
          title="Avg. Burned"
          value={avgBurned}
          unit="kcal"
          subtitle="Per day"
          gradient={['#4ECDC4', '#44A08D']}
          icon={<Ionicons name="flame" size={28} color="rgba(255,255,255,0.3)" />}
        />
      </View>

      {/* Net Calories Card */}
      <View style={styles.netCard}>
        <LinearGradient
          colors={avgNet < 0 ? ['#4CAF50', '#45a049'] : ['#FF9800', '#F57C00']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.netCardGradient}
        >
          <View style={styles.netCardContent}>
            <Ionicons 
              name={avgNet < 0 ? 'arrow-down' : 'arrow-up'} 
              size={32} 
              color="#fff" 
            />
            <Text style={styles.netCardLabel}>Average Net Calories</Text>
            <Text style={styles.netCardValue}>{Math.abs(avgNet)}</Text>
            <Text style={styles.netCardUnit}>kcal {avgNet < 0 ? 'deficit' : 'surplus'}</Text>
          </View>
        </LinearGradient>
      </View>

      {/* Chart */}
      {weeklyData.length > 0 && renderBarChart()}

      {/* Insights */}
      {insights.length > 0 && (
        <View style={styles.insightsContainer}>
          <Text style={styles.sectionTitle}>Insights</Text>
          {insights.map((insight, index) => (
            <View key={index} style={[styles.insightCard, styles[`insight${insight.type}`]]}>
              <Ionicons 
                name={insight.icon} 
                size={24} 
                color={insight.type === 'success' ? '#4CAF50' : '#2196F3'} 
              />
              <Text style={styles.insightText}>{insight.text}</Text>
            </View>
          ))}
        </View>
      )}

      {/* Daily Breakdown */}
      <View style={styles.dailyBreakdown}>
        <Text style={styles.sectionTitle}>Daily Breakdown</Text>
        {weeklyData.map((day, index) => (
          <View key={index} style={styles.dayCard}>
            <View style={styles.dayHeader}>
              <Text style={styles.dayDate}>
                {new Date(day.date).toLocaleDateString('en-US', {
                  weekday: 'long',
                  month: 'short',
                  day: 'numeric',
                })}
              </Text>
              <View style={styles.dayNet}>
                <Text style={[
                  styles.dayNetValue,
                  day.netCalories < 0 && styles.dayNetValueNegative,
                ]}>
                  {day.netCalories > 0 ? '+' : ''}{day.netCalories}
                </Text>
                <Text style={styles.dayNetUnit}>kcal</Text>
              </View>
            </View>
            <View style={styles.dayStats}>
              <View style={styles.dayStatItem}>
                <Ionicons name="restaurant" size={16} color="#FF6B6B" />
                <Text style={styles.dayStatLabel}>Consumed</Text>
                <Text style={styles.dayStatValue}>{day.caloriesConsumed} kcal</Text>
              </View>
              <View style={styles.dayStatItem}>
                <Ionicons name="flame" size={16} color="#4ECDC4" />
                <Text style={styles.dayStatLabel}>Burned</Text>
                <Text style={styles.dayStatValue}>{day.caloriesBurned} kcal</Text>
              </View>
            </View>
            <View style={styles.dayProgressBar}>
              <View 
                style={[
                  styles.dayProgressFill, 
                  { 
                    width: `${Math.min((day.caloriesConsumed / 2000) * 100, 100)}%`,
                    backgroundColor: '#FF6B6B',
                  }
                ]} 
              />
            </View>
          </View>
        ))}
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
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  periodSelector: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 16,
    gap: 12,
  },
  periodButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: '#fff',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#e0e0e0',
  },
  periodButtonActive: {
    borderColor: '#FF9800',
    backgroundColor: '#FFF3E0',
  },
  periodButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  periodButtonTextActive: {
    color: '#FF9800',
  },
  summaryContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  netCard: {
    marginHorizontal: 16,
    marginBottom: 20,
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  netCardGradient: {
    padding: 24,
  },
  netCardContent: {
    alignItems: 'center',
  },
  netCardLabel: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    marginTop: 8,
    marginBottom: 4,
  },
  netCardValue: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#fff',
  },
  netCardUnit: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 4,
  },
  chartContainer: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    marginHorizontal: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  chartHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  legend: {
    flexDirection: 'row',
    gap: 16,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  legendText: {
    fontSize: 12,
    color: '#666',
  },
  barChart: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    height: 180,
    marginTop: 20,
  },
  barGroup: {
    alignItems: 'center',
    flex: 1,
  },
  barsContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 4,
    height: 150,
    marginBottom: 8,
  },
  bar: {
    width: 20,
    borderRadius: 4,
  },
  barConsumed: {
    backgroundColor: '#FF6B6B',
  },
  barBurned: {
    backgroundColor: '#4ECDC4',
  },
  barLabel: {
    fontSize: 10,
    color: '#666',
    marginTop: 4,
  },
  insightsContainer: {
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  insightCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    gap: 12,
  },
  insightsuccess: {
    backgroundColor: '#E8F5E9',
  },
  insightinfo: {
    backgroundColor: '#E3F2FD',
  },
  insightText: {
    flex: 1,
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
  },
  dailyBreakdown: {
    paddingHorizontal: 16,
  },
  dayCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  dayHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  dayDate: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  dayNet: {
    alignItems: 'flex-end',
  },
  dayNetValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FF9800',
  },
  dayNetValueNegative: {
    color: '#4CAF50',
  },
  dayNetUnit: {
    fontSize: 11,
    color: '#999',
  },
  dayStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 12,
  },
  dayStatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dayStatLabel: {
    fontSize: 12,
    color: '#666',
    marginRight: 4,
  },
  dayStatValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  dayProgressBar: {
    height: 6,
    backgroundColor: '#e0e0e0',
    borderRadius: 3,
    overflow: 'hidden',
  },
  dayProgressFill: {
    height: '100%',
    borderRadius: 3,
  },
});

export default AnalyticsScreen;
