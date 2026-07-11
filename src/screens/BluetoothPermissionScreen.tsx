import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

export default function BluetoothPermissionScreen() {
  const navigation = useNavigation<any>();
  return (
    <SafeAreaView className="flex-1 bg-white items-center justify-center p-8">
      <Text className="text-2xl font-black mb-4">Bluetooth Access</Text>
      <TouchableOpacity className="bg-primary w-full py-4 rounded-2xl items-center" onPress={() => navigation.navigate('PairingSuccess')}>
        <Text className="text-white font-bold text-lg">Allow Access</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
