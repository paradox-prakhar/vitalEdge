import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

export default function HealthSightsScreen() {
  const navigation = useNavigation();
  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="px-6 py-4 border-b border-gray-100"><Text className="text-xl font-bold">Health Insights</Text></View>
      <ScrollView className="flex-1 p-6"><Text>AI Health Report active.</Text><TouchableOpacity className="mt-8 p-4 bg-primary rounded-2xl items-center" onPress={() => navigation.goBack()}><Text className="text-white font-bold">Close</Text></TouchableOpacity></ScrollView>
    </SafeAreaView>
  );
}
