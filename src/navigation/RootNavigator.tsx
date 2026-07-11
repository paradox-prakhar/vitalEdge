import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './types';
import OnboardingScreen from '../screens/OnboardingScreen';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import BluetoothPermissionScreen from '../screens/BluetoothPermissionScreen';
import PairingSuccessScreen from '../screens/PairingSuccessScreen';
import MainTabNavigator from './MainTabNavigator';
import ECGScreen from '../screens/ECGScreen';
import History from '../screens/History';
import Analytics from '../screens/Analytics';
import ProfileScreen from '../screens/ProfileScreen';
import AlertsScreen from '../screens/AlertsScreen';
import HealthSightsScreen from '../screens/HealthSightsScreen';
import Emergency from '../screens/Emergency';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <Stack.Navigator initialRouteName="Onboarding" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
      <Stack.Screen name="BluetoothPermission" component={BluetoothPermissionScreen} />
      <Stack.Screen name="PairingSuccess" component={PairingSuccessScreen} />
      <Stack.Screen name="Dashboard" component={MainTabNavigator} />
      <Stack.Screen name="ECGScreen" component={ECGScreen} />
      <Stack.Screen name="History" component={History} />
      <Stack.Screen name="Analytics" component={Analytics} />
      <Stack.Screen name="Profile" component={ProfileScreen} />
      <Stack.Screen name="Alerts" component={AlertsScreen} />
      <Stack.Screen name="HealthSights" component={HealthSightsScreen} />
      <Stack.Screen name="Emergency" component={Emergency} />
    </Stack.Navigator>
  );
}
