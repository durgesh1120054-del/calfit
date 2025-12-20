/**
 * FoodLog Model
 * Represents a food entry in the user's log
 */
class FoodLog {
  constructor(data = {}) {
    this.id = data.id || '';
    this.userId = data.userId || '';
    this.foodName = data.foodName || '';
    this.quantity = data.quantity || 0;
    this.unit = data.unit || 'g';
    this.calories = data.calories || 0;
    this.mealCategory = data.mealCategory || '';
    this.date = data.date || new Date().toISOString().split('T')[0];
    this.createdAt = data.createdAt || new Date().toISOString();
  }

  toJSON() {
    return {
      id: this.id,
      userId: this.userId,
      foodName: this.foodName,
      quantity: this.quantity,
      unit: this.unit,
      calories: this.calories,
      mealCategory: this.mealCategory,
      date: this.date,
      createdAt: this.createdAt,
    };
  }
}

export default FoodLog;

