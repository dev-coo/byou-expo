// Jest setup file
import '@testing-library/react-native/extend-expect';

// Mock AsyncStorage
jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);

// Mock expo modules
jest.mock('expo-router', () => ({
  useRouter: () => ({
    push: jest.fn(),
    back: jest.fn(),
    replace: jest.fn(),
  }),
  useLocalSearchParams: () => ({}),
  Link: ({ children }) => children,
}));

// Mock react-native modules
jest.mock('react-native/Libraries/Animated/NativeAnimatedHelper');

// Silence the warning: Animated: `useNativeDriver` is not supported
jest.mock('react-native/Libraries/Animated/AnimatedImplementation', () => {
  const ActualAnimated = jest.requireActual('react-native/Libraries/Animated/AnimatedImplementation');
  return {
    ...ActualAnimated,
    timing: (value, config) => ({
      ...ActualAnimated.timing(value, config),
      start: (callback) => callback && callback({ finished: true }),
    }),
  };
});

// Global test timeout
jest.setTimeout(10000);