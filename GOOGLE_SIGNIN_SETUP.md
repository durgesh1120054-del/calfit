# Google Sign-In Setup Guide

## ✅ Implementation Complete

The app now uses **@react-native-google-signin/google-signin** (native Google Sign-In) instead of Expo OAuth. This is the recommended approach for React Native apps.

## Prerequisites

✅ Email/Password authentication is enabled in Firebase Console  
✅ Google Sign-In is enabled in Firebase Console  
✅ Web app created in Firebase Console (to get Web OAuth Client ID)

## Step 1: Get Your Web OAuth Client ID

**You need the Web OAuth Client ID (NOT Android client ID):**

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: **calfit-7d1b8**
3. Go to **Authentication** → **Sign-in method** → **Google**
4. Under **Web SDK configuration**, copy the **Web client ID**
   - Should look like: `xxxxx-xxxxx.apps.googleusercontent.com`

**OR**

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Select your project: **calfit-7d1b8**
3. Go to **APIs & Services** → **Credentials**
4. Find **OAuth 2.0 Client IDs** with type **Web application**
5. Copy the **Client ID**

## Step 2: Verify Client ID in Code

The Web OAuth Client ID is already configured in `src/services/authService.js`:

```javascript
GoogleSignin.configure({
  webClientId: '817072788076-gl4eqo7viildche9nf8katdm5utiorr3.apps.googleusercontent.com',
  offlineAccess: false,
});
```

If you need to update it, edit line 28 in `src/services/authService.js`.

## Step 3: Firebase Console Configuration (MANDATORY)

### Android App Configuration

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: **calfit-7d1b8**
3. Go to **Project Settings** → **Your apps** → **Android app**
4. Verify:
   - ✅ Package name: `com.calfit.app`
   - ✅ **SHA-1 certificate fingerprint is added**

### Getting SHA-1 Certificate Fingerprint

**For Development (Debug):**
```bash
cd android
./gradlew signingReport
```
Look for `SHA1:` in the output under `Variant: debug`

**For Production (Release):**
- If using EAS Build: Get SHA-1 from EAS build output
- If building locally: Use your release keystore's SHA-1

**Add SHA-1 to Firebase:**
1. Firebase Console → Project Settings → Your apps → Android app
2. Click **Add fingerprint**
3. Paste the SHA-1 value
4. Click **Save**

⚠️ **CRITICAL:** Without SHA-1, Google Sign-In will fail on Android devices!

## Step 4: Rebuild Native Code

After installing the package, native code was rebuilt with:
```bash
npx expo prebuild --clean
```

If you need to rebuild again:
```bash
npx expo prebuild
```

Then rebuild your app:
```bash
npx expo run:android
```

## Testing

1. Make sure Google Sign-In is enabled in Firebase Console
2. Verify SHA-1 is added to Firebase Console
3. Rebuild and run the app
4. Click the Google Sign-In button
5. Select your Google account
6. You should be signed in!

## Troubleshooting

### Error: "Google Sign-In failed" or "DEVELOPER_ERROR"

**Most common cause:** Missing or incorrect SHA-1 certificate fingerprint

**Fix:**
1. Get your SHA-1 fingerprint (see Step 3)
2. Add it to Firebase Console → Project Settings → Android app
3. Wait 5-10 minutes for changes to propagate
4. Rebuild and test again

### Error: "PLAY_SERVICES_NOT_AVAILABLE"

**Cause:** Google Play Services not available or outdated

**Fix:**
- Update Google Play Services on your Android device
- The app will show a dialog to update if needed

### Error: "SIGN_IN_CANCELLED"

**Cause:** User cancelled the sign-in

**Fix:** This is normal - user chose not to sign in

### Google Sign-In button doesn't work

**Check:**
1. ✅ Google Sign-In is enabled in Firebase Console
2. ✅ Web OAuth Client ID is correct in code
3. ✅ SHA-1 is added to Firebase Console
4. ✅ Package name matches: `com.calfit.app`
5. ✅ App was rebuilt after installing the package

### Still having issues?

1. Check console logs for detailed error messages
2. Verify all Firebase Console settings
3. Make sure you're testing on a physical device or emulator with Google Play Services
4. Try clearing app data and reinstalling

## Important Notes

- **No redirect URIs needed** - The native library handles this automatically
- **No OAuth configuration in Google Cloud Console** - Only SHA-1 is required
- **Works on physical devices and emulators** with Google Play Services
- **More reliable** than Expo OAuth for production apps
