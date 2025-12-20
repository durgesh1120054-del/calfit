# Calfit: Calories and Fitness Tracker App

A complete React Native mobile application for tracking calories, exercises, fitness goals, and progress analytics.

## 📁 Project Structure

```
/src
 ├── screens
 │    ├── LoginScreen.js          # User login
 │    ├── RegisterScreen.js        # User registration
 │    ├── DashboardScreen.js       # Daily overview
 │    ├── FoodScreen.js            # Food tracking
 │    ├── ExerciseScreen.js        # Exercise tracking
 │    ├── GoalScreen.js            # Fitness goals
 │    ├── AnalyticsScreen.js       # Progress analytics
 │    ├── ProfileScreen.js         # User profile
 │
 ├── components
 │    ├── InputField.js            # Reusable input component
 │    ├── PrimaryButton.js         # Reusable button component
 │    ├── StatCard.js              # Statistics display card
 │
 ├── navigation
 │    ├── AuthNavigator.js         # Authentication stack navigator
 │    ├── TabNavigator.js          # Bottom tab navigator
 │
 ├── services   <-- BACKEND PLACEHOLDERS
 │    ├── authService.js           # Authentication service
 │    ├── foodService.js           # Food logging service
 │    ├── exerciseService.js       # Exercise logging service
 │    ├── goalService.js           # Goals management service
 │    ├── analyticsService.js      # Analytics service
 │
 ├── models
 │    ├── User.js                  # User model
 │    ├── FoodLog.js               # Food log model
 │    ├── ExerciseLog.js           # Exercise log model
 │    ├── Goal.js                  # Goal model
 │
 ├── utils
 │    ├── mockData.js              # Mock data for development
 │
 └── App.js                        # Main app component
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- Expo Go app on your mobile device (for testing)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Scan the QR code with Expo Go app (iOS) or Camera app (Android)

## 🔧 Features

### Authentication
- User login and registration
- Profile management
- Session management (mock implementation)

### Food Tracking
- Add food entries with calories
- View daily food log
- Calculate total calories consumed

### Exercise Tracking
- Log exercises with duration and calories burned
- View daily exercise log
- Calculate total calories burned

### Goals Management
- Set fitness goals (weight loss/gain/maintain)
- Track target calories and weight
- Monitor progress

### Analytics
- Daily statistics overview
- Weekly progress tracking
- Net calories calculation
- Chart visualization placeholder (ready for integration)

### Dashboard
- Real-time daily overview
- Calories consumed vs burned
- Net calories display

## 🏗️ Architecture

### Backend Service Layer

All backend services are **placeholder implementations** using mock data. Each service file contains:

- Async functions matching Firebase API patterns
- Clear TODO comments indicating where Firebase integration should be added
- Mock data storage for development
- Error handling structure

**Services:**
- `authService.js` - Authentication and user management
- `foodService.js` - Food logging operations
- `exerciseService.js` - Exercise logging operations
- `goalService.js` - Goals CRUD operations
- `analyticsService.js` - Analytics and statistics calculations

### Firebase Integration Points

To connect Firebase, you'll need to:

1. Install Firebase packages:
```bash
npm install firebase @react-native-firebase/app @react-native-firebase/auth @react-native-firebase/firestore
```

2. Create `src/config/firebase.js` with your Firebase config

3. Replace mock implementations in service files with Firebase calls:
   - `authService.js`: Use `signInWithEmailAndPassword`, `createUserWithEmailAndPassword`, etc.
   - `foodService.js`: Use Firestore `collection`, `addDoc`, `getDocs`, etc.
   - Similar for other services

4. Update `App.js` to use `onAuthStateChanged` for authentication state

## 📱 Screens

### Auth Screens
- **Login**: Email/password authentication
- **Register**: User registration with profile data

### Main App Screens (Tab Navigation)
- **Dashboard**: Daily calories overview
- **Food**: Food tracking and logging
- **Exercise**: Exercise tracking and logging
- **Analytics**: Weekly progress and statistics
- **Profile**: User profile and settings

## 🎨 UI Components

- **InputField**: Reusable text input with label
- **PrimaryButton**: Primary action button with loading state
- **StatCard**: Statistics display card

## 📊 Mock Data

The app uses mock data from `src/utils/mockData.js`:
- Sample users
- Sample food logs
- Sample exercise logs
- Sample goals
- Sample weekly analytics

## 🔐 Authentication Flow

Currently uses mock authentication:
- Login: Any email with password "password123" works
- Registration: Creates a new mock user
- Session: Stored in memory (resets on app restart)

**TODO**: Replace with Firebase Auth for production

## 📝 Notes

- All backend operations are mocked for development
- No actual Firebase connection is required to run the app
- The architecture is Firebase-ready for easy integration
- All service functions follow Firebase API patterns
- Error handling is implemented throughout

## 🛠️ Development

### Adding New Features

1. Create model in `src/models/`
2. Add service functions in `src/services/`
3. Create/update screens in `src/screens/`
4. Update navigation if needed

### Testing

The app runs with mock data, so you can test all features without backend setup.

## 📄 License

This is a college project template. Modify as needed for your project.

---

**Built with React Native & Expo**

