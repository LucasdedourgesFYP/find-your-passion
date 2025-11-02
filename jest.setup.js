import 'react-native-gesture-handler/jestSetup';
import mockAsyncStorage from '@react-native-async-storage/async-storage/jest/async-storage-mock';

// Mock AsyncStorage
jest.mock('@react-native-async-storage/async-storage', () => mockAsyncStorage);

// Mock Expo modules
jest.mock('expo-location', () => ({
  requestForegroundPermissionsAsync: jest.fn(),
  getCurrentPositionAsync: jest.fn(),
  watchPositionAsync: jest.fn(),
  Accuracy: {
    High: 'high',
    Balanced: 'balanced',
    Low: 'low',
  },
}));

jest.mock('expo-notifications', () => ({
  getPermissionsAsync: jest.fn(),
  requestPermissionsAsync: jest.fn(),
  getExpoPushTokenAsync: jest.fn(),
  setNotificationHandler: jest.fn(),
}));

jest.mock('expo-camera', () => ({
  requestCameraPermissionsAsync: jest.fn(),
  Camera: {
    Constants: {
      Type: {
        back: 'back',
        front: 'front',
      },
    },
  },
}));

jest.mock('expo-sqlite', () => ({
  SQLite: {
    openDatabase: jest.fn(() => ({
      transaction: jest.fn(),
      exec: jest.fn(),
    })),
  },
}));

jest.mock('@stripe/stripe-react-native', () => ({
  StripeProvider: jest.fn(({ children }) => children),
  CardField: jest.fn(() => null),
  useStripe: jest.fn(() => ({
    initPaymentSheet: jest.fn(),
    presentPaymentSheet: jest.fn(),
    confirmPayment: jest.fn(),
  })),
}));

jest.mock('expo-sentry', () => ({
  init: jest.fn(),
  Native: {
    ReactNativeClient: jest.fn(),
  },
}));

jest.mock('expo-posthog', () => ({
  init: jest.fn(),
  PostHogProvider: jest.fn(({ children }) => children),
}));

// Mock React Native modules
jest.mock('react-native/Libraries/Animated/NativeAnimatedHelper');

// Silence the warning: Animated: `useNativeDriver` is not supported
jest.mock('react-native/Libraries/Animated/NativeAnimatedHelper', () => ({
  default: {
    API: {
      createAnimatedComponent: jest.fn(),
      flushQueue: jest.fn(),
    },
  },
}));

// Mock Date.now() to always return the same value for consistent snapshots
Date.now = jest.fn(() => 1482363367071);
