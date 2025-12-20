/**
 * User Model
 * Represents user profile data
 */
class User {
  constructor(data = {}) {
    this.id = data.id || '';
    this.name = data.name || '';
    this.email = data.email || '';
    this.age = data.age || 0;
    this.gender = data.gender || '';
    this.height = data.height || 0; // in cm
    this.weight = data.weight || 0; // in kg
    this.createdAt = data.createdAt || new Date().toISOString();
  }

  toJSON() {
    return {
      id: this.id,
      name: this.name,
      email: this.email,
      age: this.age,
      gender: this.gender,
      height: this.height,
      weight: this.weight,
      createdAt: this.createdAt,
    };
  }
}

export default User;

