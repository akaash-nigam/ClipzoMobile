/**
 * Clipzo Mobile App
 * Create stunning visual content in minutes
 *
 * @format
 */

import React, {useEffect} from 'react';
import {StatusBar} from 'react-native';
import AppNavigator from './src/navigation/AppNavigator';
import {useAuthStore} from './src/store/useAuthStore';
import {COLORS} from './src/constants';

function App(): React.JSX.Element {
  const {loadUser} = useAuthStore();

  useEffect(() => {
    // Load user from storage on app start
    loadUser();
  }, []);

  return (
    <>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={COLORS.white}
      />
      <AppNavigator />
    </>
  );
}

export default App;
