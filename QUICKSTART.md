# Quick Start Guide - Calfit App

## 🚀 Getting Started in 3 Steps

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start the App
```bash
npm start
```

### Step 3: Open on Your Device
- **iOS**: Scan QR code with Camera app → Open in Expo Go
- **Android**: Scan QR code with Expo Go app

## 🔑 Test Credentials (Mock)

**Login:**
- Email: `john@example.com`
- Password: `password123`

Or register a new account with any email/password.

## 📱 App Features

### ✅ What Works Now (Mock Data)
- User registration and login
- Food tracking (add/view/delete)
- Exercise tracking (add/view/delete)
- Goal setting (weight loss/gain/maintain)
- Daily dashboard with calories overview
- Weekly analytics (mock data)
- Profile management

### 🔄 What Needs Firebase Integration
All features work with mock data. To connect Firebase:
1. Install Firebase packages
2. Add Firebase config
3. Replace service functions (see TODO comments in service files)

## 📂 Key Files

- `App.js` - Main app entry point
- `src/services/` - Backend service placeholders
- `src/screens/` - All app screens
- `src/utils/mockData.js` - Mock data for development

## 🐛 Troubleshooting

**App won't start?**
- Make sure Node.js is installed
- Run `npm install` again
- Clear cache: `npm start -- --clear`

**Navigation issues?**
- All navigation is set up and should work out of the box

**Data not persisting?**
- This is expected - using mock data in memory
- Data resets on app restart
- Connect Firebase for persistent storage

## 📝 Next Steps

1. Test all features with mock data
2. Design your Firebase database structure
3. Replace service functions with Firebase calls
4. Add chart library for Analytics screen
5. Customize UI/colors as needed

---

**Ready to code!** 🎉

