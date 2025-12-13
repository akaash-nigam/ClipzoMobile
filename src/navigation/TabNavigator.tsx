import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text, View, StyleSheet } from 'react-native';
import HomeScreen from '../screens/Home/HomeScreen';
import TemplatesScreen from '../screens/Templates/TemplatesScreen';
import MyDesignsScreen from '../screens/MyDesigns/MyDesignsScreen';
import ProfileScreen from '../screens/Profile/ProfileScreen';
import { COLORS } from '../constants';

export type TabParamList = {
  Home: undefined;
  Templates: undefined;
  MyDesigns: undefined;
  Profile: undefined;
};

const Tab = createBottomTabNavigator<TabParamList>();

// Simple icon component (replace with react-native-vector-icons later)
const TabIcon = ({ name, color }: { name: string; color: string }) => (
  <View style={styles.iconContainer}>
    <Text style={[styles.icon, { color }]}>{name[0].toUpperCase()}</Text>
  </View>
);

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.text,
        tabBarStyle: styles.tabBar,
        headerShown: false,
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ color }) => <TabIcon name="home" color={color} />,
        }}
      />
      <Tab.Screen
        name="Templates"
        component={TemplatesScreen}
        options={{
          tabBarIcon: ({ color }) => <TabIcon name="templates" color={color} />,
        }}
      />
      <Tab.Screen
        name="MyDesigns"
        component={MyDesignsScreen}
        options={{
          tabBarLabel: 'My Designs',
          tabBarIcon: ({ color }) => <TabIcon name="designs" color={color} />,
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ color }) => <TabIcon name="profile" color={color} />,
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.gray,
    height: 60,
    paddingBottom: 8,
    paddingTop: 8,
  },
  iconContainer: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.gray,
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    fontSize: 14,
    fontWeight: 'bold',
  },
});
