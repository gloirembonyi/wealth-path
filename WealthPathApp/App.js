import React from 'react';
import { StatusBar, Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';

import HomeScreen from './src/screens/HomeScreen';
import FeedScreen from './src/screens/FeedScreen';
import MentorsScreen from './src/screens/MentorsScreen';
import VaultScreen from './src/screens/VaultScreen';
import ProfileScreen from './src/screens/ProfileScreen';

import NetworkScreen from './src/screens/NetworkScreen';
import ProgressScreen from './src/screens/ProgressScreen';
import HabitsScreen from './src/screens/HabitsScreen';
import MentorComparisonScreen from './src/screens/MentorComparisonScreen';
import WarrenBuffettProfileScreen from './src/screens/WarrenBuffettProfileScreen';
import ElonMuskProfileScreen from './src/screens/ElonMuskProfileScreen';
import JeffBezosProfileScreen from './src/screens/JeffBezosProfileScreen';
import PersonalizePathScreen from './src/screens/PersonalizePathScreen';
import EliteSubscriptionScreen from './src/screens/EliteSubscriptionScreen';
import LoginScreen from './src/screens/LoginScreen';
import SignUpScreen from './src/screens/SignUpScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function MainTabs() {
  const insets = useSafeAreaInsets();
  
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color, size }) => {
          let iconName;
          if (route.name === 'Home') iconName = 'home';
          else if (route.name === 'Feed') iconName = 'dynamic-feed';
          else if (route.name === 'Mentors') iconName = 'groups';
          else if (route.name === 'Vault') iconName = 'lock';
          else if (route.name === 'Profile') iconName = 'person';
          return <MaterialIcons name={iconName} size={24} color={color} />;
        },
        tabBarActiveTintColor: '#0ac247',
        tabBarInactiveTintColor: '#94a3b8',
        tabBarStyle: {
          backgroundColor: '#ffffff',
          borderTopColor: '#f1f5f9',
          borderTopWidth: 1,
          paddingTop: 8,
          paddingBottom: Platform.OS === 'android' ? insets.bottom + 8 : insets.bottom + 8,
          height: Platform.OS === 'android' ? 60 + insets.bottom : 60 + insets.bottom,
          elevation: 10,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -3 },
          shadowOpacity: 0.08,
          shadowRadius: 12,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
          marginTop: 2,
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Feed" component={FeedScreen} />
      <Tab.Screen name="Mentors" component={MentorsScreen} />
      <Tab.Screen name="Vault" component={VaultScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" translucent={false} />
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="LoginScreen" component={LoginScreen} />
          <Stack.Screen name="SignUpScreen" component={SignUpScreen} />
          <Stack.Screen name="MainTabs" component={MainTabs} />
          
          <Stack.Screen name="NetworkScreen" component={NetworkScreen} />
          <Stack.Screen name="ProgressScreen" component={ProgressScreen} />
          <Stack.Screen name="HabitsScreen" component={HabitsScreen} />
          <Stack.Screen name="MentorComparisonScreen" component={MentorComparisonScreen} />
          <Stack.Screen name="WarrenBuffettProfileScreen" component={WarrenBuffettProfileScreen} />
          <Stack.Screen name="ElonMuskProfileScreen" component={ElonMuskProfileScreen} />
          <Stack.Screen name="JeffBezosProfileScreen" component={JeffBezosProfileScreen} />
          <Stack.Screen name="PersonalizePathScreen" component={PersonalizePathScreen} />
          <Stack.Screen name="EliteSubscriptionScreen" component={EliteSubscriptionScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
