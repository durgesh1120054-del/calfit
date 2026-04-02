# TODO: Implement Local Storage with AsyncStorage for Data Persistence

## Steps to Complete

1. **Create Local Storage Utility**
   - Create `src/utils/localStorage.js` with functions for saving/loading data using AsyncStorage
   - Include functions for user data, goals, food logs, exercise logs
   - Add error handling and JSON serialization

2. **Update authService.js**
   - Modify `registerUser` to save user profile locally first, then sync to Firestore
   - Update `loginUser` to load from local storage if Firestore fails
   - Modify `updateProfile` to update local storage and sync
   - Add sync function to push local user data to Firestore when online

3. **Update goalService.js**
   - Modify `saveGoal` to save locally first, sync to Firestore
   - Update `getActiveGoal` and `getAllGoals` to load from local storage with Firestore fallback
   - Add sync function for goals

4. **Update foodService.js**
   - Modify food log saving to use local storage
   - Update retrieval functions
   - Add sync mechanism

5. **Update exerciseService.js**
   - Modify exercise log saving to use local storage
   - Update retrieval functions
   - Add sync mechanism

6. **Add Sync Triggers**
   - Add network status checks to trigger sync when online
   - Implement conflict resolution if local and remote data differ

7. **Test Data Saving**
   - Build APK and test data persistence
   - Verify sync works when online

## Current Status
- [x] Step 1: Create localStorage.js
- [ ] Step 2: Update authService.js
- [ ] Step 3: Update goalService.js
- [ ] Step 4: Update foodService.js
- [ ] Step 5: Update exerciseService.js
- [ ] Step 6: Add sync triggers
- [ ] Step 7: Test
