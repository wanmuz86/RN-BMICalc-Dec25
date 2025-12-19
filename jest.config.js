// jest.config.js
module.exports = {
  // type of testing - react-native/expo/reactjs
  preset: 'react-native',
  // Configuration file for testing, after jest is loaded, perform configuration based on jest.setup.js
  // jest.setup.js file will define our app -> Start after SafeAreaView
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  //transform / transpile all files except the one below
  //  JSX -> JS createElement./..
  transformIgnorePatterns: [
    'node_modules/(?!(react-native|@react-native|@react-navigation)/)',
  ],
};
