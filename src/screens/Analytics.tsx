import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { ChevronLeft } from 'lucide-react-native';
import { WeeklyAnalytics } from '../components/analytics/WeeklyAnalytics';

export default function Analytics() {
  const navigation = useNavigation();
  return (
    <SafeAreaView className="flex-1 bg-gray-50" edges={['top', 'left', 'right']}>
      <StatusBar barStyle="dark-content" />
      <View className="flex-row items-center px-6 py-4 bg-white border-b border-gray-100"><TouchableOpacity onPress={() => navigation.goBack()}><ChevronLeft size={24} /></TouchableOpacity><Text className="ml-4 font-bold">Analytics</Text></View>
      <ScrollView className="flex-1" contentContainerStyle={{ padding: 24, paddingBottom: 120 }}><WeeklyAnalytics /></ScrollView>
    </SafeAreaView>
  );
}
