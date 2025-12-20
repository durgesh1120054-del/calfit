/**
 * Goal Model
 * Represents user fitness goals
 */
class Goal {
  constructor(data = {}) {
    this.id = data.id || '';
    this.userId = data.userId || '';
    this.goalType = data.goalType || 'maintain'; // 'loss', 'gain', 'maintain'
    this.targetCalories = data.targetCalories || 2000;
    this.targetWeight = data.targetWeight || 0;
    this.currentWeight = data.currentWeight || 0;
    this.startDate = data.startDate || new Date().toISOString().split('T')[0];
    this.targetDate = data.targetDate || '';
    this.isActive = data.isActive !== undefined ? data.isActive : true;
    this.createdAt = data.createdAt || new Date().toISOString();
  }

  toJSON() {
    return {
      id: this.id,
      userId: this.userId,
      goalType: this.goalType,
      targetCalories: this.targetCalories,
      targetWeight: this.targetWeight,
      currentWeight: this.currentWeight,
      startDate: this.startDate,
      targetDate: this.targetDate,
      isActive: this.isActive,
      createdAt: this.createdAt,
    };
  }
}

export default Goal;

