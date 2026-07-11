import React from 'react';
import { View, Platform, Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {
  Home,
  Stethoscope,
  ShieldAlert,
  Pill,
  Settings
} from 'lucide-react-native';

import Dashboard from '../screens/Dashboard';
import Doctor from '../screens/Doctor';
import Emergency from '../screens/Emergency';
import Medication from '../screens/Medication';
import SettingsScreen from '../screens/SettingsScreen';
import { Colors } from '../theme/colors';

const Tab = createBottomTabNavigator();
const C = Colors.light;

/**
 * MainTabNavigator
 * Implements a truly fixed bottom navigation bar as per Stitch design standards.
 * Features clinical-grade icons and active state indicators.
 */
export default function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          height: Platform.OS === 'ios' ? 95 : 75,
          backgroundColor: '#ffffff',
          borderTopWidth: 1,
          borderTopColor: '#f1f5f9',
          paddingBottom: Platform.OS === 'ios' ? 30 : 12,
          paddingTop: 12,
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          elevation: 0,
          shadowOpacity: 0,
        },
        tabBarActiveTintColor: C.primary,
        tabBarInactiveTintColor: C.outline,
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: 'bold',
          textTransform: 'uppercase',
          letterSpacing: 0.5,
          marginTop: 4,
        },
      }}
    >
      <Tab.Screen
        name="DashboardTab"
        component={Dashboard}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ color, focused }) => (
            <Home size={24} color={color} strokeWidth={focused ? 2.5 : 2} />
          ),
        }}
      />
      <Tab.Screen
        name="DoctorTab"
        component={Doctor}
        options={{
          tabBarLabel: 'Doctor',
          tabBarIcon: ({ color, focused }) => (
            <Stethoscope size={24} color={color} strokeWidth={focused ? 2.5 : 2} />
          ),
        }}
      />
      <Tab.Screen
        name="EmergencyTab"
        component={Emergency}
        options={{
          tabBarLabel: 'Alert',
          tabBarIcon: ({ focused }) => (
            <View className="-mt-8">
               <View className={`w-14 h-14 rounded-full items-center justify-center border-4 border-white shadow-lg ${focused ? 'bg-error' : 'bg-red-500'}`}>
                  <ShieldAlert size={28} color="white" />
               </View>
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="MedicationTab"
        component={Medication}
        options={{
          tabBarLabel: 'Meds',
          tabBarIcon: ({ color, focused }) => (
            <Pill size={24} color={color} strokeWidth={focused ? 2.5 : 2} />
          ),
        }}
      />
      <Tab.Screen
        name="SettingsTab"
        component={SettingsScreen}
        options={{
          tabBarLabel: 'System',
          tabBarIcon: ({ color, focused }) => (
            <Settings size={24} color={color} strokeWidth={focused ? 2.5 : 2} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
