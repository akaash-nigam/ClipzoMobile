import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuthStore } from '../store/useAuthStore';
import TabNavigator from './TabNavigator';
import AuthNavigator from './AuthNavigator';
import EditorScreen from '../screens/Editor/EditorScreen';
import TemplateDetailScreen from '../screens/Templates/TemplateDetailScreen';

export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
  Editor: { templateId?: string; designId?: string };
  TemplateDetail: { templateId: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  const { isAuthenticated, isLoading } = useAuthStore();

  if (isLoading) {
    return null; // TODO: Add splash screen
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!isAuthenticated ? (
          <Stack.Screen name="Auth" component={AuthNavigator} />
        ) : (
          <>
            <Stack.Screen name="Main" component={TabNavigator} />
            <Stack.Screen
              name="Editor"
              component={EditorScreen}
              options={{ presentation: 'fullScreenModal' }}
            />
            <Stack.Screen
              name="TemplateDetail"
              component={TemplateDetailScreen}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
