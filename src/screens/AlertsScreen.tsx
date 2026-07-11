import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { ChevronLeft } from 'lucide-react-native';
import { useHealthStore } from '../store/healthStore';
import { AlertCard } from '../components/AlertCard';

export default function AlertsScreen() {
  const navigation = useNavigation();
  const alerts = useHealthStore((state: any) => state.alerts);
  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <View className="flex-row items-center px-6 py-4 bg-white"><TouchableOpacity onPress={() => navigation.goBack()}><ChevronLeft size={24} /></TouchableOpacity><Text className="ml-4 font-bold">Alerts</Text></View>
      <ScrollView className="flex-1 p-6">{alerts.map((a: any) => <AlertCard key={a.id} alert={a} />)}</ScrollView>
    </SafeAreaView>
  );
}
