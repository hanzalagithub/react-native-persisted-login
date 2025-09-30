# React Native Persisted Login App

A React Native application demonstrating persistent authentication state using Redux Toolkit and Redux Persist.

## 🎯 Features

- ✅ **Login Screen** with email/password inputs
- ✅ **Mock Authentication** (accepts any non-empty credentials)
- ✅ **Redux State Management** using @reduxjs/toolkit
- ✅ **Persistent Login State** with redux-persist and AsyncStorage
- ✅ **Home Screen** with welcome message and logout functionality
- ✅ **Cold Start Behavior** - stays logged in after app restart
- ✅ **TypeScript Support** for type safety
- ✅ **Clean Architecture** with organized folder structure

## 🚀 Quick Start

### Prerequisites

Make sure you have completed the [React Native - Environment Setup](https://reactnative.dev/docs/environment-setup) instructions till "Creating a new application" step, before proceeding.

### Installation

1. **Clone and navigate to the project:**
   ```bash
   cd PersistedLoginApp
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **For iOS (if developing on macOS):**
   ```bash
   cd ios && pod install && cd ..
   ```

### Running the App

#### For Android:
```bash
npm run android
```

#### For iOS:
```bash
npm run ios
```

#### Start Metro (if needed):
```bash
npm start
```

## 🧪 Testing the Persistence

1. **Login** with any credentials (e.g., `demo@example.com` / `password123`)
2. **Navigate to Home Screen** - you should see your welcome message
3. **Close the app completely** (not just minimize - fully kill it)
4. **Reopen the app** - you should go directly to the Home Screen without needing to login again
5. **Logout** to clear the persistent state and return to Login Screen

## 🏗️ Architecture & Libraries

### Core Libraries Used

- **@reduxjs/toolkit** - Modern Redux with simplified setup
- **react-redux** - React bindings for Redux
- **redux-persist** - Persist and rehydrate Redux state
- **@react-native-async-storage/async-storage** - Storage solution for persistence
- **@react-navigation/native** - Navigation library
- **@react-navigation/native-stack** - Stack navigator
- **react-native-screens** & **react-native-safe-area-context** - Navigation dependencies

### Project Structure

```
src/
├── components/
│   └── AppNavigator.tsx          # Navigation logic with auth guards
├── screens/
│   ├── LoginScreen.tsx           # Login form with validation
│   └── HomeScreen.tsx            # Welcome screen with logout
└── store/
    ├── index.ts                  # Redux store configuration
    ├── authSlice.ts             # Authentication state management
    └── hooks.ts                 # Typed Redux hooks
```

### Key Implementation Details

#### 1. **Redux Store Setup** (`src/store/index.ts`)
- Configures redux-persist with AsyncStorage
- Only persists the 'auth' slice for security
- Handles serialization warnings for persist actions

#### 2. **Authentication Slice** (`src/store/authSlice.ts`)
- Manages user state, authentication status, and token
- Mock validation (accepts any non-empty credentials)
- Type-safe actions for login/logout

#### 3. **Conditional Navigation** (`src/components/AppNavigator.tsx`)
- Shows different screens based on authentication state
- No manual navigation needed - automatically switches screens

#### 4. **Persistence Integration** (`App.tsx`)
- Wraps app with Redux Provider and PersistGate
- Shows loading screen while rehydrating state
- Ensures smooth cold start experience

## 🔒 Authentication Flow

1. **Initial Load:** Redux Persist rehydrates state from AsyncStorage
2. **Unauthenticated:** Shows Login Screen
3. **Login Submit:** Validates credentials and updates Redux state
4. **Authenticated:** Navigation automatically switches to Home Screen
5. **App Restart:** Persisted state loads, user remains logged in
6. **Logout:** Clears state and returns to Login Screen

## 🎨 UI/UX Features

- **Responsive Design** with proper keyboard handling
- **Loading States** during login process
- **Error Handling** with validation messages
- **Confirmation Dialogs** for logout action
- **Visual Feedback** with shadows and proper spacing
- **Demo Hints** to guide users on credentials

## 📱 Platform Support

- ✅ Android
- ✅ iOS
- ✅ TypeScript enabled
- ✅ Modern React Native (0.81.4)

## 🛠️ Development Notes

### Mock Authentication
The app uses mock authentication for demonstration purposes. In a real app, you would:
- Replace mock validation with actual API calls
- Implement proper token management
- Add refresh token logic
- Include proper error handling for network failures

### Security Considerations
- In production, avoid persisting sensitive tokens in plain text
- Consider using encrypted storage solutions
- Implement proper session timeout mechanisms
- Add biometric authentication for enhanced security

## 🐛 Troubleshooting

### Common Issues:

1. **Metro bundler issues:** Clear cache with `npx react-native start --reset-cache`
2. **Android build errors:** Clean build with `cd android && ./gradlew clean && cd ..`
3. **iOS build errors:** Clean build folder in Xcode or `cd ios && xcodebuild clean && cd ..`
4. **State not persisting:** Check if AsyncStorage permissions are properly set

### Clearing Persisted State (for testing):
You can manually clear the persisted state by:
1. Uninstalling and reinstalling the app
2. Or clearing app data from device settings

## 🚀 Next Steps for Production

- [ ] Implement real authentication API
- [ ] Add form validation library (e.g., Formik + Yup)
- [ ] Include biometric authentication
- [ ] Add encrypted storage for sensitive data
- [ ] Implement refresh token mechanism
- [ ] Add comprehensive error handling
- [ ] Include loading states for API calls
- [ ] Add automated testing (Jest + React Native Testing Library)

---

**Built with ❤️ using React Native, Redux Toolkit, and Redux Persist**

# Getting Started

> **Note**: Make sure you have completed the [Set Up Your Environment](https://reactnative.dev/docs/set-up-your-environment) guide before proceeding.

## Step 1: Start Metro

First, you will need to run **Metro**, the JavaScript build tool for React Native.

To start the Metro dev server, run the following command from the root of your React Native project:

```sh
# Using npm
npm start

# OR using Yarn
yarn start
```

## Step 2: Build and run your app

With Metro running, open a new terminal window/pane from the root of your React Native project, and use one of the following commands to build and run your Android or iOS app:

### Android

```sh
# Using npm
npm run android

# OR using Yarn
yarn android
```

### iOS

For iOS, remember to install CocoaPods dependencies (this only needs to be run on first clone or after updating native deps).

The first time you create a new project, run the Ruby bundler to install CocoaPods itself:

```sh
bundle install
```

Then, and every time you update your native dependencies, run:

```sh
bundle exec pod install
```

For more information, please visit [CocoaPods Getting Started guide](https://guides.cocoapods.org/using/getting-started.html).

```sh
# Using npm
npm run ios

# OR using Yarn
yarn ios
```

If everything is set up correctly, you should see your new app running in the Android Emulator, iOS Simulator, or your connected device.

This is one way to run your app — you can also build it directly from Android Studio or Xcode.

## Step 3: Modify your app

Now that you have successfully run the app, let's make changes!

Open `App.tsx` in your text editor of choice and make some changes. When you save, your app will automatically update and reflect these changes — this is powered by [Fast Refresh](https://reactnative.dev/docs/fast-refresh).

When you want to forcefully reload, for example to reset the state of your app, you can perform a full reload:

- **Android**: Press the <kbd>R</kbd> key twice or select **"Reload"** from the **Dev Menu**, accessed via <kbd>Ctrl</kbd> + <kbd>M</kbd> (Windows/Linux) or <kbd>Cmd ⌘</kbd> + <kbd>M</kbd> (macOS).
- **iOS**: Press <kbd>R</kbd> in iOS Simulator.

## Congratulations! :tada:

You've successfully run and modified your React Native App. :partying_face:

### Now what?

- If you want to add this new React Native code to an existing application, check out the [Integration guide](https://reactnative.dev/docs/integration-with-existing-apps).
- If you're curious to learn more about React Native, check out the [docs](https://reactnative.dev/docs/getting-started).

# Troubleshooting

If you're having issues getting the above steps to work, see the [Troubleshooting](https://reactnative.dev/docs/troubleshooting) page.

# Learn More

To learn more about React Native, take a look at the following resources:

- [React Native Website](https://reactnative.dev) - learn more about React Native.
- [Getting Started](https://reactnative.dev/docs/environment-setup) - an **overview** of React Native and how setup your environment.
- [Learn the Basics](https://reactnative.dev/docs/getting-started) - a **guided tour** of the React Native **basics**.
- [Blog](https://reactnative.dev/blog) - read the latest official React Native **Blog** posts.
- [`@facebook/react-native`](https://github.com/facebook/react-native) - the Open Source; GitHub **repository** for React Native.
