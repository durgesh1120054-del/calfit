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
  Animated,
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
import { addFood, getFoodLogsByDate, deleteFood } from '../services/foodService';

const QUICK_FOODS = [
  { name: 'Apple', calories: 95, icon: '🍎' },
  { name: 'Banana', calories: 105, icon: '🍌' },
  { name: 'Chicken Breast', calories: 165, icon: '🍗' },
  { name: 'Rice', calories: 130, icon: '🍚' },
  { name: 'Egg', calories: 70, icon: '🥚' },
  { name: 'Salad', calories: 50, icon: '🥗' },
];

const MEAL_CATEGORIES = ['Breakfast', 'Lunch', 'Dinner', 'Snack'];

const FoodScreen = () => {
  const [foodLogs, setFoodLogs] = useState([]);
  const [filteredLogs, setFilteredLogs] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [quickAddVisible, setQuickAddVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    foodName: '',
    quantity: '',
    unit: 'g',
    calories: '',
    mealCategory: 'Breakfast',
  });

  const loadFoodLogs = async () => {
    try {
      const logs = await getFoodLogsByDate();
      setFoodLogs(logs);
      setFilteredLogs(logs);
    } catch (error) {
      console.error('Error loading food logs:', error);
    }
  };

  useEffect(() => {
    loadFoodLogs();
  }, []);

  useEffect(() => {
    let filtered = [...foodLogs];
    
    if (searchQuery) {
      filtered = filtered.filter(item =>
        item.foodName.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    setFilteredLogs(filtered);
  }, [searchQuery, foodLogs]);

  const handleAddFood = async () => {
    if (!formData.foodName || !formData.calories) {
      Alert.alert('Error', 'Please fill in food name and calories');
      return;
    }

    setLoading(true);
    try {
      const foodData = {
        foodName: formData.foodName,
        quantity: parseFloat(formData.quantity) || 0,
        unit: formData.unit,
        calories: parseFloat(formData.calories) || 0,
        mealCategory: formData.mealCategory,
      };

      const result = await addFood(foodData);
      if (result.success) {
        setModalVisible(false);
        setFormData({ foodName: '', quantity: '', unit: 'g', calories: '', mealCategory: 'Breakfast' });
        loadFoodLogs();
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to add food');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickAdd = async (food) => {
    try {
      const foodData = {
        foodName: food.name,
        quantity: 1,
        unit: 'piece',
        calories: food.calories,
        mealCategory: 'Snack',
      };

      const result = await addFood(foodData);
      if (result.success) {
        setQuickAddVisible(false);
        loadFoodLogs();
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to add food');
    }
  };

  const handleDeleteFood = async (foodId) => {
    Alert.alert('Delete Food', 'Are you sure you want to delete this food entry?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteFood(foodId);
            loadFoodLogs();
          } catch (error) {
            Alert.alert('Error', 'Failed to delete food entry');
          }
        },
      },
    ]);
  };

  const renderFoodItem = ({ item, index }) => (
    <Animated.View
      style={[
        styles.foodItem,
        { opacity: 1, transform: [{ translateY: 0 }] }
      ]}
    >
      <View style={styles.foodItemLeft}>
        <View style={styles.foodIconContainer}>
          <Text style={styles.foodIcon}>🍽️</Text>
        </View>
        <View style={styles.foodInfo}>
          <Text style={styles.foodName}>{item.foodName}</Text>
          <View style={styles.foodMeta}>
            <Text style={styles.foodDetails}>
              {item.quantity} {item.unit}
            </Text>
            {item.mealCategory && (
              <View style={styles.categoryBadge}>
                <Text style={styles.categoryText}>{item.mealCategory}</Text>
              </View>
            )}
          </View>
        </View>
      </View>
      <View style={styles.foodItemRight}>
        <View style={styles.caloriesContainer}>
          <Text style={styles.caloriesValue}>{item.calories}</Text>
          <Text style={styles.caloriesUnit}>kcal</Text>
        </View>
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => handleDeleteFood(item.id)}
        >
          <Ionicons name="trash-outline" size={20} color="#f44336" />
        </TouchableOpacity>
      </View>
    </Animated.View>
  );

  const totalCalories = foodLogs.reduce((sum, item) => sum + item.calories, 0);
  const mealBreakdown = {
    Breakfast: foodLogs.filter(f => f.mealCategory === 'Breakfast').reduce((sum, f) => sum + f.calories, 0),
    Lunch: foodLogs.filter(f => f.mealCategory === 'Lunch').reduce((sum, f) => sum + f.calories, 0),
    Dinner: foodLogs.filter(f => f.mealCategory === 'Dinner').reduce((sum, f) => sum + f.calories, 0),
    Snack: foodLogs.filter(f => f.mealCategory === 'Snack').reduce((sum, f) => sum + f.calories, 0),
  };

  return (
    <View style={styles.container}>
      <ScrollView 
        style={styles.content} 
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header with Gradient */}
        <LinearGradient
          colors={['#FF6B6B', '#EE5A6F']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.header}
        >
          <View style={styles.headerContent}>
            <View>
              <Text style={styles.headerTitle}>Food Tracker</Text>
              <Text style={styles.headerSubtitle}>Track your daily nutrition</Text>
            </View>
            <View style={styles.totalCaloriesBadge}>
              <Text style={styles.totalCaloriesValue}>{totalCalories}</Text>
              <Text style={styles.totalCaloriesUnit}>kcal</Text>
            </View>
          </View>
        </LinearGradient>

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
              {QUICK_FOODS.map((food, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.quickFoodCard}
                  onPress={() => handleQuickAdd(food)}
                >
                  <Text style={styles.quickFoodIcon}>{food.icon}</Text>
                  <Text style={styles.quickFoodName}>{food.name}</Text>
                  <Text style={styles.quickFoodCalories}>{food.calories} kcal</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          )}
        </View>

        {/* Meal Breakdown */}
        <View style={styles.mealBreakdown}>
          <Text style={styles.sectionTitle}>Meal Breakdown</Text>
          <View style={styles.mealBreakdownGrid}>
            {Object.entries(mealBreakdown).map(([meal, calories]) => (
              <View key={meal} style={styles.mealCard}>
                <Text style={styles.mealName}>{meal}</Text>
                <Text style={styles.mealCalories}>{calories} kcal</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Search Bar */}
        <SearchBar
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search food entries..."
        />

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <PrimaryButton
            title="+ Add Custom Food"
            onPress={() => setModalVisible(true)}
            icon="add-circle"
            style={styles.addButton}
          />
        </View>

        {/* Food List */}
        <View style={styles.listHeader}>
          <Text style={styles.sectionTitle}>
            Food Log ({filteredLogs.length})
          </Text>
        </View>
        {filteredLogs.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="restaurant-outline" size={64} color="#ccc" />
            <Text style={styles.emptyText}>No food entries yet</Text>
            <Text style={styles.emptySubtext}>Add your first meal to get started!</Text>
          </View>
        ) : (
          <FlatList
            data={filteredLogs}
            renderItem={renderFoodItem}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
          />
        )}
      </ScrollView>

      {/* Add Food Modal */}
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
                    <Text style={styles.modalTitle}>Add Food</Text>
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
                label="Food Name"
                value={formData.foodName}
                onChangeText={(value) => setFormData({ ...formData, foodName: value })}
                placeholder="e.g., Chicken Breast"
                icon="restaurant"
              />

              <View style={styles.rowInputs}>
                <View style={styles.halfInput}>
                  <InputField
                    label="Quantity"
                    value={formData.quantity}
                    onChangeText={(value) => setFormData({ ...formData, quantity: value })}
                    placeholder="200"
                    keyboardType="numeric"
                  />
                </View>
                <View style={styles.halfInput}>
                  <InputField
                    label="Unit"
                    value={formData.unit}
                    onChangeText={(value) => setFormData({ ...formData, unit: value })}
                    placeholder="g"
                  />
                </View>
              </View>

              <InputField
                label="Calories"
                value={formData.calories}
                onChangeText={(value) => setFormData({ ...formData, calories: value })}
                placeholder="e.g., 330"
                keyboardType="numeric"
                icon="flame"
              />

              <View style={styles.mealCategorySelector}>
                <Text style={styles.mealCategoryLabel}>Meal Category</Text>
                <View style={styles.categoryButtons}>
                  {MEAL_CATEGORIES.map((category) => (
                    <TouchableOpacity
                      key={category}
                      style={[
                        styles.categoryButton,
                        formData.mealCategory === category && styles.categoryButtonActive,
                      ]}
                      onPress={() => setFormData({ ...formData, mealCategory: category })}
                    >
                      <Text
                        style={[
                          styles.categoryButtonText,
                          formData.mealCategory === category && styles.categoryButtonTextActive,
                        ]}
                      >
                        {category}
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
                    setFormData({ foodName: '', quantity: '', unit: 'g', calories: '', mealCategory: 'Breakfast' });
                  }}
                  variant="outline"
                  style={styles.cancelButton}
                />
                <PrimaryButton
                  title="Add Food"
                  onPress={handleAddFood}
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
  totalCaloriesBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 16,
    padding: 12,
    alignItems: 'center',
    minWidth: 80,
  },
  totalCaloriesValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  totalCaloriesUnit: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.9)',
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
  quickFoodCard: {
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 16,
    marginRight: 12,
    alignItems: 'center',
    minWidth: 100,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  quickFoodIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  quickFoodName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  quickFoodCalories: {
    fontSize: 11,
    color: '#666',
  },
  mealBreakdown: {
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
  mealBreakdownGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 12,
    gap: 8,
  },
  mealCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
  },
  mealName: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  mealCalories: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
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
  foodItem: {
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
  foodItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  foodIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FFF3E0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  foodIcon: {
    fontSize: 24,
  },
  foodInfo: {
    flex: 1,
  },
  foodName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  foodMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  foodDetails: {
    fontSize: 13,
    color: '#666',
  },
  categoryBadge: {
    backgroundColor: '#E3F2FD',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  categoryText: {
    fontSize: 10,
    color: '#1976D2',
    fontWeight: '600',
  },
  foodItemRight: {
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
    color: '#FF6B6B',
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
  mealCategorySelector: {
    marginBottom: 20,
  },
  mealCategoryLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  categoryButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#f5f5f5',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  categoryButtonActive: {
    backgroundColor: '#E8F5E9',
    borderColor: '#4CAF50',
  },
  categoryButtonText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '600',
  },
  categoryButtonTextActive: {
    color: '#4CAF50',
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

export default FoodScreen;
