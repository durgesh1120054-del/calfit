import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, TouchableOpacity, Keyboard, KeyboardAvoidingView, Platform } from 'react-native';
import InputField from '../components/InputField';
import PrimaryButton from '../components/PrimaryButton';
import { saveGoal, getActiveGoal } from '../services/goalService';

const GoalScreen = () => {
  const [goal, setGoal] = useState(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    goalType: 'maintain',
    targetCalories: '',
    targetWeight: '',
    currentWeight: '',
    targetDate: '',
  });

  const loadActiveGoal = async () => {
    try {
      const activeGoal = await getActiveGoal();
      if (activeGoal) {
        setGoal(activeGoal);
        setFormData({
          goalType: activeGoal.goalType,
          targetCalories: activeGoal.targetCalories.toString(),
          targetWeight: activeGoal.targetWeight.toString(),
          currentWeight: activeGoal.currentWeight.toString(),
          targetDate: activeGoal.targetDate || '',
        });
      }
    } catch (error) {
      console.error('Error loading goal:', error);
    }
  };

  useEffect(() => {
    loadActiveGoal();
  }, []);

  const handleSaveGoal = async () => {
    if (!formData.targetCalories) {
      Alert.alert('Error', 'Please enter target calories');
      return;
    }

    setLoading(true);
    try {
      const goalData = {
        id: goal?.id,
        goalType: formData.goalType,
        targetCalories: parseFloat(formData.targetCalories) || 0,
        targetWeight: parseFloat(formData.targetWeight) || 0,
        currentWeight: parseFloat(formData.currentWeight) || 0,
        targetDate: formData.targetDate,
        isActive: true,
      };

      const result = await saveGoal(goalData);
      if (result.success) {
        setGoal(result.goal);
        Alert.alert('Success', 'Goal saved successfully');
        loadActiveGoal();
      } else {
        Alert.alert('Error', result.error || 'Failed to save goal');
      }
    } catch (error) {
      Alert.alert('Error', 'An error occurred while saving goal');
    } finally {
      setLoading(false);
    }
  };

  const goalTypeOptions = [
    { label: 'Weight Loss', value: 'loss' },
    { label: 'Weight Gain', value: 'gain' },
    { label: 'Maintain Weight', value: 'maintain' },
  ];

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
    >
      <ScrollView 
        style={styles.container} 
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
      >
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Set Your Fitness Goals</Text>
        <Text style={styles.headerSubtitle}>
          Define your targets to track your progress
        </Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>Goal Type</Text>
        <View style={styles.goalTypeContainer}>
          {goalTypeOptions.map((option) => (
            <TouchableOpacity
              key={option.value}
              style={[
                styles.goalTypeButton,
                formData.goalType === option.value && styles.goalTypeButtonActive,
              ]}
              onPress={() => setFormData({ ...formData, goalType: option.value })}
            >
              <Text
                style={[
                  styles.goalTypeText,
                  formData.goalType === option.value && styles.goalTypeTextActive,
                ]}
              >
                {option.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <InputField
          label="Target Calories (per day)"
          value={formData.targetCalories}
          onChangeText={(value) => setFormData({ ...formData, targetCalories: value })}
          placeholder="e.g., 1800"
          keyboardType="numeric"
        />

        <InputField
          label="Current Weight (kg)"
          value={formData.currentWeight}
          onChangeText={(value) => setFormData({ ...formData, currentWeight: value })}
          placeholder="e.g., 75"
          keyboardType="numeric"
        />

        <InputField
          label="Target Weight (kg)"
          value={formData.targetWeight}
          onChangeText={(value) => setFormData({ ...formData, targetWeight: value })}
          placeholder="e.g., 70"
          keyboardType="numeric"
        />

        <InputField
          label="Target Date (YYYY-MM-DD)"
          value={formData.targetDate}
          onChangeText={(value) => setFormData({ ...formData, targetDate: value })}
          placeholder="e.g., 2024-12-31"
        />

        <PrimaryButton
          title={goal ? 'Update Goal' : 'Save Goal'}
          onPress={handleSaveGoal}
          loading={loading}
        />
      </View>

      {goal && (
        <View style={styles.currentGoalCard}>
          <Text style={styles.currentGoalTitle}>Current Active Goal</Text>
          <Text style={styles.currentGoalText}>
            Type: {goal.goalType.charAt(0).toUpperCase() + goal.goalType.slice(1)}
          </Text>
          <Text style={styles.currentGoalText}>
            Target Calories: {goal.targetCalories} kcal/day
          </Text>
          {goal.targetWeight > 0 && (
            <Text style={styles.currentGoalText}>
              Target Weight: {goal.targetWeight} kg
            </Text>
          )}
        </View>
      )}
    </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 16,
  },
  header: {
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#666',
  },
  form: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  goalTypeContainer: {
    flexDirection: 'row',
    marginBottom: 16,
    gap: 8,
  },
  goalTypeButton: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  goalTypeButtonActive: {
    backgroundColor: '#4CAF50',
    borderColor: '#4CAF50',
  },
  goalTypeText: {
    fontSize: 12,
    color: '#666',
    fontWeight: '600',
  },
  goalTypeTextActive: {
    color: '#fff',
  },
  currentGoalCard: {
    backgroundColor: '#E8F5E9',
    borderRadius: 12,
    padding: 16,
    marginTop: 8,
  },
  currentGoalTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 8,
  },
  currentGoalText: {
    fontSize: 14,
    color: '#2E7D32',
    marginBottom: 4,
  },
});

export default GoalScreen;

