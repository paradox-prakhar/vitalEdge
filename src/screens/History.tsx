import React from 'react';
import { View, Text, FlatList, StatusBar, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { ChevronLeft } from 'lucide-react-native';
import { useHealthStore } from '../store/healthStore';

export default function History() {
  const navigation = useNavigation();
  const history = useHealthStore((state: any) => state.history).slice().reverse();
  return (
    <SafeAreaView className="flex-1 bg-gray-50" edges={['top', 'left', 'right']}>
      <StatusBar barStyle="dark-content" />
      <View className="flex-row items-center px-6 py-4 bg-white border-b border-gray-100"><TouchableOpacity onPress={() => navigation.goBack()}><ChevronLeft size={24} /></TouchableOpacity><Text className="ml-4 font-bold">Patient Log</Text></View>
      <FlatList data={history} keyExtractor={(item, index) => `${item.timestamp}-${index}`} contentContainerStyle={{ padding: 24, paddingBottom: 120 }} renderItem={({ item }) => (
          <View className="bg-white p-6 rounded-3xl mb-4"><Text className="font-bold mb-2">{new Date(item.timestamp).toLocaleTimeString()}</Text><Text>HR: {item.heartRate} | SpO2: {item.spo2}%</Text></View>
        )} />
    </SafeAreaView>
  );
}
