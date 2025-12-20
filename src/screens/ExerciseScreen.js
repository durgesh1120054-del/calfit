import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  FlatList,
  TouchableOpacity,
  Alert,
  Modal,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
  TouchableWithoutFeedback,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import InputField from '../components/InputField';
import PrimaryButton from '../components/PrimaryButton';
import SearchBar from '../components/SearchBar';
import { addExercise, getExerciseLogsByDate, deleteExercise } from '../services/exerciseService';

const QUICK_EXERCISES = [
  { type: 'Running', duration: 30, calories: 300, icon: '🏃' },
  { type: 'Cycling', duration: 30, calories: 250, icon: '🚴' },
  { type: 'Walking', duration: 30, calories: 120, icon: '🚶' },
  { type: 'Swimming', duration: 30, calories: 280, icon: '🏊' },
  { type: 'Yoga', duration: 30, calories: 120, icon: '🧘' },
  { type: 'Weight Training', duration: 45, calories: 250, icon: '💪' },
];

const EXERCISE_INTENSITY = ['Low', 'Medium', 'High'];

const ExerciseScreen = () => {
  const [exerciseLogs, setExerciseLogs] = useState([]);
  const [filteredLogs, setFilteredLogs] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [quickAddVisible, setQuickAddVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    exerciseType: '',
    duration: '',
    caloriesBurned: '',
    intensity: 'Medium',
  });

  const loadExerciseLogs = async () => {
    try {
      const logs = await getExerciseLogsByDate();
      setExerciseLogs(logs);
      setFilteredLogs(logs);
    } catch (error) {
      console.error('Error loading exercise logs:', error);
    }
  };

  useEffect(() => {
    loadExerciseLogs();
  }, []);

  useEffect(() => {
    let filtered = [...exerciseLogs];
    
    if (searchQuery) {
      filtered = filtered.filter(item =>
        item.exerciseType.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    setFilteredLogs(filtered);
  }, [searchQuery, exerciseLogs]);

  const handleAddExercise = async () => {
    if (!formData.exerciseType || !formData.caloriesBurned) {
      Alert.alert('Error', 'Please fill in exercise type and calories burned');
      return;
    }

    setLoading(true);
    try {
      const exerciseData = {
        exerciseType: formData.exerciseType,
        duration: parseFloat(formData.duration) || 0,
        caloriesBurned: parseFloat(formData.caloriesBurned) || 0,
        intensity: formData.intensity,
      };

      const result = await addExercise(exerciseData);
      if (result.success) {
        setModalVisible(false);
        setFormData({ exerciseType: '', duration: '', caloriesBurned: '', intensity: 'Medium' });
        loadExerciseLogs();
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to add exercise');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickAdd = async (exercise) => {
    try {
      const exerciseData = {
        exerciseType: exercise.type,
        duration: exercise.duration,
        caloriesBurned: exercise.calories,
        intensity: 'Medium',
      };

      const result = await addExercise(exerciseData);
      if (result.success) {
        setQuickAddVisible(false);
        loadExerciseLogs();
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to add exercise');
    }
  };

  const handleDeleteExercise = async (exerciseId) => {
    Alert.alert('Delete Exercise', 'Are you sure you want to delete this exercise entry?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteExercise(exerciseId);
            loadExerciseLogs();
          } catch (error) {
            Alert.alert('Error', 'Failed to delete exercise entry');
          }
        },
      },
    ]);
  };

  const renderExerciseItem = ({ item }) => (
    <View style={styles.exerciseItem}>
      <View style={styles.exerciseItemLeft}>
        <View style={[styles.exerciseIconContainer, getIntensityColor(item.intensity)]}>
          <Ionicons 
            name={getExerciseIcon(item.exerciseType)} 
            size={24} 
            color="#fff" 
          />
        </View>
        <View style={styles.exerciseInfo}>
          <Text style={styles.exerciseName}>{item.exerciseType}</Text>
          <View style={styles.exerciseMeta}>
            <Text style={styles.exerciseDetails}>
              {item.duration} min
            </Text>
            {item.intensity && (
              <View style={[styles.intensityBadge, getIntensityBadgeColor(item.intensity)]}>
                <Text style={[styles.intensityText, getIntensityTextColor(item.intensity)]}>
                  {item.intensity}
                </Text>
              </View>
            )}
          </View>
        </View>
      </View>
      <View style={styles.exerciseItemRight}>
        <View style={styles.caloriesContainer}>
          <Text style={styles.caloriesValue}>{item.caloriesBurned}</Text>
          <Text style={styles.caloriesUnit}>kcal</Text>
        </View>
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => handleDeleteExercise(item.id)}
        >
          <Ionicons name="trash-outline" size={20} color="#f44336" />
        </TouchableOpacity>
      </View>
    </View>
  );

  const getExerciseIcon = (type) => {
    const icons = {
      'Running': 'walk',
      'Cycling': 'bicycle',
      'Walking': 'footsteps',
      'Swimming': 'water',
      'Yoga': 'leaf',
      'Weight Training': 'barbell',
    };
    return icons[type] || 'fitness';
  };

  const getIntensityColor = (intensity) => {
    const colors = {
      'Low': { backgroundColor: '#4ECDC4' },
      'Medium': { backgroundColor: '#45B7D1' },
      'High': { backgroundColor: '#FF6B6B' },
    };
    return colors[intensity] || colors['Medium'];
  };

  const getIntensityBadgeColor = (intensity) => {
    const colors = {
      'Low': { backgroundColor: '#E0F7FA' },
      'Medium': { backgroundColor: '#E3F2FD' },
      'High': { backgroundColor: '#FFEBEE' },
    };
    return colors[intensity] || colors['Medium'];
  };

  const getIntensityTextColor = (intensity) => {
    const colors = {
      'Low': { color: '#00838F' },
      'Medium': { color: '#1976D2' },
      'High': { color: '#C62828' },
    };
    return colors[intensity] || colors['Medium'];
  };

  const totalCaloriesBurned = exerciseLogs.reduce(
    (sum, item) => sum + item.caloriesBurned,
    0
  );
  const totalDuration = exerciseLogs.reduce(
    (sum, item) => sum + item.duration,
    0
  );

  return (
    <View style={styles.container}>
      <ScrollView 
        style={styles.content} 
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header with Gradient */}
        <LinearGradient
          colors={['#4ECDC4', '#44A08D']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.header}
        >
          <View style={styles.headerContent}>
            <View>
              <Text style={styles.headerTitle}>Exercise Tracker</Text>
              <Text style={styles.headerSubtitle}>Log your workouts</Text>
            </View>
            <View style={styles.statsBadge}>
              <Text style={styles.statsValue}>{totalCaloriesBurned}</Text>
              <Text style={styles.statsUnit}>kcal burned</Text>
            </View>
          </View>
        </LinearGradient>

        {/* Stats Cards */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Ionicons name="flame" size={24} color="#FF6B6B" />
            <Text style={styles.statValue}>{totalCaloriesBurned}</Text>
            <Text style={styles.statLabel}>Calories</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="time" size={24} color="#4ECDC4" />
            <Text style={styles.statValue}>{totalDuration}</Text>
            <Text style={styles.statLabel}>Minutes</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="fitness" size={24} color="#45B7D1" />
            <Text style={styles.statValue}>{exerciseLogs.length}</Text>
            <Text style={styles.statLabel}>Workouts</Text>
          </View>
        </View>

        {/* Quick Add Section */}
        <View style={styles.quickAddSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Quick Add</Text>
            <TouchableOpacity onPress={() => setQuickAddVisible(!quickAddVisible)}>
              <Ionicons 
                name={quickAddVisible ? "chevron-up" : "chevron-down"} 
                size={20} 
                color="#666" 
              />
            </TouchableOpacity>
          </View>
          {quickAddVisible && (
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false}
              style={styles.quickAddScroll}
            >
              {QUICK_EXERCISES.map((exercise, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.quickExerciseCard}
                  onPress={() => handleQuickAdd(exercise)}
                >
                  <Text style={styles.quickExerciseIcon}>{exercise.icon}</Text>
                  <Text style={styles.quickExerciseName}>{exercise.type}</Text>
                  <Text style={styles.quickExerciseDetails}>
                    {exercise.duration} min • {exercise.calories} kcal
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          )}
        </View>

        {/* Search Bar */}
        <SearchBar
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search exercises..."
        />

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <PrimaryButton
            title="+ Add Custom Exercise"
            onPress={() => setModalVisible(true)}
            icon="add-circle"
            style={styles.addButton}
          />
        </View>

        {/* Exercise List */}
        <View style={styles.listHeader}>
          <Text style={styles.sectionTitle}>
            Exercise Log ({filteredLogs.length})
          </Text>
        </View>
        {filteredLogs.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="fitness-outline" size={64} color="#ccc" />
            <Text style={styles.emptyText}>No exercises logged yet</Text>
            <Text style={styles.emptySubtext}>Add your first workout to get started!</Text>
          </View>
        ) : (
          <FlatList
            data={filteredLogs}
            renderItem={renderExerciseItem}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
          />
        )}
      </ScrollView>

      {/* Add Exercise Modal */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => {
          Keyboard.dismiss();
          setModalVisible(false);
        }}
      >
        <TouchableWithoutFeedback onPress={() => {
          Keyboard.dismiss();
          setModalVisible(false);
        }}>
          <View style={styles.modalOverlay}>
            <TouchableWithoutFeedback onPress={() => {}}>
              <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
                style={styles.modalContentWrapper}
              >
                <View style={styles.modalContent}>
                  <View style={styles.modalHeader}>
                    <Text style={styles.modalTitle}>Add Exercise</Text>
                    <TouchableOpacity 
                      onPress={() => {
                        Keyboard.dismiss();
                        setModalVisible(false);
                      }}
                      hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                    >
                      <Ionicons name="close" size={24} color="#666" />
                    </TouchableOpacity>
                  </View>

                  <ScrollView 
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                    nestedScrollEnabled={true}
                  >
              <InputField
                label="Exercise Type"
                value={formData.exerciseType}
                onChangeText={(value) => setFormData({ ...formData, exerciseType: value })}
                placeholder="e.g., Running, Weight Training"
                icon="fitness"
              />

              <View style={styles.rowInputs}>
                <View style={styles.halfInput}>
                  <InputField
                    label="Duration (min)"
                    value={formData.duration}
                    onChangeText={(value) => setFormData({ ...formData, duration: value })}
                    placeholder="30"
                    keyboardType="numeric"
                    icon="time"
                  />
                </View>
                <View style={styles.halfInput}>
                  <InputField
                    label="Calories Burned"
                    value={formData.caloriesBurned}
                    onChangeText={(value) => setFormData({ ...formData, caloriesBurned: value })}
                    placeholder="300"
                    keyboardType="numeric"
                    icon="flame"
                  />
                </View>
              </View>

              <View style={styles.intensitySelector}>
                <Text style={styles.intensityLabel}>Intensity Level</Text>
                <View style={styles.intensityButtons}>
                  {EXERCISE_INTENSITY.map((intensity) => (
                    <TouchableOpacity
                      key={intensity}
                      style={[
                        styles.intensityButton,
                        formData.intensity === intensity && styles.intensityButtonActive,
                        getIntensityBadgeColor(intensity),
                      ]}
                      onPress={() => setFormData({ ...formData, intensity })}
                    >
                      <Text
                        style={[
                          styles.intensityButtonText,
                          formData.intensity === intensity && getIntensityTextColor(intensity),
                        ]}
                      >
                        {intensity}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <View style={styles.modalButtons}>
                <PrimaryButton
                  title="Cancel"
                  onPress={() => {
                    Keyboard.dismiss();
                    setModalVisible(false);
                    setFormData({ exerciseType: '', duration: '', caloriesBurned: '', intensity: 'Medium' });
                  }}
                  variant="outline"
                  style={styles.cancelButton}
                />
                <PrimaryButton
                  title="Add Exercise"
                  onPress={handleAddExercise}
                  loading={loading}
                  icon="checkmark"
                  style={styles.submitButton}
                />
              </View>
            </ScrollView>
                </View>
              </KeyboardAvoidingView>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  content: {
    flex: 1,
  },
  header: {
    padding: 24,
    paddingTop: 40,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    marginBottom: 20,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  statsBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 16,
    padding: 12,
    alignItems: 'center',
    minWidth: 100,
  },
  statsValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  statsUnit: {
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  statsRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 16,
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  quickAddSection: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  quickAddScroll: {
    marginTop: 8,
  },
  quickExerciseCard: {
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 16,
    marginRight: 12,
    alignItems: 'center',
    minWidth: 120,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  quickExerciseIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  quickExerciseName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
    textAlign: 'center',
  },
  quickExerciseDetails: {
    fontSize: 11,
    color: '#666',
    textAlign: 'center',
  },
  actionButtons: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  addButton: {
    marginVertical: 0,
  },
  listHeader: {
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  exerciseItem: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  exerciseItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  exerciseIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  exerciseInfo: {
    flex: 1,
  },
  exerciseName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  exerciseMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  exerciseDetails: {
    fontSize: 13,
    color: '#666',
  },
  intensityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  intensityText: {
    fontSize: 10,
    fontWeight: '600',
  },
  exerciseItemRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  caloriesContainer: {
    alignItems: 'flex-end',
  },
  caloriesValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4ECDC4',
  },
  caloriesUnit: {
    fontSize: 11,
    color: '#999',
  },
  deleteButton: {
    padding: 8,
  },
  emptyState: {
    alignItems: 'center',
    padding: 40,
    marginTop: 20,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#666',
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
    marginTop: 8,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContentWrapper: {
    maxHeight: '90%',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: Platform.OS === 'ios' ? 40 : 24,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  rowInputs: {
    flexDirection: 'row',
    gap: 12,
  },
  halfInput: {
    flex: 1,
  },
  intensitySelector: {
    marginBottom: 20,
  },
  intensityLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  intensityButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  intensityButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  intensityButtonActive: {
    borderColor: '#333',
  },
  intensityButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  cancelButton: {
    flex: 1,
  },
  submitButton: {
    flex: 1,
  },
});

export default ExerciseScreen;
