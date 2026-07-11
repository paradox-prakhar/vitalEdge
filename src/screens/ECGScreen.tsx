import React from 'react';
import { View, Text, TouchableOpacity, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { ChevronLeft } from 'lucide-react-native';
import { ECGCanvas } from '../components/ecg/ECGCanvas';
import { useHealthStore } from '../store/healthStore';

export default function ECGScreen() {
  const navigation = useNavigation();
  const hr = useHealthStore((state: any) => state.currentReading?.heartRate ?? '--');
  return (
    <SafeAreaView className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" />
      <View className="flex-row items-center px-6 py-4"><TouchableOpacity onPress={() => navigation.goBack()}><ChevronLeft size={24} /></TouchableOpacity><Text className="ml-4 font-bold text-lg">ECG Stream</Text></View>
      <View className="flex-1 p-6"><ECGCanvas /><Text className="mt-8 text-4xl font-black text-center">{hr} BPM</Text></View>
    </SafeAreaView>
  );
}
