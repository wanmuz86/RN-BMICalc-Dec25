// jest.setup.js
import '@testing-library/jest-native/extend-expect';

// REad my code anywhere in {children}
// After <SafeAreaProvider><SafeAreaView> ...... 
jest.mock('react-native-safe-area-context', () => {
  const React = require('react');
  return {
    SafeAreaProvider: ({ children }) => children,
    SafeAreaView: ({ children }) => children,
    useSafeAreaInsets: () => ({
      top: 0,
      bottom: 0,
      left: 0,
      right: 0,
    }),
  };
});
