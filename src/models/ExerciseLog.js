/**
 * ExerciseLog Model
 * Represents an exercise entry in the user's log
 */
class ExerciseLog {
  constructor(data = {}) {
    this.id = data.id || '';
    this.userId = data.userId || '';
    this.exerciseType = data.exerciseType || '';
    this.duration = data.duration || 0; // in minutes
    this.caloriesBurned = data.caloriesBurned || 0;
    this.intensity = data.intensity || 'Medium';
    this.date = data.date || new Date().toISOString().split('T')[0];
    this.createdAt = data.createdAt || new Date().toISOString();
  }

  toJSON() {
    return {
      id: this.id,
      userId: this.userId,
      exerciseType: this.exerciseType,
      duration: this.duration,
      caloriesBurned: this.caloriesBurned,
      intensity: this.intensity,
      date: this.date,
      createdAt: this.createdAt,
    };
  }
}

export default ExerciseLog;

